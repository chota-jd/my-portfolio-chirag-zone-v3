import {
  DEFAULT_OG_IMAGE,
  SITE_ALTERNATE_NAME,
  SITE_CITY,
  SITE_COMPANY,
  SITE_COUNTRY,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_GITHUB,
  SITE_JOB_TITLE,
  SITE_KNOWS_ABOUT,
  SITE_LINKEDIN,
  SITE_NAME,
  SITE_REGION,
  SITE_SOCIAL_PROFILES,
  SITE_TITLE,
  SITE_URL,
  absoluteUrl,
} from './site';

type JsonLd = Record<string, unknown>;

function withContext(data: JsonLd): JsonLd {
  return { '@context': 'https://schema.org', ...data };
}

export function buildWebsiteJsonLd(): JsonLd {
  return withContext({
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_TITLE,
    alternateName: [SITE_NAME, SITE_ALTERNATE_NAME],
    description: SITE_DESCRIPTION,
    inLanguage: 'en-US',
    publisher: { '@id': `${SITE_URL}/#person` },
  });
}

export function buildPersonJsonLd(): JsonLd {
  return withContext({
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    jobTitle: SITE_JOB_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: absoluteUrl('/profile-photo.png'),
    email: `mailto:${SITE_EMAIL}`,
    sameAs: [...SITE_SOCIAL_PROFILES],
    knowsAbout: [...SITE_KNOWS_ABOUT],
    worksFor: {
      '@type': 'Organization',
      name: SITE_COMPANY,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CITY,
      addressRegion: SITE_REGION,
      addressCountry: SITE_COUNTRY,
    },
    homeLocation: {
      '@type': 'Place',
      name: `${SITE_CITY}, ${SITE_REGION}, ${SITE_COUNTRY}`,
    },
  });
}

export function buildProfilePageJsonLd(): JsonLd {
  return withContext({
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profile`,
    url: SITE_URL,
    name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#person` },
  });
}

export function buildHomeJsonLd(): JsonLd[] {
  return [buildWebsiteJsonLd(), buildPersonJsonLd(), buildProfilePageJsonLd()];
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): JsonLd {
  return withContext({
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  });
}

export function buildServicesPageJsonLd(input: {
  services: { title: string; desc: string; includes: string[] }[];
  faqs: { q: string; a: string }[];
}): JsonLd[] {
  const url = absoluteUrl('/services');

  const serviceCatalog: JsonLd = withContext({
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `Web Development & Digital Product Services by ${SITE_NAME}`,
    description:
      'Business websites, web apps, product development, AI features, interface design, speed fixes, and 24/7 support.',
    url,
    provider: { '@id': `${SITE_URL}/#person` },
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Development Services',
      itemListElement: input.services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.desc,
          additionalProperty: service.includes.map((inc) => ({
            '@type': 'PropertyValue',
            name: 'Includes',
            value: inc,
          })),
        },
      })),
    },
  });

  const faqPage: JsonLd = withContext({
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: input.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  });

  return [
    buildPersonJsonLd(),
    serviceCatalog,
    faqPage,
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ]),
  ];
}

export function buildCollectionPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
  items: { name: string; description: string; path: string; image?: string }[];
}): JsonLd[] {
  const url = absoluteUrl(input.path);

  const collection: JsonLd = withContext({
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    name: input.name,
    description: input.description,
    url,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    author: { '@id': `${SITE_URL}/#person` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: input.items.length,
      itemListElement: input.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        description: item.description,
        url: absoluteUrl(item.path),
        ...(item.image ? { image: absoluteUrl(item.image) } : {}),
      })),
    },
  });

  return [
    collection,
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: input.name, path: input.path },
    ]),
  ];
}

export function buildBlogPostJsonLd(input: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  author?: string;
  imageUrl?: string | null;
  keywords?: string[];
  categories?: string[];
}): JsonLd {
  const url = absoluteUrl(`/blog/${input.slug}`);

  return withContext({
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: input.title,
    description: input.description,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    inLanguage: 'en-US',
    datePublished: input.publishedAt,
    dateModified: input.publishedAt,
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: input.author || SITE_NAME,
      url: SITE_URL,
      sameAs: [...SITE_SOCIAL_PROFILES],
    },
    publisher: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    image: input.imageUrl ? [input.imageUrl] : [absoluteUrl(DEFAULT_OG_IMAGE)],
    ...(input.keywords?.length ? { keywords: input.keywords.join(', ') } : {}),
    ...(input.categories?.length ? { articleSection: input.categories } : {}),
    isPartOf: {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: `${SITE_NAME} Blog`,
      url: absoluteUrl('/blog'),
    },
  });
}

export function buildProjectJsonLd(input: {
  title: string;
  description: string;
  slug: string;
  image: string;
  liveUrl?: string;
  category?: string;
  technologies?: string[];
  year?: string;
}): JsonLd {
  const url = absoluteUrl(`/projects/${input.slug}`);

  return withContext({
    '@type': 'CreativeWork',
    '@id': `${url}#project`,
    name: input.title,
    description: input.description,
    url,
    image: absoluteUrl(input.image),
    inLanguage: 'en-US',
    creator: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      sameAs: [SITE_GITHUB, SITE_LINKEDIN],
    },
    ...(input.category ? { genre: input.category } : {}),
    ...(input.technologies?.length ? { keywords: input.technologies.join(', ') } : {}),
    ...(input.year ? { dateCreated: input.year } : {}),
    ...(input.liveUrl && input.liveUrl !== '#' ? { sameAs: input.liveUrl } : {}),
  });
}

export function buildProductJsonLd(input: {
  title: string;
  description: string;
  slug: string;
  image: string;
  productLink?: string;
  category?: string;
  technologies?: string[];
  features?: string[];
}): JsonLd {
  const url = absoluteUrl(`/products/${input.slug}`);

  return withContext({
    '@type': 'SoftwareApplication',
    '@id': `${url}#product`,
    name: input.title,
    description: input.description,
    url,
    image: absoluteUrl(input.image),
    applicationCategory: 'BusinessApplication',
    ...(input.category ? { applicationSubCategory: input.category } : {}),
    operatingSystem: 'Web',
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(input.technologies?.length ? { keywords: input.technologies.join(', ') } : {}),
    ...(input.features?.length ? { featureList: input.features } : {}),
    ...(input.productLink ? { sameAs: input.productLink } : {}),
  });
}

export function buildBlogListingJsonLd(): JsonLd[] {
  return [
    withContext({
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: `${SITE_NAME} Blog`,
      description:
        'Articles on building products, performance engineering, and shipping ideas with clarity.',
      url: absoluteUrl('/blog'),
      publisher: { '@id': `${SITE_URL}/#person` },
      inLanguage: 'en-US',
    }),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]),
  ];
}
