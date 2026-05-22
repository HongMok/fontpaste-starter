import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/data/tools';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Privacy Policy - ${siteConfig.siteName}`,
  description: `Privacy policy for ${siteConfig.siteName}. Learn how we handle your data and protect your privacy.`,
  alternates: { canonical: `${siteConfig.siteUrl}/privacy` },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p>Last updated: May 2026</p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Information We Collect</h2>
            <p>
              {siteConfig.siteName} is a client-side tool. All text conversion happens in your browser. We do not collect, store, or transmit any text you enter into our generators.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Analytics</h2>
            <p>
              We may use third-party analytics services to understand how visitors use our site. These services may collect anonymous usage data such as pages visited, time spent on site, and browser type.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Advertising</h2>
            <p>
              We may display advertisements through third-party ad networks. These networks may use cookies to serve relevant ads based on your browsing activity.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Cookies</h2>
            <p>
              Our site may use cookies for analytics and advertising purposes. You can control cookie settings through your browser preferences.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact</h2>
            <p>
              If you have questions about this privacy policy, please contact us at contact@fontpaste.com.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
