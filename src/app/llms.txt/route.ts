import { products } from '@/data/products';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import {
  absoluteUrl,
  SITE_ALTERNATE_NAME,
  SITE_COMPANY,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_GITHUB,
  SITE_JOB_TITLE,
  SITE_LINKEDIN,
  SITE_LOCATION,
  SITE_NAME,
  SITE_URL,
} from '@/lib/seo/site';
import { getPosts } from '@/sanity/queries';

export const revalidate = 3600;

export async function GET() {
  let posts: Awaited<ReturnType<typeof getPosts>> = [];
  try {
    posts = await getPosts();
  } catch {
    posts = [];
  }

  const lines: string[] = [
    `# ${SITE_NAME} (${SITE_ALTERNATE_NAME})`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `- Role: ${SITE_JOB_TITLE} at ${SITE_COMPANY}`,
    `- Location: ${SITE_LOCATION} (works with clients worldwide)`,
    `- Website: ${SITE_URL}`,
    `- Email: ${SITE_EMAIL}`,
    `- GitHub: ${SITE_GITHUB}`,
    `- LinkedIn: ${SITE_LINKEDIN}`,
    `- Full Context: ${absoluteUrl('/llms-full.txt')}`,
    `- Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
    '## Main Pages',
    '',
    `- [Home](${SITE_URL}): Portfolio overview, experience, selected projects, products, and contact form.`,
    `- [Services](${absoluteUrl('/services')}): Business websites, web apps, product development, AI features, interface design, speed fixes, custom work, and 24/7 night support.`,
    `- [Projects](${absoluteUrl('/projects')}): Case studies including national-scale AI initiatives, EdTech, travel, and healthcare platforms.`,
    `- [Products](${absoluteUrl('/products')}): Enterprise and consumer product contributions including MySportsX, DocXpert, UnCloud, Memry, and Browser Notes.`,
    `- [Blog](${absoluteUrl('/blog')}): Articles on building products, performance engineering, and shipping software with clarity.`,
    '',
    '## Services',
    '',
    ...services.map((s) => `- **${s.title}**: ${s.desc}`),
    '',
    '## Featured Projects',
    '',
    ...projects.map(
      (p) =>
        `- [${p.title}](${absoluteUrl(`/projects/${p.slug}`)}) (${p.category}${p.stats ? ` · ${p.stats}` : ''}): ${p.description}`
    ),
    '',
    '## Products',
    '',
    ...products.map(
      (p) =>
        `- [${p.title}](${absoluteUrl(`/products/${p.slug}`)}) (${p.category}): ${p.description}`
    ),
  ];

  if (posts.length > 0) {
    lines.push('', '## Blog Posts', '');
    for (const post of posts) {
      if (!post.slug?.current) continue;
      const summary = post.seo?.metaDescription || post.excerpt || '';
      lines.push(
        `- [${post.title}](${absoluteUrl(`/blog/${post.slug.current}`)})${summary ? `: ${summary}` : ''}`
      );
    }
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
