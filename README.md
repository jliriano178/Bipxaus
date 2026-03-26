# BIPXAUS — Warrior Training System

A personalized workout app themed around Pijao warrior culture.

---

## Deploy to Vercel (Easiest — 3 minutes)

### Step 1: Push to GitHub
```bash
# Unzip, then in the bipxaus-app folder:
git init
git add .
git commit -m "BIPXAUS v1"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bipxaus.git
git push -u origin main
```

### Step 2: Deploy
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `bipxaus` repo
4. Vercel auto-detects Vite — just click **Deploy**
5. Done. You get a URL like `bipxaus.vercel.app`

Every push to `main` auto-deploys.

---

## Deploy to Netlify (Alternative)

1. Go to [app.netlify.com](https://app.netlify.com)
2. Drag the `dist` folder onto the page (after running `npm run build`)
3. Or connect your GitHub repo for auto-deploys

---

## Run Locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

---

## How It Works

- **Onboarding** collects name, age, weight, goal, experience, activities, and training days
- **6-day split** adapts exercises to your equipment and rotates weekly
- **Conditioning day** matches your activity (boxing, BJJ, running, yoga, swimming, cycling, MMA)
- **Weight recommendations** calculated from your profile (bodyweight × exercise multiplier × level × goal × age)
- **All data** stored in localStorage — nothing leaves the browser
