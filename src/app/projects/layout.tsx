import JsonLd from '@/components/seo/JsonLd';
import { projects } from '@/data/projects';
import { buildCollectionPageJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';

const description =
  'Case studies and shipped work — AI platforms, national-scale products, healthcare websites, and adventure travel experiences.';

export const metadata = buildPageMetadata({
  title: 'Projects',
  description,
  path: '/projects',
  keywords: ['Projects', 'Case Studies', 'Full Stack', 'Portfolio', 'Next.js Case Studies'],
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: 'Projects',
          description,
          path: '/projects',
          items: projects.map((project) => ({
            name: project.title,
            description: project.description,
            path: `/projects/${project.slug}`,
            image: project.image,
          })),
        })}
      />
      {children}
    </>
  );
}
