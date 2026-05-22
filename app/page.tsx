import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TextConverter from '@/components/TextConverter';
import SEOHead from '@/components/SEOHead';
import Link from 'next/link';
import { getAllStyles } from '@/lib/textConverters';
import { getAllTools, siteConfig } from '@/lib/data/tools';
import { generateFAQSchema } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Fancy Text Generator - Free Aesthetic Font Converter | FontPaste",
  description: "Transform your text into fancy fonts and aesthetic styles. Free online text generator for Instagram, Discord, TikTok, and more. Copy and paste beautiful Unicode fonts instantly.",
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    title: "Fancy Text Generator - Free Aesthetic Font Converter | FontPaste",
    description: "Transform your text into fancy fonts and aesthetic styles. Free online text generator for Instagram, Discord, TikTok, and more.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.siteName,
    type: 'website',
    images: [{ url: `${siteConfig.siteUrl}/og-image.png` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Fancy Text Generator - Free Aesthetic Font Converter | FontPaste",
    description: "Transform your text into fancy fonts and aesthetic styles. Free online text generator for Instagram, Discord, TikTok, and more.",
    images: [`${siteConfig.siteUrl}/og-image.png`],
  },
};

export default function Home() {
  const allStyles = getAllStyles();
  const serializableStyles = allStyles.map(({ name, slug, description }) => ({ name, slug, description }));
  const allTools = getAllTools();

  const homepageFAQ = [
    {
      question: "Is this fancy text generator free?",
      answer: "Yes! FontPaste is completely free to use. Generate unlimited fancy text without any registration or payment required."
    },
    {
      question: "Will these fonts work on Instagram and Discord?",
      answer: "Absolutely! Our fonts use Unicode characters that are supported by all major platforms including Instagram, Discord, TikTok, Twitter, Facebook, WhatsApp, and virtually all social media and messaging apps."
    },
    {
      question: "How does the text converter work?",
      answer: "We convert your regular text into Unicode characters that look like different fonts. These are actual characters (not images or formatting), so they work everywhere and can be copied and pasted freely."
    },
    {
      question: "Can I use fancy text for my Instagram bio?",
      answer: "Yes! Fancy text is perfect for Instagram bios, captions, comments, and stories. It helps your profile stand out and adds personality to your content."
    },
    {
      question: "Do these fonts work on mobile devices?",
      answer: "Yes, all our generated fonts work perfectly on mobile devices including iPhone, Android, iPad, and tablets. Unicode characters are universally supported."
    },
    {
      question: "What's the difference between fancy text and regular fonts?",
      answer: "Regular fonts require special formatting that doesn't work on most social media. Our fancy text uses Unicode characters that are actual letters, so they work everywhere without any special formatting."
    }
  ];

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "FontPaste - Fancy Text Generator",
    "description": siteConfig.siteDescription,
    "url": siteConfig.siteUrl,
    "applicationCategory": "UtilityApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": allTools.map(t => t.title)
  };

  const faqSchema = generateFAQSchema(homepageFAQ);

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [webAppSchema, faqSchema]
  };

  return (
    <>
      <SEOHead schemaData={combinedSchema} />
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Fancy Text Generator & Aesthetic Font Converter
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your text into beautiful Unicode fonts. Perfect for Instagram bios, Discord usernames, TikTok captions, and gaming names. Copy and paste instantly!
            </p>
          </div>

          <TextConverter styles={serializableStyles} />

          <div className="mt-16 bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Use This Fancy Text Generator</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              <li>Type or paste your text in the input box above</li>
              <li>Browse through the different font styles generated automatically</li>
              <li>Click the &ldquo;Copy&rdquo; button next to your favorite style</li>
              <li>Paste the fancy text anywhere you want - Instagram, Discord, TikTok, Twitter, Facebook, WhatsApp, or any platform</li>
            </ol>
          </div>

          <div className="mt-12 bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Font Style Generators</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {tool.title.replace(/Generator.*/, 'Generator').replace(' - Free', '')}
                  </h3>
                  <p className="text-sm text-gray-600">{tool.intro}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-12 bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Use FontPaste?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">✓ 100% Free Forever</h3>
                <p className="text-sm">No registration, no payment, no limits. Generate unlimited fancy text anytime.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">✓ Works Everywhere</h3>
                <p className="text-sm">Instagram, Discord, TikTok, Twitter, Facebook, WhatsApp - all platforms supported.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">✓ Instant Copy & Paste</h3>
                <p className="text-sm">One-click copy button for each style. No complicated steps or downloads.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">✓ Mobile Friendly</h3>
                <p className="text-sm">Works perfectly on iPhone, Android, and all mobile devices.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">✓ Multiple Styles</h3>
                <p className="text-sm">Cursive, bold, italic, gothic, bubble, small text, and many more styles.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">✓ No Installation</h3>
                <p className="text-sm">Browser-based tool. No apps to download or software to install.</p>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {homepageFAQ.map((item, i) => (
                <div key={i}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.question}</h3>
                  <p className="text-gray-700">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
