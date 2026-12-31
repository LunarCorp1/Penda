import { site, siteUrl } from './site';

export interface Crumb {
  name: string;
  href: string;
}

export const homeUrl = `${siteUrl}/`;

export function absoluteUrl(href: string): string {
  return new URL(href, `${siteUrl}/`).href;
}

/** Schema.org PostalAddress using only the confirmed locality. */
const postalAddress = {
  '@type': 'PostalAddress',
  addressLocality: 'Dyeratu',
  addressRegion: 'Chikwawa',
  addressCountry: 'MW',
};

const contactPoints = [
  ...site.contact.managingDirector.map((phone) => ({
    '@type': 'ContactPoint',
    contactType: 'Managing Director',
    telephone: phone,
    email: site.email,
  })),
  ...site.contact.bursar.map((phone) => ({
    '@type': 'ContactPoint',
    contactType: 'Bursar',
    telephone: phone,
    email: site.email,
  })),
];

/** School identity node. Uses only details the school has confirmed. */
export function schoolNode() {
  return {
    '@type': 'School',
    '@id': `${homeUrl}#school`,
    name: site.name,
    alternateName: 'Penda',
    description: site.description,
    url: homeUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/images/logo.png`,
      width: 389,
      height: 157,
    },
    image: `${siteUrl}/images/hero.jpg`,
    email: site.email,
    telephone: site.contact.managingDirector[0],
    address: postalAddress,
    areaServed: [
      { '@type': 'Place', name: 'Dyeratu' },
      { '@type': 'Place', name: 'Chikwawa District, Malawi' },
      { '@type': 'Place', name: 'Southern Region, Malawi' },
    ],
    contactPoint: contactPoints,
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${homeUrl}#website`,
    name: site.name,
    url: homeUrl,
    inLanguage: 'en',
    publisher: { '@id': `${homeUrl}#school` },
  };
}

interface PageInput {
  url: string;
  title: string;
  description: string;
  breadcrumbs?: Crumb[];
}

/** WebPage, BreadcrumbList and (optional) Article nodes for one page. */
export function pageNodes(input: PageInput) {
  const { url, title, description, breadcrumbs } = input;
  const pageId = `${url}#webpage`;

  const nodes: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': pageId,
      url,
      name: title,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': `${homeUrl}#website` },
      about: { '@id': `${homeUrl}#school` },
      publisher: { '@id': `${homeUrl}#school` },
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    const crumbId = `${url}#breadcrumb`;
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': crumbId,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.href),
      })),
    });
    (nodes[0] as Record<string, unknown>).breadcrumb = { '@id': crumbId };
  }

  return nodes;
}

interface ArticleInput {
  url: string;
  title: string;
  description: string;
  datePublished: string | null;
  image?: string;
}

/** Article node. Only use for genuine, confirmed school updates. */
export function articleNode(input: ArticleInput) {
  const { url, title, description, datePublished, image } = input;
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: title,
    description,
    inLanguage: 'en',
    mainEntityOfPage: { '@id': `${url}#webpage` },
    author: { '@id': `${homeUrl}#school` },
    publisher: { '@id': `${homeUrl}#school` },
    ...(datePublished ? { datePublished } : {}),
    ...(image ? { image: absoluteUrl(image) } : {}),
  };
}

interface FaqItem {
  question: string;
  answer: string;
}

export function faqNode(url: string, items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildPageGraph(input: PageInput & { extraNodes?: Record<string, unknown>[] }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      schoolNode(),
      websiteNode(),
      ...pageNodes(input),
      ...(input.extraNodes ?? []),
    ],
  };
}
