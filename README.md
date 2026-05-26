# Unicode Font Generator Starter

A Next.js starter template for building Unicode text converter tools — like [fontpaste.net](https://fontpaste.net).

## Live Demo

[fontpaste.net](https://fontpaste.net) — built with this template.

## What's included

- Next.js app with per-tool dynamic routes (`/[slug]`)
- Unicode text conversion engine (`lib/textConverters.ts`)
- Tool data structure with SEO fields (`lib/data/tools.js`)
- Sitemap and robots.txt generation
- TailwindCSS styling
- Copy-to-clipboard UX

## Quick start

```bash
git clone https://github.com/YOUR_USERNAME/fontpaste-starter
cd fontpaste-starter
npm install
npm run dev
```

## Customization

1. **Add your domain** — replace `yourdomain.com` in `lib/data/tools.js` and `app/layout.tsx`
2. **Add font styles** — extend `unicodeMaps` in `lib/textConverters.ts`
3. **Add tools** — add entries to the `tools` array in `lib/data/tools.js`
4. **Update metadata** — edit `siteConfig` in `lib/data/tools.js`

## Adding a new font style

In `lib/textConverters.ts`, add a map entry and a style:

```ts
// 1. Add to unicodeMaps
gothic: { a: '𝖆', b: '𝖇', /* ... */ },

// 2. Add to textStyles
{ name: 'Gothic', slug: 'gothic', convert: (t) => convertWithMap(t, unicodeMaps.gothic), description: 'Medieval gothic style' },
```

Then add a matching tool entry in `lib/data/tools.js` with `transformKey: "gothic"`.

## License

MIT
