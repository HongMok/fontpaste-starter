import Link from 'next/link';
import { getAllTools, siteConfig } from '@/lib/data/tools';

export default function Footer() {
  const allTools = getAllTools();

  // Group tools by category for better organization
  const fontStyleTools = allTools.filter(t => t.category === 'font-style');

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              <Link href="/" className="hover:text-blue-600">{siteConfig.siteName}</Link>
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              {siteConfig.siteDescription}
            </p>
            <p className="text-gray-500 text-xs">
              Transform your text into beautiful Unicode fonts for Instagram, Discord, TikTok, and all social media platforms.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Font Style Generators</h4>
            <ul className="space-y-2 text-sm">
              {fontStyleTools.slice(0, 6).map(tool => (
                <li key={tool.slug}>
                  <Link
                    href={`/${tool.slug}`}
                    className="text-gray-600 hover:text-blue-600"
                  >
                    {tool.title.replace(' - Free', '').replace(/Generator.*/, 'Generator')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Popular Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/cursive-text-generator" className="text-gray-600 hover:text-blue-600">Cursive Text Generator</Link></li>
              <li><Link href="/bold-text-generator" className="text-gray-600 hover:text-blue-600">Bold Text Generator</Link></li>
              <li><Link href="/gothic-text-generator" className="text-gray-600 hover:text-blue-600">Gothic Text Generator</Link></li>
              <li><Link href="/bubble-text-generator" className="text-gray-600 hover:text-blue-600">Bubble Text Generator</Link></li>
              <li><Link href="/small-text-generator" className="text-gray-600 hover:text-blue-600">Small Text Generator</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-600 hover:text-blue-600">Home</Link></li>
              <li><Link href="/about" className="text-gray-600 hover:text-blue-600">About</Link></li>
              <li><Link href="/privacy" className="text-gray-600 hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-600 hover:text-blue-600">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              <strong>All Text Generators:</strong>{' '}
              {allTools.map((tool, index) => (
                <span key={tool.slug}>
                  <Link href={`/${tool.slug}`} className="text-blue-600 hover:underline">
                    {tool.title.replace(/Generator.*/, 'Generator').replace(' - Free', '')}
                  </Link>
                  {index < allTools.length - 1 ? ' • ' : ''}
                </span>
              ))}
            </p>
            <p className="mt-4">&copy; {new Date().getFullYear()} {siteConfig.siteName}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
