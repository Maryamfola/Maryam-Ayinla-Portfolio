# Deployment Guide

The portfolio is a static Vite application and requires no environment variables, backend, database, or serverless functions.

## Local production check

```bash
npm install
npm run typecheck
npm run lint
npm run build
npm run preview
```

Build command: `npm run build`  
Output directory: `dist`

## Create a GitHub repository

Only do this after the implementation and proposed commit plan are approved.

1. Create an empty GitHub repository for the portfolio.
2. In this project folder, initialise Git and add the remote.
3. Review `git status` and confirm no secrets or personal source documents are included.
4. Create small, meaningful commits.
5. Push the approved branch.

Example commands (replace the repository URL):

```bash
git init
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git add .
git commit -m "feat: build Maryam Ayinla portfolio"
git push -u origin main
```

## Deploy to Vercel

1. Sign in to Vercel and select **Add New → Project**.
2. Import the approved GitHub repository.
3. Confirm the framework preset is **Vite**.
4. Confirm Build Command is `npm run build`.
5. Confirm Output Directory is `dist`.
6. Do not add environment variables; the portfolio needs none.
7. Deploy and test the production URL.

## Configure a custom domain

1. Open the Vercel project and go to **Settings → Domains**.
2. Add the chosen domain.
3. Apply the DNS records Vercel provides at the domain registrar.
4. Decide whether the root or `www` hostname is primary and redirect the other to it.
5. Replace the canonical placeholder in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with the final HTTPS URL.
6. Build and deploy again, then verify HTTPS and social-sharing metadata.

## Production acceptance

- Open every navigation anchor and external link.
- Test View Résumé and Download Résumé.
- Check mobile, tablet, and desktop layouts.
- Navigate the page using only the keyboard.
- Confirm there are no browser-console errors or failed asset requests.
- Confirm the canonical URL, sitemap URL, and Open Graph URL match production.

## Rollback

In Vercel, open **Deployments**, select the last verified deployment, open its options menu, and choose **Promote to Production**. If the issue is content-only, revert the relevant Git commit and redeploy after local checks pass.
