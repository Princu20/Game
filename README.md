# PitchPulse - Free Cricket Info Site

Static site (HTML/CSS/JS). No build step. Free-to-play information only: no deposits, betting or cash prizes.

## Files
index.html, legal.html, css/style.css, js/main.js, _headers, robots.txt, sitemap.xml

## Before launch
1. Replace `www.example.com` in index.html, robots.txt, sitemap.xml with your domain.
2. Replace `hello@example.com` in js/main.js and the social links in index.html.
3. Replace sample match/player data in js/main.js with verified data.
4. Have legal text in legal.html reviewed by a professional.

## Deploy to Cloudflare Pages
**Option A: Git**
1. Push this folder to GitHub or GitLab.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Select the repo. Framework preset: None. Build command: leave empty. Output directory: `/`.
4. Click Save and Deploy. Your site goes live at `<project>.pages.dev`.

**Option B: Direct upload**
1. Workers & Pages > Create > Pages > Upload assets.
2. Name the project, drag in this folder (or the zip contents), then Deploy.

## Custom domain
1. Open your Pages project > Custom domains > Set up a custom domain.
2. Enter e.g. `www.yourdomain.com` and continue.
3. If the domain uses Cloudflare DNS, the CNAME record is added automatically. Otherwise add a CNAME for `www` pointing to `<project>.pages.dev` at your DNS provider.
4. For the root domain (`yourdomain.com`), move your DNS to Cloudflare (nameservers), then add it the same way.
5. Wait for the SSL certificate to show Active, usually a few minutes.
