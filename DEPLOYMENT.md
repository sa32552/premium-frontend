# Guide de Déploiement

## Déploiement sur Netlify via GitHub

### Prérequis
- Un compte GitHub
- Un compte Netlify
- Git installé sur votre machine

### Étape 1: Préparer le repository GitHub

1. Créez un nouveau repository sur GitHub
2. Initialisez Git dans votre projet (si ce n'est pas déjà fait) :
   ```bash
   git init
   ```

3. Ajoutez tous les fichiers :
   ```bash
   git add .
   ```

4. Faites votre premier commit :
   ```bash
   git commit -m "Initial commit"
   ```

5. Ajoutez le remote :
   ```bash
   git remote add origin https://github.com/votre-username/premium-frontend.git
   ```

6. Pushez votre code :
   ```bash
   git branch -M main
   git push -u origin main
   ```

### Étape 2: Déployer sur Netlify

1. Connectez-vous à votre compte Netlify
2. Cliquez sur "Add new site" → "Import an existing project"
3. Sélectionnez "GitHub" comme provider
4. Autorisez Netlify à accéder à votre compte GitHub
5. Sélectionnez le repository `premium-frontend`
6. Configurez les paramètres de build :
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18`
7. Cliquez sur "Deploy site"

### Étape 3: Personnaliser le déploiement

#### Configuration du domaine
1. Allez dans "Site settings" → "Domain management"
2. Cliquez sur "Add custom domain"
3. Entrez votre domaine personnalisé
4. Suivez les instructions pour configurer les DNS

#### Configuration des redirects
Le fichier `netlify.toml` contient déjà une configuration pour gérer le routing React. Vous pouvez le modifier selon vos besoins.

#### Variables d'environnement
1. Allez dans "Site settings" → "Environment variables"
2. Ajoutez vos variables d'environnement
3. Redéployez votre site pour appliquer les changements

### Déploiement automatique

Netlify déploiera automatiquement votre site chaque fois que vous poussez des changements sur la branche `main` de votre repository GitHub.

### Déploiement de preview

Pour voir les changements avant de les déployer en production :
1. Créez une nouvelle branche :
   ```bash
   git checkout -b feature/ma-fonctionnalite
   ```
2. Faites vos changements et commitez-les
3. Pussez la branche :
   ```bash
   git push origin feature/ma-fonctionnalite
   ```
4. Netlify créera automatiquement un déploiement de preview

### Dépannage

#### Erreur de build
- Vérifiez que toutes les dépendances sont dans `package.json`
- Assurez-vous que Node.js version 18 est utilisée
- Consultez les logs de build dans Netlify

#### Problèmes de routing
- Vérifiez que `netlify.toml` est correctement configuré
- Assurez-vous que le routing est géré dans votre application React

#### Images ou assets manquants
- Vérifiez que tous les fichiers dans le dossier `public` sont commités
- Assurez-vous que les chemins des fichiers sont corrects

### Autres plateformes

#### Vercel
Vous pouvez également déployer sur Vercel :
1. Importez votre repository GitHub
2. Configurez les paramètres de build
3. Déployez

#### GitHub Pages
Pour déployer sur GitHub Pages :
1. Allez dans les settings du repository
2. Activez GitHub Pages
3. Sélectionnez la branche `main` et le dossier `dist`
4. Configurez le build avec GitHub Actions
