import Link from 'next/link';
import { getAllTools, siteConfig } from '@/lib/data/tools';

export default function Header() {
  const allTools = getAllTools();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-blue-600">{siteConfig.siteName}</span>
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
              Home
            </Link>
            {allTools.slice(0, 5).map(tool => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                {tool.title.split(' ').slice(0, 1)[0]}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
