import PageTemplate from '@/components/PageTemplate';
import { getStyleBySlug, getAllStyles } from '@/lib/textConverters';
import { getToolBySlug as getToolData, getRelatedTools as getRelatedToolsData, siteConfig } from '@/lib/data/tools';
import type { Metadata } from 'next';

const toolData = getToolData('bold-text-generator')!;

export const metadata: Metadata = {
  title: `${toolData.title} | ${siteConfig.siteName}`,
  description: toolData.description,
  alternates: { canonical: `${siteConfig.siteUrl}/${toolData.slug}` },
  openGraph: {
    title: `${toolData.title} | ${siteConfig.siteName}`,
    description: toolData.description,
    url: `${siteConfig.siteUrl}/${toolData.slug}`,
    siteName: siteConfig.siteName,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${toolData.title} | ${siteConfig.siteName}`,
    description: toolData.description,
  },
};

export default function BoldTextGenerator() {
  const boldStyle = getStyleBySlug('bold');
  const allStyles = getAllStyles();

  const serializableStyles = boldStyle
    ? [
        { name: boldStyle.name, slug: boldStyle.slug, description: boldStyle.description },
        ...allStyles.filter(s => s.slug !== 'bold').map(({ name, slug, description }) => ({ name, slug, description }))
      ]
    : allStyles.map(({ name, slug, description }) => ({ name, slug, description }));

  const relatedTools = getRelatedToolsData(toolData.relatedSlugs);

  return (
    <PageTemplate
      tool={toolData}
      styles={serializableStyles}
      relatedTools={relatedTools}
    />
  );
}
