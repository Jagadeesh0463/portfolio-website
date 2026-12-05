# S Jagadeesh – Portfolio Website

A fast, secure, single-page portfolio built from my resume. It uses plain HTML, CSS and JavaScript,
with no framework, no build step and no database.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole site (Home, About, Experience, Skills, Projects, Contact) |
| `assets/css/styles.css` | All styling (dark navy theme, Inter font, cyan accent) |
| `assets/js/main.js` | Mobile menu, theme switch, typing effect, scroll animations (no libraries) |
| `assets/js/theme-init.js` | Applies the saved light/dark choice before the page draws |
| `assets/img/` | Hero graphic, favicon, social-preview image |
| `assets/S-Jagadeesh-Resume.pdf` | Downloadable resume |
| `thanks.html` | Page shown after the contact form is sent |
| `404.html` | "Page not found" page |
| `netlify.toml` | Security headers and caching rules for Netlify |
| `robots.txt`, `sitemap.xml` | Help search engines find the site |

## Deploy on Netlify

1. Log in to Netlify and open your site (or click **Add new site → Deploy manually**).
2. Drag the whole `Portfolio-Website` folder onto the deploy area.
3. Done. Netlify reads `netlify.toml` automatically.
4. In **Site configuration → Forms**, enable form detection so the contact form works.
   Set a notification email under **Forms → Form notifications**.

If you deploy to a different address than `sjagadeesh-portfolio.netlify.app`, update that address in
`index.html` (canonical and og tags), `robots.txt` and `sitemap.xml`.

---

## How the site handles the important website factors

### 1. Architecture and scalability
- **Static site on a CDN.** Netlify copies the files to servers around the world, so the site
  handles traffic spikes with no server to crash and no database to overload.
- **No backend, no build tools, no npm packages.** Nothing to patch, and no dependency can be
  compromised (supply-chain attacks).
- **Easy to extend.** Add a project by copying one `<article class="glass card project">` block.

### 2. Authentication
- A public portfolio **does not need login**. Adding accounts would add a password database and
  sign-in pages, which are the main targets for attackers, with no benefit to visitors.
- Your real "admin" is your **Netlify account**. Protect that:
  - Turn on **two-factor authentication (2FA)** in Netlify and GitHub.
  - Use a unique, strong password (a password manager helps).
  - If you later need a private area (for example, client files), use Netlify's built-in
    password protection or Netlify Identity instead of writing your own login.

### 3. Protection from attackers (security headers in `netlify.toml`)
| Header | What it blocks |
|---|---|
| `Content-Security-Policy` | Scripts injected by attackers (XSS). Only this site's own `main.js` can run, and the site contains no inline scripts |
| `Strict-Transport-Security` | Downgrade to insecure HTTP; HTTPS is forced for 2 years |
| `X-Frame-Options: DENY` + `frame-ancestors 'none'` | Clickjacking: your site can't be hidden inside another site |
| `X-Content-Type-Options: nosniff` | Browsers treating files as a different, dangerous type |
| `Referrer-Policy` | Leaking full page addresses to other sites |
| `Permissions-Policy` | Use of camera, microphone, location etc., which the site never needs |
| `Cross-Origin-Opener-Policy` | Other windows tampering with this page |

More protections:
- **Contact form spam:** a hidden honeypot field catches bots, and Netlify also filters spam.
  Inputs have length limits. No form data is stored on this site.
- **Outbound links** use `rel="noopener noreferrer"`, so linked sites can't control this tab.
- **JavaScript** writes text with `textContent`, never `innerHTML`, so it can't inject HTML.
- **HTTPS** is automatic and free on Netlify.
- **DDoS:** Netlify's CDN absorbs large traffic floods for static sites.

Check the headers after deploying at https://securityheaders.com (aim for grade A) and
https://observatory.mozilla.org.

### 4. Privacy
- The **phone number is not shown** on the website, to avoid spam calls and scraping.
  Note: the downloadable resume PDF still contains it. Remove it from the PDF if you prefer.
- No analytics, cookies or trackers, so no cookie banner is needed.

### 5. Performance
- Tiny page: no frameworks, one CSS file, one small JS file, SVG graphics.
- Fonts load with `display=swap`, so text shows immediately.
- Caching: HTML always fresh; CSS/JS/images cached for a week. When you change CSS or JS,
  bump the `?v=2` number (to `?v=3` and so on) in the HTML so visitors get the new version.
- Check with Google PageSpeed Insights: https://pagespeed.web.dev

### 6. SEO and sharing
- Title, description, canonical URL, `robots.txt`, `sitemap.xml`.
- Open Graph tags + `og-image.png` for nice previews on LinkedIn and WhatsApp.
- Structured data (schema.org `Person`) so search engines understand who you are.
- After deploying, submit the sitemap in Google Search Console.

### 7. Light and dark theme
- By default the site **follows the visitor's device setting** (`prefers-color-scheme`). Phones and
  laptops that switch to dark mode at night therefore get the dark theme automatically, with no
  guessing based on the clock.
- The **theme button** in the header cycles **Auto → Light → Dark**. A pinned choice is saved in the
  browser (`localStorage`); choosing Auto removes it again.
- `assets/js/theme-init.js` applies a saved choice before the page draws, so there is no flash of the
  wrong colours. It is a separate file (not inline) so the strict CSP still applies.
- Both themes use text/background contrast that meets WCAG AA.

### 8. Accessibility
- Semantic sections and headings, "Skip to content" link, keyboard focus outlines,
  labelled form fields, accessible mobile menu button.
- Animations are turned off for people who set "reduce motion" on their device.

## Maintenance checklist
- [ ] Update the resume PDF and the Experience section when your role changes.
- [ ] Keep 2FA on for Netlify, GitHub and your email account.
- [ ] Re-run securityheaders.com and PageSpeed after big changes.
- [ ] Add the Agensi listing link to the Lead Follow-up project once it is approved.
