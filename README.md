# artemlabs.me

My personal site. Plain HTML and CSS, no build step. Open `index.html` in a browser to see it.

## Look

Paper, ink and red thread. The cross-stitch (portrait, ornament band, city dishes, thread) is drawn by `site.js` on canvas; patterns for the dishes are 16x16 grids at the top of the dishes block. The portrait is generated from `assets/photos/me.jpg`.

## Link preview

`assets/og.png` (1200x630) is the LinkedIn and social preview. Its source is `assets/og-src/og.html`; re-render with headless Chrome at 1200x630 after changing it.

## Filling it in

Anything highlighted in yellow on the page is a placeholder. Search `index.html` for `todo` and `TODO` to find them all.

- **Photos:** drop files into `assets/photos/` (names are in the README there). They appear on their own.
- **Screenshots:** optional, `assets/shots/`.
- **CV:** put the PDF(s) in `cv/`.
- **Links:** replace every `#TODO-...` href (YouTube, Spotify, Cyberforge, LinkedIn).
- **Email:** change `hello@artemlabs.me` in the contact section if you pick a different address (it's in two places on the same line block).
- When it's all filled in, delete the "placeholders" block near the bottom of `styles.css`.

## Putting it on GitHub Pages

1. Create a repo (for example `artemlabs`) and push this folder to `main`.
2. Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Custom domain: `artemlabs.me` (the `CNAME` file already says this). Tick *Enforce HTTPS* once it's available.
4. At your domain registrar, add these DNS records:

| Type  | Name | Value                  |
|-------|------|------------------------|
| A     | @    | 185.199.108.153        |
| A     | @    | 185.199.109.153        |
| A     | @    | 185.199.110.153        |
| A     | @    | 185.199.111.153        |
| AAAA  | @    | 2606:50c0:8000::153    |
| AAAA  | @    | 2606:50c0:8001::153    |
| AAAA  | @    | 2606:50c0:8002::153    |
| AAAA  | @    | 2606:50c0:8003::153    |
| CNAME | www  | ambergoni.github.io    |

DNS can take up to a day to settle. If you set up email on the same domain, keep its MX/TXT records; they don't clash with these.

## Files

```
index.html     the page
styles.css     all styling (light and dark)
site.js        small extras: photo slots, copy email, fade-in
404.html       not-found page
CNAME          custom domain for GitHub Pages
assets/        favicon, app icons, photos, screenshots
cv/            CV PDFs
```
