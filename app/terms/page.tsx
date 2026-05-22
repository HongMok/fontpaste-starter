import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/lib/data/tools';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Terms of Service - ${siteConfig.siteName}`,
  description: `Terms of service for ${siteConfig.siteName}. Read our terms and conditions for using our free text generator tools.`,
  alternates: { canonical: `${siteConfig.siteUrl}/terms` },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p>Last updated: May 2026</p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Acceptance of Terms</h2>
            <p>
              By accessing and using {siteConfig.siteName}, you agree to be bound by these terms of service. If you do not agree to these terms, please do not use our service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Use of Service</h2>
            <p>
              {siteConfig.siteName} provides free text conversion tools. You may use our service for personal and commercial purposes. You agree not to use our service for any unlawful purpose or in any way that could damage or impair the service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Intellectual Property</h2>
            <p>
              The generated text uses Unicode characters that are part of the Unicode Standard and are freely available for use. The website design, code, and content are the property of {siteConfig.siteName}.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Disclaimer</h2>
            <p>
              Our service is provided &quot;as is&quot; without warranties of any kind. We do not guarantee that the service will be uninterrupted or error-free. Unicode character support may vary across platforms and devices.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
            <p>
              {siteConfig.siteName} shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
