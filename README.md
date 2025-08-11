# haruna-hosokawa-site

Static site for violinist Haruna Hosokawa. Generated 2025-08-10.

## Files
- `index.html` – one-page site with EN/JA/RO content toggles
- `assets/css/style.css` – Tailwind utility-powered custom styles (via CDN)
- `assets/js/main.js` – language toggle & contact form handling
- `assets/img/` – put your images here (replace hero.jpg and gallery images)

## How to publish on GitHub Pages
1. Create a new repo on GitHub named **haruna-hosokawa-site** under user **chomupudding14**.
2. Upload all files/folders in this zip to the repo root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set:
   - Source: **Deploy from a branch**
   - Branch: **main** and folder **/** (root)
5. Wait ~1 minute. Your site will be live at: `https://chomupudding14.github.io/haruna-hosokawa-site/`

## Contact form (Formspree)
- Replace the `action` URL in `index.html` (`https://formspree.io/f/your_form_id`) with your Formspree endpoint.
  - Create a free Formspree project: https://formspree.io/
  - Add your email and verify.
  - Copy the **form ID** and paste in the action URL.

## Custom domain (optional)
1. In repo root, create a file named **CNAME** with your domain, e.g. `haruna-hosokawa.com`
2. In your DNS, add a CNAME record: host `www` → `chomupudding14.github.io`

## Editing content
- Replace placeholder texts with your actual biography, events, and past concerts.
- Put your images into `assets/img/` and update the `src` references in `index.html`.

## Notes
- This template does not require any server. Everything runs on GitHub Pages.
- If you prefer separate pages per language, we can split into `/en`, `/ja`, `/ro` directories easily.
