import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({command}) => {
  const isBuild = command === 'build';

  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Exclude the local-only content editor completely from production builds.
      {
        name: 'exclude-dev-editor-in-prod',
        enforce: 'pre',
        resolveId(id: string) {
          if (id === '@dev-editor' && isBuild) {
            return '\0virtual:empty-dev-editor';
          }
          return null;
        },
        load(id: string) {
          if (id === '\0virtual:empty-dev-editor') {
            return 'export const LocalContentEditor = () => null; export default LocalContentEditor;';
          }
          return null;
        },
      },
      // Strip raw uploaded attachment folder from production dist/ so private files
      // (such as unredacted reference PDFs) are never published.
      {
        name: 'clean-public-aistudio-folder',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const distAistudio = path.resolve(distDir, 'assets', 'aistudio');
          if (fs.existsSync(distAistudio)) {
            fs.rmSync(distAistudio, {recursive: true, force: true});
          }
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
        ...(isBuild
          ? {}
          : {
              '@dev-editor': path.resolve(
                import.meta.dirname,
                'src/components/editor/LocalContentEditor.tsx'
              ),
            }),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
