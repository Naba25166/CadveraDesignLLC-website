# Cadvera Design LLC — deployment

## What to upload
Upload the entire contents of this folder to your web root (repository root for GitHub Pages).

| File | Purpose |
| --- | --- |
| `index.html` | The complete website. All CSS, JavaScript, fonts and images are embedded, so it works on its own. |
| `assets/` | Original image files, kept as editable masters and as a fallback source. |
| `404.html` | Friendly error page shown for unknown URLs. |
| `favicon.svg` | Browser tab / bookmark icon. |
| `CNAME` | Tells GitHub Pages the custom domain is cadveradesignllc.com. |
| `robots.txt` | Allows search engines to crawl the site. |
| `sitemap.xml` | Helps search engines index the homepage. |

## GitHub Pages
1. Upload every file above to the repository root (keep `assets/` as a folder).
2. Settings → Pages → Source: deploy from branch `main`, folder `/ (root)`.
3. Settings → Pages → Custom domain: `cadveradesignllc.com`.
4. Enable **Enforce HTTPS** once the domain check passes.

## Namecheap DNS
Advanced DNS → add:

- A record, host `@` → `185.199.108.153`
- A record, host `@` → `185.199.109.153`
- A record, host `@` → `185.199.110.153`
- A record, host `@` → `185.199.111.153`
- CNAME record, host `www` → `naba25166.github.io`

Propagation typically takes 15–60 minutes.

## Contact details used on the site
- Phone: (319) 512-9500 — opens the dialer on mobile
- Email: cadveradesignllc@gmail.com — opens the visitor's mail client
- Instagram: instagram.com/cadveradesignllc
