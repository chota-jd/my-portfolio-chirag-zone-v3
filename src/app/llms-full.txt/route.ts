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
  SITE_KNOWS_ABOUT,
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
    `# ${SITE_NAME} (${SITE_ALTERNATE_NAME}) — Full Context`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## Profile',
    '',
    `- Name: ${SITE_NAME} (also known as ${SITE_ALTERNATE_NAME})`,
    `- Role: ${SITE_JOB_TITLE}`,
    `- Company: ${SITE_COMPANY} (2024 - Present)`,
    `- Location: ${SITE_LOCATION}`,
    `- Availability: Works with clients in India and worldwide; offers 24/7 support including nights`,
    `- Website: ${SITE_URL}`,
    `- Email: ${SITE_EMAIL}`,
    `- GitHub: ${SITE_GITHUB}`,
    `- LinkedIn: ${SITE_LINKEDIN}`,
    `- Core Expertise: ${SITE_KNOWS_ABOUT.join(', ')}`,
    '',
    '## Experience',
    '',
    `### ${SITE_COMPANY} — Software Engineer (2024 - Present, ${SITE_LOCATION})`,
    'Built 30+ responsive web applications from concept to launch, designed scalable solutions, mentored junior developers, and contributed to end-to-end product development.',
    '',
    '## Services',
    '',
  ];

  for (const service of services) {
    lines.push(`### ${service.title}`);
    lines.push(service.desc);
    lines.push('');
    lines.push('Includes:');
    for (const item of service.includes) {
      lines.push(`- ${item}`);
    }
    lines.push('');
  }

  lines.push('## Projects & Case Studies', '');

  for (const project of projects) {
    lines.push(`### ${project.title}`);
    lines.push(`- URL: ${absoluteUrl(`/projects/${project.slug}`)}`);
    if (project.liveUrl && project.liveUrl !== '#') {
      lines.push(`- Live Site: ${project.liveUrl}`);
    }
    lines.push(`- Category: ${project.category}`);
    if (project.year) lines.push(`- Year: ${project.year}`);
    if (project.role) lines.push(`- Role: ${project.role}`);
    if (project.stats) lines.push(`- Scale / Stats: ${project.stats}`);
    lines.push(`- Technologies: ${project.technologies.join(', ')}`);
    lines.push('');
    lines.push(project.fullDescription || project.description);
    if (project.challenge) lines.push('', `**Challenge:** ${project.challenge}`);
    if (project.solution) lines.push('', `**Solution:** ${project.solution}`);
    if (project.impact) lines.push('', `**Impact:** ${project.impact}`);
    lines.push('');
  }

  lines.push('## Products', '');

  for (const product of products) {
    lines.push(`### ${product.title}`);
    lines.push(`- URL: ${absoluteUrl(`/products/${product.slug}`)}`);
    if (product.productLink && product.productLink !== '#') {
      lines.push(`- Live Product: ${product.productLink}`);
    }
    lines.push(`- Category: ${product.category}`);
    lines.push(`- Role: ${product.role}`);
    lines.push(`- Technologies: ${product.technologies.join(', ')}`);
    lines.push('');
    lines.push(product.fullDescription || product.description);
    if (product.narrative?.impact) {
      lines.push('', `**Impact:** ${product.narrative.impact}`);
    }
    lines.push('');
  }

  if (posts.length > 0) {
    lines.push('## Blog Posts', '');
    for (const post of posts) {
      if (!post.slug?.current) continue;
      lines.push(`### ${post.title}`);
      lines.push(`- URL: ${absoluteUrl(`/blog/${post.slug.current}`)}`);
      if (post.publishedAt) lines.push(`- Published: ${post.publishedAt}`);
      if (post.excerpt || post.seo?.metaDescription) {
        lines.push(`- Summary: ${post.seo?.metaDescription || post.excerpt}`);
      }
      if (post.seo?.keywords?.length) {
        lines.push(`- Keywords: ${post.seo.keywords.join(', ')}`);
      }
      lines.push('');
    }
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
