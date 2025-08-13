# Tender-Ready Static Website (HTML/CSS/JS)

This is a GitHub Pages–friendly static site for a company bidding on **Manpower** and **Banking/Consultancy** tenders.

## Quick Start
1. Edit `/assets/js/config.js` with your company details.
2. Replace placeholder images in `/assets/img` and certificates in `/certs`.
3. Put your real PDFs in `/downloads` (filenames already linked in `downloads.html`).
4. Update the Formspree endpoint in `/assets/js/main.js` for the contact form.

## Deploy to GitHub Pages
- Create a repo (e.g., `tender-site`), push this folder.
- In GitHub: **Settings → Pages → Source: Deploy from branch → Branch: main → /(root)**.
- Your site will be live at `https://<username>.github.io/<repo>/`.
- Since this site uses root-relative links (`/path`), either host at a custom domain or:
  - Change links to relative paths in the HTML (e.g., `about.html` instead of `/about.html`), or
  - Set up a custom domain on Pages so root paths work.

## Customize
- Colors & brand text are in `/assets/js/config.js`.
- Content is in each HTML page; keep it short and tender-friendly.
- Replace the placeholder rows in `projects.html` with real work orders.

## License
Use freely for commercial purposes. No attribution required.