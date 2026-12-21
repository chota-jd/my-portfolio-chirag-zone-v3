export const SITE_EMAIL = 'chirag.wok@gmail.com';

export const SITE_GITHUB = 'https://github.com/chota-jd';
export const SITE_LINKEDIN = 'https://www.linkedin.com/in/chirag-prajapati-a5ab7a268/';

export const SITE_SOCIAL_PROFILES = [SITE_GITHUB, SITE_LINKEDIN] as const;

/** Search engine verification tokens (not the full meta tags). */
export const GOOGLE_SITE_VERIFICATION =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;
export const BING_SITE_VERIFICATION =
  process.env.BING_SITE_VERIFICATION?.trim() || undefined;

function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, '');

  if (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL?.trim()) {
    return `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, '')}`;
  }

  return 'https://chotajd.in';
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = 'Chirag Prajapati';
export const SITE_ALTERNATE_NAME = 'Chota JD';
export const SITE_TAGLINE = 'Digital architect';
export const SITE_JOB_TITLE = 'Full Stack Developer & Software Engineer';
export const SITE_COMPANY = 'Version Labs LLP.';
export const SITE_CITY = 'Ahmedabad';
export const SITE_REGION = 'Gujarat';
export const SITE_COUNTRY = 'India';
export const SITE_LOCATION = `${SITE_CITY}, ${SITE_REGION}, ${SITE_COUNTRY}`;
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;

export const SITE_DESCRIPTION =
  'Full stack developer in Ahmedabad, India crafting high-performance web systems, AI-powered products, and scalable cloud solutions with Next.js, React, and TypeScript.';

export const SITE_KNOWS_ABOUT = [
  'Full Stack Web Development',
  'Next.js',
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Tailwind CSS',
  'AI Features & LLM Integration',
  'Enterprise LMS Platforms',
  'SaaS Product Development',
  'System Architecture',
  'UI/UX Interface Design',
  'Performance Engineering',
  'Technical SEO',
  'Cloud Deployment',
] as const;

export const SITE_KEYWORDS = [
  'Chirag Prajapati',
  'Chota JD',
  'chotajd',
  'Digital architect',
  'Full Stack Developer',
  'Full Stack Developer Ahmedabad',
  'Full Stack Developer India',
  'Software Engineer Ahmedabad',
  'Next.js Developer',
  'React Developer',
  'TypeScript Developer',
  'AI Web App Development',
  'Business Website Development',
  'Web App Development Services',
  'Product Development',
  'Portfolio',
  'Web Development',
];

/** Default social preview image (1200×630 recommended; current asset is 1024×534). */
export const DEFAULT_OG_IMAGE = '/og-image.jpg';
export const DEFAULT_OG_IMAGE_WIDTH = 1024;
export const DEFAULT_OG_IMAGE_HEIGHT = 534;

export function absoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
