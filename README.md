# Matěj Vítek — Portfolio Site

A single-page, bilingual (EN/CZ) portfolio site. Plain HTML/CSS/JS — no build step, no dependencies to install.

## Files

- `index.html` — all page content and structure (English copy lives directly in the HTML; both languages are swapped in by `js/script.js`)
- `css/style.css` — all styling
- `js/script.js` — language switching (EN/CZ), mobile menu, scroll animations, and the translation text for both languages
- `images/headshot.jpg` — your photo (currently pulled from your 2025 CV — swap this file for an updated one whenever you like, just keep the filename the same, or update the `src` in `index.html`)
- `CNAME` — tells GitHub Pages to serve the site at `matejvitek.com`

## Editing content

- **English text**: edit directly inside `index.html`.
- **Czech text**: edit the `cs` section inside `js/script.js` (the `translations` object near the top of the file). Each line is `"key": "text"` — just change the text between the quotes, keep the key and quotes as they are.
- Whenever you update English copy in `index.html`, update the matching key in the `en` section of `script.js` too, so both languages stay in sync (the site swaps between them using these keys).
- To change the language the site opens in by default: it currently auto-detects — Czech if the visitor's browser is set to Czech/Slovak, English otherwise. Visitors' explicit choice (via the EN/CZ button) is remembered on their device afterwards.

## Previewing locally

Open `index.html` directly in a browser, or for a closer-to-production preview, run from inside this folder:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to matejvitek.com via GitHub Pages (free)

1. Create a new **public** GitHub repository (e.g. `matejvitek-portfolio`).
2. Push the contents of this folder to the repository (the `CNAME` file must sit at the root of the repo).
3. In the repo, go to **Settings → Pages**, set the source branch to `main` (root), and save.
4. At your domain registrar (wherever you bought `matejvitek.com`), set up DNS:
   - Four **A records** for the root domain (`@`) pointing to GitHub Pages' IPs:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A **CNAME record** for `www` pointing to `<your-github-username>.github.io`
   - (Exact field names vary by registrar — look for "DNS management" or "DNS records.")
5. Back in **Settings → Pages**, enter `matejvitek.com` as the custom domain and enable **Enforce HTTPS** once it's available (can take a few hours after DNS propagates).

Full GitHub instructions: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Things to update later

- Swap in a newer/higher-res headshot when you have one.
- Add a downloadable CV/resume once you have a version that doesn't include your references' personal emails (recommend keeping "references on request" as-is and sharing the CV directly with employers instead).
- If you get concrete numbers for any of your campaigns (follower growth %, engagement, leads generated, etc.), add them — specific numbers make the strongest impression on recruiters.
- Update the RPA end date / add your next role once you know what's next after this month.
