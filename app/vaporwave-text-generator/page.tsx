import PageTemplate from '@/components/PageTemplate';
import { getStyleBySlug, getAllStyles } from '@/lib/textConverters';
import { getToolBySlug as getToolData, getRelatedTools as getRelatedToolsData, siteConfig } from '@/lib/data/tools';
import type { Metadata } from 'next';

const toolData = getToolData('vaporwave-text-generator')!;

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

export default function VaporwaveTextGenerator() {
  const vaporwaveStyle = getStyleBySlug('vaporwave');
  const allStyles = getAllStyles();

  const serializableStyles = vaporwaveStyle
    ? [
        { name: vaporwaveStyle.name, slug: vaporwaveStyle.slug, description: vaporwaveStyle.description },
        ...allStyles.filter(s => s.slug !== 'vaporwave').map(({ name, slug, description }) => ({ name, slug, description }))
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
