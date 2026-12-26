import { contact, delivery } from '../config/business';
import type { CoffeeEntry } from './catalog';
import { instagramUrl } from './contact';

export const site = new URL(import.meta.env.SITE);

const CONTEXT = 'https://schema.org';

/** JSON dentro de un <script>: «<» se escapa para que ningún texto pueda cerrarlo. */
export const toJsonLd = (schema: object): string =>
  JSON.stringify(schema).replaceAll('<', '\\u003c');

const business = () => ({
  '@type': 'Store',
  '@id': new URL('/#negocio', site).href,
  name: 'Socios Café',
  url: site.href,
  image: new URL('/og.png', site).href,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Neiva',
    addressRegion: 'Huila',
    addressCountry: 'CO',
  },
  areaServed: delivery.city,
  ...(contact.whatsapp && { telephone: `+${contact.whatsapp}` }),
  ...(contact.email && { email: contact.email }),
  ...(contact.instagram && { sameAs: [instagramUrl(contact.instagram)] }),
});

export const businessSchema = () => ({ '@context': CONTEXT, ...business() });

export function coffeeSchema(coffee: CoffeeEntry) {
  const { name, description, prices, soldOut } = coffee.data;
  const url = new URL(`/tienda/${coffee.id}/`, site).href;
  const availability = `${CONTEXT}/${soldOut ? 'OutOfStock' : 'InStock'}`;
  return {
    '@context': CONTEXT,
    '@type': 'ProductGroup',
    productGroupID: coffee.id,
    name,
    description,
    url,
    brand: { '@type': 'Brand', name: 'Socios Café' },
    variesBy: [`${CONTEXT}/size`],
    hasVariant: Object.entries(prices).map(([grams, price]) => ({
      '@type': 'Product',
      sku: `${coffee.id}-${grams}`,
      name: `${name}, ${grams} g`,
      description,
      size: `${grams} g`,
      image: new URL('/og.png', site).href,
      offers: { '@type': 'Offer', url, price, priceCurrency: 'COP', availability },
    })),
  };
}

export const breadcrumbSchema = (steps: { name: string; path: string }[]) => ({
  '@context': CONTEXT,
  '@type': 'BreadcrumbList',
  itemListElement: steps.map(({ name, path }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: new URL(path, site).href,
  })),
});

export const faqSchema = (questions: { question: string; answer: string }[]) => ({
  '@context': CONTEXT,
  '@type': 'FAQPage',
  mainEntity: questions.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});
