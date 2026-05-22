interface SEOHeadProps {
  schemaData?: object;
}

export default function SEOHead({ schemaData }: SEOHeadProps) {
  if (!schemaData) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
