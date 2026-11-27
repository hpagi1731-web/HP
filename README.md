# Personal Discussion — Bank Credited Salaried & Business PD

Installable Progressive Web App (PWA) for completing **Bank Credited Salaried** and **Business PD** credit appraisal forms with offline local draft saving, JSON backup/restore, and formatted A4 PDF report export.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Push to GitHub

1. Create a new empty repository on [GitHub](https://github.com/new).
2. Extract the downloaded project folder, open a terminal inside it, and run:

```bash
git init
git add .
git commit -m "Initial commit: Salaried & Business PD app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Free Public Hosting & Android APK

- **Vercel / Netlify (Recommended):** Import your GitHub repository on [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com) (Build command: `npm run build`, Output directory: `dist`). Your app gets a permanent public HTTPS URL automatically.
- **GitHub Pages:** In your repository go to **Settings → Pages → Build and deployment → Source: GitHub Actions**. Pushing to `main` triggers `.github/workflows/deploy.yml`.
- **Android APK:** Paste your public HTTPS URL into [pwabuilder.com](https://www.pwabuilder.com/) → **Package for Stores → Android** to download an installable `.apk`.
