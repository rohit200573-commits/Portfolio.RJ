# Rohit Jha — Simple Student Portfolio

A clean, fast, dependency-free HTML/CSS/JS portfolio built from the data on your previous Vercel site — without any stuck loading overlay, heavy video, or broken external images.

## Files

- `index.html` — All portfolio content and sections (Hero, About, Skills, Tech Stack, Education, Projects, Badges & Certifications, Contact).
- `style.css` — Responsive styling with light and dark modes.
- `script.js` — Auto-detecting system theme (with live OS change updates and manual toggle), mobile menu, project and credential filtering, active nav highlight, and dynamic year.
- `assets/profile.jpg` — Profile photo shown in the Hero section.
- `assets/badges/` — 10 Google Cloud and SAS digital badge images.
- `assets/certificates/` — 7 MongoDB and NPTEL PDF certificates (the large Anaconda installer in `d:\badges` was skipped).

## How to Preview

Double-click `index.html` to open it directly in your browser.

## Optional Next Step

- **Resume PDF:** Drop your `resume.pdf` into this folder and change the two `https://portfolio-alpha-orcin-71.vercel.app/resume.pdf` links in `index.html` to `resume.pdf`.

## How to Deploy (Free)

- **GitHub Pages:** Push these files to a GitHub repo, then enable **Settings → Pages → Deploy from branch (`main`)**.
- **Vercel / Netlify:** Connect the GitHub repo (or drag-and-drop this folder into Netlify Drop) — no build command needed.
