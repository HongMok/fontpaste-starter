import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/data/tools';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `About ${siteConfig.siteName} - Free Fancy Text Generator`,
  description: `Learn about ${siteConfig.siteName}, a free online tool for generating fancy text, aesthetic fonts, and Unicode characters for social media.`,
  alternates: { canonical: `${siteConfig.siteUrl}/about` },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">About {siteConfig.siteName}</h1>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p>
              {siteConfig.siteName} is a free online tool that transforms your regular text into fancy Unicode fonts and aesthetic styles. Whether you need cursive text for your Instagram bio, bold text for Discord, or gothic fonts for gaming, we have you covered.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How It Works</h2>
            <p>
              Our text generator uses Unicode characters to create text that looks like different fonts. Unlike regular fonts that require special formatting, Unicode characters are actual text characters that work everywhere — on any platform, any device, and any app that supports text.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Why Choose {siteConfig.siteName}?</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Completely free with no registration required</li>
              <li>Works on all platforms: Instagram, Discord, TikTok, Twitter, Facebook</li>
              <li>Instant one-click copy and paste</li>
              <li>Multiple font styles: cursive, bold, italic, gothic, bubble, small text</li>
              <li>Mobile-friendly design that works on any device</li>
              <li>No downloads or installations needed</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Us</h2>
            <p>
              Have questions, suggestions, or feedback? We would love to hear from you. Reach out to us at contact@fontpaste.com.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
