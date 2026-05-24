import Link from 'next/link';
import { getAllTools, siteConfig } from '@/lib/data/tools';

export default function Header() {
  const allTools = getAllTools();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0 relative z-10 bg-white">
            <span className="text-xl sm:text-2xl font-bold text-blue-600">{siteConfig.siteName}</span>
          </Link>
          <nav
            aria-label="Primary"
            className="flex items-center gap-4 sm:gap-6 overflow-x-auto whitespace-nowrap min-w-0 scrollbar-none"
          >
            <Link
              href="/"
              className="text-sm sm:text-base text-gray-600 hover:text-blue-600 transition-colors py-2"
            >
              Home
            </Link>
            {allTools.slice(0, 5).map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="text-sm sm:text-base text-gray-600 hover:text-blue-600 transition-colors py-2"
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
