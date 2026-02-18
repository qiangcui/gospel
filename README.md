<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1a_x2mUq8kW3pkDjVxd03FfQ-TioO5Zwh

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy

### GitHub Pages

1. Push this repo to GitHub (e.g. `main` branch).
2. In the repo: **Settings → Pages → Build and deployment**:
   - **Source**: GitHub Actions.
3. Trigger a deploy by pushing to `main` or running the workflow from the **Actions** tab.
4. The site will be at `https://<username>.github.io/<repo-name>/` (e.g. `https://yourname.github.io/gospel/`).

### Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. **Add New Project** → import this repository.
3. Leave build settings as default (Vite is auto-detected; build: `npm run build`, output: `dist`).
4. Add `GEMINI_API_KEY` in **Project Settings → Environment Variables** if the app needs it.
5. Deploy. Future pushes to `main` will auto-deploy via Vercel’s GitHub integration.
