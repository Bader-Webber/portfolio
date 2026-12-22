# Bader Bin-Khethaila — portfolio

Plain HTML/CSS/JS. No build step, no framework. Open, edit, publish.

```
index.html                         Home: hero, selected work, about, experience, contact
work/kaust-passive-cooling.html    KAUST research case study
work/vertical-farm-capstone.html   Capstone (in progress)
work/race-car-aerodynamics.html    Race-car CFD
assets/css/site.css                All styling. Colours are tokens at the top (light + dark)
assets/js/site.js                  Theme toggle, PA clock, image viewer, scroll reveal, copy-email
assets/img/                        Web-optimized images (.webp)
assets/docs/                       Résumé PDF
_redirects                         Netlify only: makes yoursite.com/resume open the PDF
```

## Preview locally

```bash
python3 -m http.server 4321 --directory "/Users/baderbinkhethaila/Website making/portfolio"
```

Then open http://localhost:4321.

## Common edits

**Update the résumé.** Replace `assets/docs/Bader_Bin-Khethaila_Resume.pdf` with a new file *of the same name*. Every button picks it up.

**Add a photo to a case study.** Convert it to `.webp`, about 1600 px on the long edge (Squoosh.app works well), put it in `assets/img/`, then copy an existing `<figure>` block:

```html
<figure>
  <a class="frame r-43" data-zoom href="../assets/img/NEW.webp"><img src="../assets/img/NEW.webp" width="1600" height="1200" loading="lazy" alt="What the photo shows"></a>
  <figcaption><b>Short title.</b> What the visitor is looking at.</figcaption>
</figure>
```

Frame shapes: `r-43` (4:3), `r-34` (3:4), `r-169` (16:9), `r-11` (square). Add `contain` to the frame (e.g. `class="frame contain"`) for charts and drawings that must not be cropped. Wrap two or three figures in `<div class="figs two">` / `<div class="figs three">` for a row.

**Label data honestly.** Put `<span class="tag measured">Measured</span>`, `<span class="tag sim">Simulation</span>` or `<span class="tag planned">Planned</span>` at the start of a caption.

**Add a video.**

```html
<video controls preload="none" poster="../assets/img/POSTER.webp" width="1600" height="900">
  <source src="../assets/video/CLIP.mp4" type="video/mp4">
</video>
```

Keep clips short and compressed (H.264 MP4, ideally under 10 MB). For anything longer, upload to YouTube or Vimeo and embed it.

**Add a new project.** Copy `work/race-car-aerodynamics.html` (the shortest page), rename it and replace the content. Then add a card on the home page by copying one `<a class="card">` block inside `.work-grid`.

**Status chips.** `status done` (green), `status wip` (amber), `status plan` (indigo).

**Placeholders.** Search for `DEV PLACEHOLDER` to find every spot still waiting on material.

## Publish (free)

**Netlify Drop (simplest).** Go to app.netlify.com/drop and drag the whole `portfolio` folder onto the page. You get a URL right away. Add a custom domain later in Site settings → Domains. The `/resume` short link works there.

**GitHub Pages.** Push this folder to a repo, then turn on Settings → Pages → "Deploy from branch". `_redirects` is ignored there, so link to `/assets/docs/Bader_Bin-Khethaila_Resume.pdf` directly.
