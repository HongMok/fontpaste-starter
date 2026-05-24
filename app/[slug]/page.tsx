import { notFound } from 'next/navigation';
import PageTemplate from '@/components/PageTemplate';
import { getStyleBySlug, getAllStyles } from '@/lib/textConverters';
import {
  getToolBySlug as getToolData,
  getRelatedTools as getRelatedToolsData,
  getAllTools,
  siteConfig,
} from '@/lib/data/tools';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return getAllTools().map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const toolData = getToolData(slug);
  if (!toolData) return {};

  const url = `${siteConfig.siteUrl}/${toolData.slug}`;
  return {
    title: `${toolData.title} | ${siteConfig.siteName}`,
    description: toolData.description,
    keywords: toolData.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${toolData.title} | ${siteConfig.siteName}`,
      description: toolData.description,
      url,
      siteName: siteConfig.siteName,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${toolData.title} | ${siteConfig.siteName}`,
      description: toolData.description,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const toolData = getToolData(slug);
  if (!toolData) notFound();

  const allStyles = getAllStyles();
  const featured = toolData.transformKey ? getStyleBySlug(toolData.transformKey) : undefined;

  const serializableStyles = featured
    ? [
        { name: featured.name, slug: featured.slug, description: featured.description },
        ...allStyles
          .filter((s) => s.slug !== featured.slug)
          .map(({ name, slug, description }) => ({ name, slug, description })),
      ]
    : allStyles.map(({ name, slug, description }) => ({ name, slug, description }));

  const relatedTools = getRelatedToolsData(toolData.relatedSlugs);

  return <PageTemplate tool={toolData} styles={serializableStyles} relatedTools={relatedTools} />;
}
