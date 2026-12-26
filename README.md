# HHNV Induwara — Portfolio (HTML · CSS · JavaScript)

A plain HTML/CSS/JS version of my portfolio — no build step, no frameworks.
It runs directly on **GitHub Pages**.

```
index.html                    ← all page text and sections
css/styles.css                ← all styles (dark theme, red/blue accents)
js/main.js                    ← menu, animations, gallery filter, contact form
assets/Nethsara_Vimukthi_CV.pdf
assets/gallery/               ← put gallery photos here
favicon.svg
.nojekyll                     ← tells GitHub Pages to serve files as-is
```

## Publish on GitHub Pages

1. Put these files in the **root** of the repository `hhnethsara/hh_nethsara`
   (replace the old React files, or use a fresh repository).
   ```sh
   git add -A
   git commit -m "Static HTML/CSS/JS portfolio"
   git push origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)** → **Save**
3. After a minute the site is live at
   **https://hhnethsara.github.io/hh_nethsara/**

To preview locally, just open `index.html` in a browser
(or run `python3 -m http.server` in this folder and visit http://localhost:8000).

## Editing

### Text
Open `index.html` and change the text directly. Sections are in page order:
home, about, education, skills, projects, teaching, community, leadership,
taekwondo, gallery, contact, footer. Search for `id="projects"` etc.

### Links that still say "coming soon"
Unfinished links look like this:
```html
<a href="#contact" aria-label="... (link coming soon)" title="Link coming soon" aria-disabled="true" class="cursor-not-allowed ...">
```
Replace with the real link and remove the "coming soon" bits:
```html
<a href="https://github.com/hhnethsara/pharmora" target="_blank" rel="noopener noreferrer" aria-label="Pharmora on GitHub" class="...">
```
Still to fill in: the three project GitHub links and the Java session video link.

### Gallery photos
1. Copy the photo into `assets/gallery/` (e.g. `taekwondo-1.jpg`, ideally under 400 KB).
2. In `index.html`, inside `id="gallery"`, find the card you want and replace the
   placeholder block `<div role="img" aria-label="... (placeholder)" class="bg-placeholder ...">…</div>` with:
   ```html
   <img src="assets/gallery/taekwondo-1.jpg" alt="Describe the photo" loading="lazy" decoding="async"
        class="h-full w-full object-cover transition-transform duration-500 group-hover/photo:scale-105">
   ```
3. Change the caption text under it. Cards with a real photo open in a
   full-size viewer automatically when clicked.

Your portrait in the top section works the same way (look for `Your photo`).

### Contact email
The contact form opens the visitor's email app. The address is set at the top of
`js/main.js` (`CONTACT_EMAIL`).

### CV
Replace `assets/Nethsara_Vimukthi_CV.pdf` with a new file of the same name.
