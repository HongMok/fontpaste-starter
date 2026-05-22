# FontPaste - Fancy Text Generator

A free online fancy text generator and aesthetic font converter built with Next.js 15. Transform your text into beautiful Unicode fonts for Instagram, Discord, TikTok, and more.

## Features

- 🎨 **10+ Font Styles**: Cursive, Bold, Italic, Gothic, Bubble, Vaporwave, Small Text, and more
- ⚡ **Instant Conversion**: Real-time text transformation as you type
- 📋 **One-Click Copy**: Easy copy-to-clipboard functionality
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- 🔍 **SEO Optimized**: Complete metadata, sitemap, and schema markup
- 🚀 **Fast Performance**: Built with Next.js 15 and optimized for speed
- ♿ **Accessible**: WCAG compliant with semantic HTML

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel
- **Analytics**: Google Analytics (placeholder included)
- **Monetization**: Google Adsense (placeholder slots included)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
fontpaste/
├── app/
│   ├── page.tsx                          # Homepage
│   ├── layout.tsx                        # Root layout
│   ├── sitemap.ts                        # Dynamic sitemap
│   ├── robots.ts                         # Robots.txt
│   ├── cursive-text-generator/           # Cursive text page
│   ├── bold-text-generator/              # Bold text page
│   ├── italic-text-generator/            # Italic text page
│   ├── small-text-generator/             # Small text page
│   ├── gothic-text-generator/            # Gothic text page
│   └── bubble-text-generator/            # Bubble text page
├── components/
│   ├── Header.tsx                        # Site header
│   ├── Footer.tsx                        # Site footer
│   ├── TextConverter.tsx                 # Main converter component
│   ├── PageTemplate.tsx                  # Reusable page template
│   └── AdSlot.tsx                        # Adsense placeholder
├── lib/
│   └── textConverters.ts                 # Unicode conversion logic
└── public/                               # Static assets
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy
4. Set up your custom domain (e.g., fontpaste.com)

```bash
# Or deploy via Vercel CLI
npm i -g vercel
vercel
```

### Environment Variables

Add these to your Vercel project settings:

- `NEXT_PUBLIC_GA_ID`: Your Google Analytics measurement ID
- `NEXT_PUBLIC_ADSENSE_ID`: Your Google Adsense publisher ID

## SEO Configuration

The site includes:

- ✅ Optimized meta titles and descriptions for each page
- ✅ Open Graph tags for social sharing
- ✅ Dynamic XML sitemap
- ✅ Robots.txt configuration
- ✅ Schema.org structured data (WebApplication)
- ✅ Semantic HTML structure
- ✅ Mobile-friendly responsive design

## Adding New Font Styles

1. Add the Unicode character map to `lib/textConverters.ts`
2. Create a new page in `app/[style-name]-generator/page.tsx`
3. Update the sitemap in `app/sitemap.ts`
4. Add links in Header and Footer components

## Monetization

### Google Adsense

Replace the `AdSlot` component placeholders with actual Adsense code:

```tsx
// components/AdSlot.tsx
<ins className="adsbygoogle"
     style={{ display: 'block' }}
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="XXXXXXXXXX"
     data-ad-format="auto"></ins>
```

### Recommended Ad Placements

- Homepage: 2 ad slots (middle + bottom)
- Subpages: 2 ad slots (middle + bottom)
- Sidebar: 1 ad slot (desktop only)

## Analytics

Uncomment the Google Analytics code in `app/layout.tsx` and add your measurement ID.

## Performance

- Lighthouse Score: 95+ (Performance, Accessibility, Best Practices, SEO)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Static generation for all pages (SSG)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - feel free to use this project for your own sites.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## Roadmap

- [ ] Add more font styles (Vaporwave, Strikethrough, Underline, etc.)
- [ ] Create platform-specific pages (Instagram, Discord, TikTok)
- [ ] Add blog section for SEO content
- [ ] Implement favorites/history feature
- [ ] Add dark mode
- [ ] Create API endpoint for programmatic access

## Support

For issues or questions, please open a GitHub issue.

---

Built with ❤️ using Next.js and Tailwind CSS
