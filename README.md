# Shubh Jaiswal — Professional Portfolio

An interactive spatial UI/UX portfolio built with HTML5, CSS3, ES6 Modules, Anti-Gravity Fluid WebGL Canvas, and Vite.

---

## 🚀 Vercel Deployment Instructions

This repository is fully configured for seamless 1-click hosting on **Vercel**.

### Option 1: Deploy via GitHub (Recommended)

1. Push this project to your GitHub repository:
   ```bash
   git add .
   git commit -m "Configure Vercel deployment & Vite build"
   git push origin main
   ```

2. Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Vercel will automatically detect **Vite** configuration with:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **"Deploy"**!

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Configuration Files Included for Vercel

- `vercel.json` — Pre-configures SPA routes, build commands, and Vite framework detection.
- `vite.config.js` — Configures output directory (`dist`), asset bundling, and dev server options.
- `.vercelignore` — Prevents unnecessary files from being uploaded during deployment.
- `package.json` — Contains `build`, `dev`, and `preview` scripts.
