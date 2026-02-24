// src/lib/schema.ts — All JSON-LD schema builders. Import and use in every page.

export function orgSchema(b: { name: string; url: string; logo: string; description: string }) {
  return {
    '@type': 'Organization',
    '@id': `${b.url}/#organization`,
    name: b.name,
    url: b.url,
    logo: { '@type': 'ImageObject', url: `${b.url}${b.logo}` },
    description: b.description,
    sameAs: [],
  };
}

export function homePageSchema(b: { name: string; description: string; url: string; logo: string }, ogImage: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${b.url}/#website`,
        url: b.url,
        name: b.name,
        description: b.description,
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: `${b.url}/?s={search_term_string}` },
          'query-input': 'required name=search_term_string',
        },
      },
      orgSchema(b),
      {
        '@type': 'WebPage',
        '@id': `${b.url}/#webpage`,
        url: b.url,
        name: b.name,
        isPartOf: { '@id': `${b.url}/#website` },
        about: { '@id': `${b.url}/#organization` },
        description: b.description,
        inLanguage: 'en-US',
        primaryImageOfPage: { '@type': 'ImageObject', url: `${b.url}${ogImage}` },
      },
    ],
  };
}

export function servicesPageSchema(
  b: { name: string; url: string; logo: string; description: string },
  services: { name: string; url: string; description: string }[],
) {
  const pageUrl = `${b.url}/services/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgSchema(b),
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Services — ${b.name}`,
        isPartOf: { '@id': `${b.url}/#website` },
        description: `All services offered by ${b.name}.`,
        inLanguage: 'en-US',
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#list`,
        name: `${b.name} Services`,
        itemListElement: services.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s.name,
          description: s.description,
          url: s.url,
        })),
      },
    ],
  };
}

export function aboutPageSchema(b: { name: string; url: string; logo: string; description: string; foundingYear?: number }) {
  const pageUrl = `${b.url}/about/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...orgSchema(b), ...(b.foundingYear ? { foundingDate: String(b.foundingYear) } : {}) },
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `About — ${b.name}`,
        isPartOf: { '@id': `${b.url}/#website` },
        about: { '@id': `${b.url}/#organization` },
        description: `Learn about ${b.name} — ${b.description}`,
        inLanguage: 'en-US',
      },
    ],
  };
}

export function contactPageSchema(b: { name: string; url: string; logo: string; description: string }) {
  const pageUrl = `${b.url}/contact/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgSchema(b),
      {
        '@type': 'ContactPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Contact — ${b.name}`,
        isPartOf: { '@id': `${b.url}/#website` },
        description: `Get in touch with ${b.name}.`,
        inLanguage: 'en-US',
      },
    ],
  };
}

export function pricingPageSchema(
  b: { name: string; url: string; logo: string; description: string },
  tiers: { name: string; description: string; price?: string; currency?: string; billingPeriod?: string }[],
) {
  const pageUrl = `${b.url}/pricing/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgSchema(b),
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Pricing — ${b.name}`,
        isPartOf: { '@id': `${b.url}/#website` },
        description: `${b.name} pricing plans.`,
        inLanguage: 'en-US',
      },
      ...tiers.map((t) => ({
        '@type': 'Product',
        name: `${b.name} ${t.name}`,
        description: t.description,
        brand: { '@id': `${b.url}/#organization` },
        url: pageUrl,
        ...(t.price
          ? {
              offers: {
                '@type': 'Offer',
                price: t.price,
                priceCurrency: t.currency ?? 'USD',
                availability: 'https://schema.org/InStock',
                priceValidUntil: new Date(new Date().getFullYear() + 1, 11, 31).toISOString().split('T')[0],
              },
            }
          : {}),
      })),
    ],
  };
}

export function blogIndexSchema(b: { name: string; url: string; logo: string; description: string }) {
  const pageUrl = `${b.url}/blog/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgSchema(b),
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Blog — ${b.name}`,
        isPartOf: { '@id': `${b.url}/#website` },
        description: `Insights, articles and updates from ${b.name}.`,
        inLanguage: 'en-US',
      },
    ],
  };
}

export function blogPostSchema(
  b: { name: string; url: string; logo: string; description: string },
  post: { title: string; slug: string; description: string; publishDate: Date; updatedDate?: Date; author: string; image?: string },
) {
  const pageUrl = `${b.url}/blog/${post.slug}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgSchema(b),
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: post.title,
        isPartOf: { '@id': `${b.url}/#website` },
        description: post.description,
        inLanguage: 'en-US',
        ...(post.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: `${b.url}${post.image}` } } : {}),
      },
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        headline: post.title,
        description: post.description,
        url: pageUrl,
        datePublished: post.publishDate.toISOString(),
        ...(post.updatedDate ? { dateModified: post.updatedDate.toISOString() } : {}),
        author: { '@type': 'Person', name: post.author },
        publisher: { '@id': `${b.url}/#organization` },
        isPartOf: { '@id': `${pageUrl}#webpage` },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
        ...(post.image ? { image: { '@type': 'ImageObject', url: `${b.url}${post.image}` } } : {}),
      },
    ],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function breadcrumbSchema(siteUrl: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
