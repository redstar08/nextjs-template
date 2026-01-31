interface JsonLdProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, any>;
}

/**
 * JSON-LD structured data component
 * Renders a script tag with JSON-LD data for SEO
 */
export function JsonLd({ data }: JsonLdProps) {
  // Sanitize to prevent XSS
  const sanitizedData = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizedData }} />;
}

/**
 * Create WebSite schema for JSON-LD
 */
export function createWebsiteSchema(params: { name: string; url: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: params.name,
    url: params.url,
    description: params.description,
  };
}

/**
 * Create Organization schema for JSON-LD
 */
export function createOrganizationSchema(params: { name: string; url: string; logo?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: params.name,
    url: params.url,
    ...(params.logo && { logo: params.logo }),
  };
}
