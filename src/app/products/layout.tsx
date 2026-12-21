import JsonLd from '@/components/seo/JsonLd';
import { products } from '@/data/products';
import { buildCollectionPageJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';

const description =
  'Enterprise-grade product contributions — document AI, privacy-first browser tools, sports booking, and knowledge management apps.';

export const metadata = buildPageMetadata({
  title: 'Products',
  description,
  path: '/products',
  keywords: ['Products', 'SaaS', 'Enterprise', 'Contributions', 'Web Applications'],
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: 'Products',
          description,
          path: '/products',
          items: products.map((product) => ({
            name: product.title,
            description: product.description,
            path: `/products/${product.slug}`,
            image: product.image,
          })),
        })}
      />
      {children}
    </>
  );
}
