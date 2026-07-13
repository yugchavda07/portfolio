# Yug Chavda Portfolio

A beginner-friendly, production-ready personal portfolio built with React and Tailwind CSS.

## What this project includes

- Clean hero section with your photo
- Logo mark and name in the header
- Resume-based content for experience, projects, and contact
- Simple file structure that is easy to understand
- Ready-to-deploy Vite source structure

## Folder structure

```text
portfolio/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ README.md
├─ tailwind.config.js
├─ vite.config.js
├─ .gitignore
├─ public/
│  └─ profile_photo.jpeg
├─ src/
│  ├─ App.jsx
│  ├─ index.css
│  ├─ main.jsx
│  ├─ components/
│  └─ data/
└─ dist/ (generated after build, do not commit)
```

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

The production files are generated in `dist/`.

## Where to put your photo

Place your portrait image at `public/profile_photo.jpeg`. The hero will load it automatically.

If you already uploaded the file as part of the chat, save it into that exact path before running `npm run build` or `npm run dev`.

## Deploy

You can deploy the project to Vercel, Netlify, or GitHub Pages after running the production build.

## Notes

- Generated build folders and dependencies are ignored with `.gitignore`.
- The brand mark in the header is a simple `YC` monogram for clarity and readability.
- The code is split into small files so it is easy to extend later.
