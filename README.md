# Wonder Dog Training – Austin (Website Mockup)

Single-page marketing site mockup for **Wonder Dog Training – Austin** (wonderdogatx.com),
built as a self-contained static HTML file. Hash-based routing serves five "pages" from one file:
Home, About, Services, **Areas Served**, Testimonials, and Contact.

- **Live preview:** enable GitHub Pages (see below) → the site publishes at
  `https://<your-username>.github.io/<repo-name>/`
- **Local preview:** just open `index.html` in any browser — no build step, no dependencies.

## What's inside `index.html`

- Native HTML/CSS/JS, no framework, no build tools — everything is inlined in one file.
- Brand system: Navy `#06305B`, Coral `#EA4F47`, Barlow + Barlow Condensed typography.
- SEO scaffolding: per-page `<title>` / meta description swaps, and a `LocalBusiness`
  + `areaServed` JSON-LD block on the Areas Served section for the eventual WordPress build.
- Imagery is currently Unsplash placeholders — swap for real Wonder Dog photos before launch.

## Publish with GitHub Pages

1. Push this folder to a new **public** repo (public is required for free GitHub Pages).
2. In the repo: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**,
   Branch: `main`, Folder: `/ (root)`, then **Save**.
3. Wait ~1 minute for the first build. Your live share link will be:
   `https://<your-username>.github.io/<repo-name>/`

To later serve it from `wonderdogatx.com`, add a `CNAME` file with the domain and point DNS at GitHub Pages.
