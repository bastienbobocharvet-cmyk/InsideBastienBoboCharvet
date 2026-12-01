# Guide de mise à jour et de publication — InsideBastienBoboCharvet

Ce guide vous permet de faire évoluer votre site librement et de le publier gratuitement, sans abonnement ni serveur.

---

## 1. Architecture des contenus

Tous vos textes, données et chemins d’images sont séparés du code dans le dossier `content/` :

- `content/profile.json` : prénom, texte d’accueil, date de naissance (utilisée uniquement pour calculer votre âge automatiquement), portrait et lien vers votre CV PDF.
- `content/story.json` : section « Mon histoire » (Toulon, Paris, portrait naturel, récit).
- `content/education.json` : parcours académique, domaines d’intérêt, certifications, langues, et statut de l’échange en Chine (Renmin University).
- `content/experience.json` : expériences professionnelles (Sheraton, Comptoir Corse, Chanel) et orientation FP&A.
- `content/projects.json` : section « Au-delà de mes études » (voyages, scoutisme, projets numériques / IA).
- `content/sports.json` : course à pied, résultats sportifs, projet ultra-trail 2027 et lien Strava.
- `content/travels.json` : galerie des voyages et projet Chine.
- `content/ambitions.json` : section « Mes ambitions ».
- `content/contact.json` : adresse e-mail et lien LinkedIn.
- `content/translations.json` : libellés d’interface FR / EN.

Les photographies et fichiers publics se trouvent dans `public/assets/`.

---

## 2. Modifier le contenu avec l’éditeur local

1. Lancez le site en local :
   ```bash
   npm install
   npm run dev
   ```
2. Tout en bas de la page (dans le pied de page), cliquez sur **« Éditeur local (dev) »**.
   *(Ce bouton et l’éditeur n’existent que sur votre poste en développement : ils sont automatiquement supprimés lors du `npm run build` public.)*
3. Modifiez vos textes, ajoutez une expérience, une course, un voyage, votre lien LinkedIn ou Strava.
4. Cliquez sur **« Prévisualiser le site »** pour vérifier le rendu immédiatement.
5. Cliquez sur **« Tout exporter (JSON) »** (ou exportez uniquement le fichier concerné).
6. Remplacez les fichiers correspondants dans votre dossier `content/`.

---

## 3. Ajouter de nouvelles photographies ou votre CV

- **Photographies** : placez vos images (idéalement au format `.webp`) dans `public/assets/` (par exemple `public/assets/chine-01.webp`, `public/assets/logo-sheraton.png`), puis indiquez le chemin `assets/chine-01.webp` dans le fichier JSON correspondant (ou via l’éditeur local).
- **CV au format PDF** :
  1. Préparez une version publique de votre CV (en vérifiant si vous souhaitez y laisser ou non votre numéro de téléphone et votre adresse postale).
  2. Placez le fichier dans `public/assets/cv-bastien-bobo-charvet.pdf`.
  3. Dans `content/profile.json`, remplacez `"cvUrl": ""` par `"cvUrl": "assets/cv-bastien-bobo-charvet.pdf"`.
  4. Le bouton **« Télécharger mon CV »** apparaîtra automatiquement sur la page d’accueil et dans le pied de page.

---

## 4. Publier gratuitement le site (GitHub Pages ou Cloudflare Pages)

### Option A — Cloudflare Pages (recommandée, très simple)
1. Créez un dépôt GitHub privé ou public contenant ce projet.
2. Connectez ce dépôt sur [pages.cloudflare.com](https://pages.cloudflare.com/) (offre gratuite).
3. Paramètres de build :
   - **Build command** : `npm run build`
   - **Build output directory** : `dist`
4. À chaque `git push` après une modification de `content/*.json` ou `public/assets/*`, votre site est mis à jour automatiquement en moins d’une minute.

### Option B — GitHub Pages
1. Exécutez `npm run build` pour générer le dossier `dist/`.
2. Publiez le contenu de `dist/` sur votre branche `gh-pages` (ou via une GitHub Action standard).
3. Grâce au réglage `base: './'` dans `vite.config.ts`, toutes les images et ressources fonctionnent aussi depuis un sous-répertoire (`https://votre-compte.github.io/InsideBastienBoboCharvet/`).
