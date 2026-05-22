import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TextConverter from '@/components/TextConverter';
import SEOHead from '@/components/SEOHead';
import Link from 'next/link';
import { generateToolPageSchema } from '@/lib/seo';

interface TextStyle {
  name: string;
  slug: string;
  description: string;
}

interface Tool {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  keywords?: string;
  howToUse: {
    title: string;
    steps: string[];
  };
  useCases?: string[];
  faq: {
    question: string;
    answer: string;
  }[];
}

interface PageTemplateProps {
  tool: Tool;
  styles: TextStyle[];
  relatedTools?: {
    slug: string;
    title: string;
    description: string;
  }[];
}

export default function PageTemplate({
  tool,
  styles,
  relatedTools = []
}: PageTemplateProps) {
  const schemaData = generateToolPageSchema(tool);

  return (
    <>
      <SEOHead schemaData={schemaData} />
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {tool.h1}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {tool.intro}
            </p>
          </div>

          <TextConverter styles={styles} />

          <div className="mt-16 bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{tool.howToUse.title}</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700">
              {tool.howToUse.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          {tool.useCases && tool.useCases.length > 0 && (
            <div className="mt-12 bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Where to Use {tool.title}</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                {tool.useCases.map((useCase, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-blue-500 mr-2">✓</span>
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedTools && relatedTools.length > 0 && (
            <div className="mt-12 bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Related Text Generators</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedTools.map((relatedTool) => (
                  <Link
                    key={relatedTool.slug}
                    href={`/${relatedTool.slug}`}
                    className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">{relatedTool.title}</h3>
                    <p className="text-sm text-gray-600">{relatedTool.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {tool.faq.map((item, i) => (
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
