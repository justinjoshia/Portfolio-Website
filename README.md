# Joes — Developer Portfolio (React + Tailwind CSS 4)

A single-page developer portfolio built with **React**, **Vite**, and **Tailwind CSS v4**,
styled with a black-and-white "IDE" theme (file-explorer sidebar + code-editor status bar).

---

## 1. What's inside

```
portfolio/
├── src/
│   ├── components/       ← one file per section (Hero, About, Skills, Projects, Experience, Contact, Sidebar, TopBar, StatusBar)
│   ├── data/
│   │   └── content.js    ← ALL your text content lives here (name, skills, projects, experience, links)
│   ├── hooks/
│   │   └── useReveal.js  ← scroll-reveal animation hook
│   ├── App.jsx           ← assembles all sections + tracks active section
│   └── index.css         ← Tailwind import + design tokens (colors, fonts)
├── index.html
├── package.json
└── vite.config.js
```

You will almost never need to touch the component files — just edit `src/data/content.js`
to update your name, email, skills, projects, and experience.

---

## 2. Requirements

Install **Node.js** (version 18 or newer) first: https://nodejs.org

Check it's installed:
```bash
node -v
npm -v
```

---

## 3. Run it on your computer

1. Unzip this project, then open a terminal inside the `portfolio` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local dev server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser.
   Any change you save in the code will reload automatically.

---

## 4. Edit your content

Open `src/data/content.js`. Everything you'd want to personalize is there:

- `profile` — your name, role, institution, about text, and social links (**email, GitHub, LinkedIn — replace the placeholders!**)
- `skills` — grouped skill tags
- `projects` — your project cards (title, badge, description bullets, tech stack)
- `experience` — your organizational/work experience timeline
- `navItems` — the sidebar file-explorer labels (only change if you add/remove a section)

No need to touch any `.jsx` file for basic content updates.

---

## 5. Build for production

When you're ready to deploy:
```bash
npm run build
```
This creates a `dist/` folder with the final optimized static site (HTML, CSS, JS).

To preview the production build locally before deploying:
```bash
npm run preview
```

---

## 6. Deploy it for free

### Option A: Vercel (recommended, easiest)
1. Push this project to a GitHub repository.
2. Go to https://vercel.com and sign in with GitHub.
3. Click **Add New Project**, select your repo.
4. Vercel auto-detects Vite — just click **Deploy**.
5. You'll get a live link like `your-project.vercel.app`.

### Option B: Netlify
1. Push this project to GitHub.
2. Go to https://netlify.com and sign in with GitHub.
3. Click **Add new site → Import an existing project**, select your repo.
4. Build command: `npm run build` — Publish directory: `dist`
5. Click **Deploy site**.

### Option C: GitHub Pages
1. Install the GitHub Pages helper:
   ```bash
   npm install -D gh-pages
   ```
2. In `package.json`, add:
   ```json
   "scripts": {
     "deploy": "vite build && gh-pages -d dist"
   }
   ```
3. In `vite.config.js`, add `base: '/your-repo-name/'` inside `defineConfig({...})`.
4. Run:
   ```bash
   npm run deploy
   ```

---

## 7. Customizing design tokens

Colors and fonts are defined in `src/index.css` under `@theme { ... }`:
```css
--color-bg: #0b0b0c;
--color-text: #f2f1ed;
--font-display: 'Fraunces', serif;
--font-mono: 'JetBrains Mono', monospace;
```
Change these values to adjust the whole site's palette/typography consistently.

---

## 8. Quick checklist before publishing

- [ ] Replace `your.email@example.com` in `content.js`
- [ ] Replace GitHub and LinkedIn placeholder URLs in `content.js`
- [ ] Double-check project links / add real GitHub repo links to your projects if available
- [ ] Run `npm run build` once to confirm no errors
- [ ] Deploy via Vercel/Netlify and add the live link to your CV
