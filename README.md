# Azbayar — Portfolio

React + TypeScript + Tailwind CSS v4 + Framer Motion (smooth scroll via Lenis).

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Edit your content

Everything lives in **`src/data/content.ts`**: name, email, social links, About text,
projects, experience, process steps and skills. Search for `TODO` to find placeholders:

- `site.email` and `site.socials` (LinkedIn, Behance, Dribbble URLs)
- Project years and roles
- Experience dates (`period`)
- Education years

## Replace project images

1. Put your image in `public/images/` (WebP or JPG, ~1600px wide).
2. In `content.ts`, set `cover: "images/your-file.webp"` on the project.

Until then, each project shows generated placeholder artwork.
Your portrait is `public/images/azbayar-portrait.webp` (swap the file to change it).

## Before publishing

1. In `index.html`, replace every `YOUR-DOMAIN.com` (canonical, Open Graph, JSON-LD).
2. Do the same in `public/robots.txt` and `public/sitemap.xml`.
3. Add a 1200×630 image at `public/images/og.jpg` and point `og:image` to it for nicer link previews.

## Deploy

The build is fully static and uses hash routing (`/#/work/...`), so it works on any host
without server rewrites.

- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **GitHub Pages:** push the contents of `dist` to your `gh-pages` branch.

## Notes

- Case studies are labeled as academic, concept or personal projects. Keep them honest:
  only add real client names, results or launches if they are true.
- Fonts load from Google Fonts (Inter). Self-host them with `@fontsource/inter` for maximum privacy/performance if you prefer.
