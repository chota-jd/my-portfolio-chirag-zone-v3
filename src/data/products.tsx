import { FileText, Lock, Bot, Bookmark, StickyNote, Trophy } from 'lucide-react';
import { ReactNode } from 'react';

export interface Product {
  id: number;
  slug: string;
  title: string;
  description: string;
  fullDescription?: string;
  image: string;
  productLink: string;
  thumbnailImage: string;
  technologies: string[];
  category: string;
  icon: ReactNode;
  color: string;
  role: string;
  stats?: string;
  pillars?: { title: string; desc: string }[];
  process?: { step: string; title: string; desc: string }[];
  platformInsights?: { label: string; value: string }[];
  narrative?: {
    overview: string;
    impact: string;
  };
}

export const products: Product[] = [
  {
    id: 8,
    slug: 'mysportsx',
    title: 'MySportsX',
    description:
      'Book all sports in one place. Discover and book box cricket turfs, football grounds, badminton and pickleball courts across Ahmedabad.',
    fullDescription:
      'MySportsX is a sports venue booking platform that helps players find, compare, and book turfs and courts in seconds. Players browse venues by sport, area, or price, pick a slot with transparent pricing, and manage every booking in one place — while venue owners list their courts to fill open slots.',
    image: 'https://mysportsx.in/og-image.png',
    productLink: 'https://mysportsx.in/',
    thumbnailImage: 'https://mysportsx.in/og-image.png',
    technologies: ['Next.js', 'React', 'TypeScript', 'Booking Engine'],
    category: 'Sports Booking',
    icon: <Trophy className="w-5 h-5" />,
    color: 'from-green-600 to-lime-500',
    role: 'Full Stack Developer',
    pillars: [
      { title: 'Multi-sport Discovery', desc: 'Box cricket, football, badminton, pickleball, tennis, and indoor basketball in one app.' },
      { title: 'Slot-based Booking', desc: 'Pick a date and time slot with pricing shown upfront before confirming.' },
      { title: 'My Bookings', desc: 'Every confirmed booking is saved and easy to review after login.' },
      { title: 'Venue Partner Program', desc: 'Court owners can list their venues and reach more players to fill open slots.' },
    ],
    process: [
      { step: '01', title: 'Find a Venue', desc: 'Browse turfs and courts by sport, area, or price across the city.' },
      { step: '02', title: 'Pick a Slot', desc: 'Choose a date and time with transparent per-hour pricing.' },
      { step: '03', title: 'Confirm & Pay', desc: 'Lock the booking instantly, with first-booking offers applied.' },
      { step: '04', title: 'Play', desc: 'Show up and play — bookings stay available under My Bookings.' },
    ],
    platformInsights: [
      { label: 'Product Position', value: 'All-in-one sports venue booking for players and groups' },
      { label: 'Coverage', value: '50+ venues across 6 sports, launching in Ahmedabad' },
      { label: 'Two-sided Marketplace', value: 'Players book slots; venue owners list courts and fill capacity' },
      { label: 'Outcome', value: 'Fewer calls and back-and-forth — find, book, and play in minutes' },
    ],
    narrative: {
      overview:
        'MySportsX replaces the usual phone calls and WhatsApp threads needed to book a turf with a single, searchable booking flow. Players can compare venues, prices, slots, and amenities side by side, then confirm in a few taps. The experience is built around regular groups — weekend football, Friday box cricket, evening badminton — who need reliable slots without the hassle.',
      impact:
        'For players, MySportsX makes it faster to get a game going; for venue owners, it turns idle hours into bookings through a shared marketplace. Starting with Ahmedabad, the platform brings local sports booking online with clear pricing and a consistent experience across sports.',
    },
  },
  {
    id: 1,
    slug: 'docxpert',
    title: 'DocXpert',
    description: 'Transform documents with precision using advanced OCR technology and multilingual translation.',
    fullDescription: 'DocXpert is a comprehensive document processing platform that leverages cutting-edge OCR and AI to handle complex document workflows. From handwritten text recognition to structural formatting, it ensures 99.8% accuracy in processing across 50+ languages.',
    image: '/products/docxpert.png',
    productLink: 'https://docxpert.in/',
    thumbnailImage: '/products/docxpert.png',
    technologies: ['OCR', 'AI', 'NLP', 'Next.js', 'Python'],
    category: 'Document Processing',
    icon: <FileText className="w-5 h-5" />,
    color: 'from-blue-600 to-cyan-500',
    role: 'Lead Developer',
    pillars: [
      { title: 'Handwritten Recognition', desc: 'Advanced AI models capable of deciphering diverse handwriting styles.' },
      { title: 'Multilingual Translation', desc: 'Seamlessly translate documents into 50+ languages while preserving layout.' },
      { title: 'Structure Formatting', desc: 'Automatically maintain document hierarchy and formatting during conversion.' },
      { title: 'PDF OCR', desc: 'High-speed OCR for searchable and editable PDF generation.' }
    ],
    process: [
      { step: '01', title: 'Ingest', desc: 'Upload scans, PDFs, or image-based files from mixed document sources.' },
      { step: '02', title: 'Extract', desc: 'Run OCR and language detection pipelines to convert content into structured text.' },
      { step: '03', title: 'Refine', desc: 'Apply formatting intelligence to preserve tables, headings, and readable layout.' },
      { step: '04', title: 'Deliver', desc: 'Export clean outputs for downstream review, translation, and workflow automation.' }
    ],
    platformInsights: [
      { label: 'Primary Capability', value: 'OCR-driven document understanding and multilingual conversion' },
      { label: 'Best For', value: 'Operations teams handling high-volume, unstructured document intake' },
      { label: 'Experience Pattern', value: 'Upload -> Extract -> Validate -> Export with minimal manual effort' },
      { label: 'Outcome', value: 'Faster document turnaround with improved consistency across formats' }
    ],
    narrative: {
      overview: 'DocXpert is positioned as a practical execution platform for document-heavy teams who need speed without sacrificing quality. Its workflow is built around real-world variability, including blurry scans, handwriting, mixed languages, and inconsistent formatting. Rather than treating OCR as a single feature, the product combines extraction, structure recovery, and language workflows into one guided system.',
      impact: 'The product reduces repetitive manual data handling and shortens processing cycles for operations, compliance, and support functions. By turning static files into structured and reusable content, DocXpert helps organizations move from reactive document handling to reliable, automatable document operations.'
    }
  },
  {
    id: 3,
    slug: 'uncloud',
    title: 'UnCloud',
    description: 'Privacy-first online tools that run 100% in your browser. No uploads, zero tracking, no sign-up required.',
    fullDescription: 'UnCloud is a revolutionary suite of 45+ utility tools built with a privacy-first mindset. Every operation happens entirely on the client side, ensuring that sensitive data never leaves the user\'s device.',
    image: 'https://uncloudnow.com/og.png',
    productLink: 'https://uncloudnow.com/',
    thumbnailImage: 'https://uncloudnow.com/og.png',
    technologies: ['WebAssembly', 'Vanilla JS', 'Service Workers', 'PWA'],
    category: 'Privacy Tools',
    icon: <Lock className="w-5 h-5" />,
    color: 'from-emerald-600 to-teal-400',
    role: 'Security Specialist',
    pillars: [
      { title: '45+ Tools', desc: 'A vast collection of PDF, image, text, and developer utilities.' },
      { title: '100% Client-side', desc: 'All processing is done in the browser; no data is ever uploaded.' },
      { title: 'Zero Tracking', desc: 'No cookies, no accounts, and no tracking scripts—total anonymity.' },
      { title: 'Offline Ready', desc: 'Works without an internet connection once loaded as a PWA.' }
    ],
    process: [
      { step: '01', title: 'Open Tool', desc: 'Select the required utility without account creation or onboarding friction.' },
      { step: '02', title: 'Process Locally', desc: 'Run all transformations directly in-browser on the user device.' },
      { step: '03', title: 'Review Result', desc: 'Validate outputs instantly with no waiting on remote server processing.' },
      { step: '04', title: 'Repeat Securely', desc: 'Continue usage with zero tracking and optional offline readiness.' }
    ],
    platformInsights: [
      { label: 'Privacy Model', value: '100% client-side processing with no file uploads' },
      { label: 'Tool Breadth', value: 'Multi-category utility suite across PDF, image, text, and dev tasks' },
      { label: 'Trust Signal', value: 'No sign-up, no tracking, no persistent personal data requirement' },
      { label: 'Outcome', value: 'Fast utility workflows while retaining full user data control' }
    ],
    narrative: {
      overview: 'UnCloud is intentionally built for users who care about privacy but still need daily productivity tools. Every key interaction is designed around local execution, so sensitive files remain on the device by default. This design decision makes the product especially relevant for users handling personal, legal, or business-critical content.',
      impact: 'The platform demonstrates that convenience and privacy do not have to be trade-offs. By removing account barriers and server-side dependencies, UnCloud provides quick utility access while preserving trust, which is often the deciding factor for privacy-conscious users.'
    }
  },
  {
    id: 4,
    slug: 'clef',
    title: 'Clef',
    description: 'Governed AI that keeps your organization in control. Deploy and scale AI with policy, safety, and compliance built-in.',
    fullDescription: 'Clef provides an enterprise-grade framework for deploying AI models with strict governance and compliance controls. It allows organizations to harness the power of AI while ensuring data safety and ethical standards.',
    image: 'https://useclef.com/og-image.png',
    productLink: 'https://useclef.com/',
    thumbnailImage: 'https://useclef.com/og-image.png',
    technologies: ['LLM', 'Governance API', 'React', 'AWS'],
    category: 'Enterprise AI',
    icon: <Bot className="w-5 h-5" />,
    color: 'from-cyan-600 to-blue-500',
    role: 'Full Stack Developer',
    pillars: [
      { title: 'Governed Deployment', desc: 'Centralized control over AI model access and usage patterns.' },
      { title: 'Compliance Controls', desc: 'Automated policy enforcement to meet regulatory requirements.' },
      { title: 'Org-wide Safety', desc: 'Built-in safeguards against hallucination and data leakage.' },
      { title: 'Scalable Infrastructure', desc: 'Designed to support high-throughput AI workloads across teams.' }
    ],
    process: [
      { step: '01', title: 'Define Policies', desc: 'Configure usage boundaries, access controls, and compliance constraints.' },
      { step: '02', title: 'Integrate Models', desc: 'Connect approved AI providers and route requests through governance layers.' },
      { step: '03', title: 'Monitor Usage', desc: 'Track prompts, responses, and policy events with centralized visibility.' },
      { step: '04', title: 'Scale Safely', desc: 'Expand AI adoption across teams with consistent enforcement controls.' }
    ],
    platformInsights: [
      { label: 'Primary Focus', value: 'Enterprise AI governance and policy-first deployment controls' },
      { label: 'Best For', value: 'Organizations with compliance-sensitive AI adoption roadmaps' },
      { label: 'Risk Controls', value: 'Guardrails against leakage, misuse, and non-compliant behavior' },
      { label: 'Outcome', value: 'Faster AI rollout with auditable and safer operating boundaries' }
    ],
    narrative: {
      overview: 'Clef is built for enterprises that want to operationalize AI without compromising governance. Instead of treating compliance as an afterthought, the product embeds policy and safety controls into the core request lifecycle. This helps teams adopt AI tools confidently, even in regulated environments where auditability and control are mandatory.',
      impact: 'By centralizing policy enforcement and monitoring, Clef reduces the gap between experimentation and production adoption. Teams can move faster with AI because leadership and risk functions have stronger visibility into how models are being used across the organization.'
    }
  },
  {
    id: 6,
    slug: 'memry',
    title: 'Memry',
    description: 'Save links once and never forget why they mattered. Turn fleeting tabs into a searchable contextual library.',
    fullDescription: 'Memry is a sophisticated knowledge management tool that helps users organize their digital life. By adding context and notes to saved links, it creates a searchable personal knowledge base that grows with you.',
    image: 'https://savememry.com/og-image.png',
    productLink: 'https://savememry.com/',
    thumbnailImage: 'https://savememry.com/og-image.png',
    technologies: ['Extension', 'Cloud Sync', 'NLP', 'React'],
    category: 'Knowledge Base',
    icon: <Bookmark className="w-5 h-5" />,
    color: 'from-indigo-600 to-blue-400',
    role: 'Full Stack Developer',
    pillars: [
      { title: 'Link Organization', desc: 'Save and categorize links with intuitive tagging and folders.' },
      { title: 'Contextual Notes', desc: 'Add personal insights and highlights to every saved resource.' },
      { title: 'Searchable Library', desc: 'Full-text search across your entire collection of saved content.' },
      { title: 'Revisit Collections', desc: 'Smart reminders and collections that encourage periodic review.' }
    ],
    process: [
      { step: '01', title: 'Capture', desc: 'Save useful links instantly while browsing with lightweight actions.' },
      { step: '02', title: 'Add Context', desc: 'Attach notes, tags, and reasons so links retain meaning over time.' },
      { step: '03', title: 'Retrieve Fast', desc: 'Use full-text and metadata search to find knowledge in seconds.' },
      { step: '04', title: 'Revisit Intentionally', desc: 'Return to curated collections for periodic review and synthesis.' }
    ],
    platformInsights: [
      { label: 'Use Case', value: 'Personal knowledge capture and context-aware link management' },
      { label: 'Core Differentiator', value: 'Stores why a link matters, not just where it lives' },
      { label: 'Workflow Fit', value: 'Designed for researchers, builders, and lifelong learners' },
      { label: 'Outcome', value: 'Better recall and faster reuse of previously discovered information' }
    ],
    narrative: {
      overview: 'Memry addresses a common gap in bookmarking tools: saved links lose meaning when context is missing. The product solves this by pairing each saved resource with user intent, notes, and lightweight structure. This turns random browser saves into an evolving knowledge system that remains useful months later.',
      impact: 'As collections grow, Memry improves long-term recall and reduces rediscovery effort. Users spend less time searching the web again for something they already found and more time applying accumulated insights to real work.'
    }
  },
  {
    id: 7,
    slug: 'browser-notes',
    title: 'Browser Notes',
    description:
      'Every note belongs in your browser — saved locally. Text notes, sticky notes, and mind maps in one private app.',
    fullDescription:
      'Browser Notes is a privacy-first notes workspace that lives entirely in the browser. Capture text notes, sticky notes, and mind maps in one unified app—with data saved locally on your device, so your thoughts stay private and always within reach.',
    image: 'https://browsernotes.xyz/opengraph-image.png',
    productLink: 'https://browsernotes.xyz/',
    thumbnailImage: 'https://browsernotes.xyz/opengraph-image.png',
    technologies: ['Next.js', 'React', 'Local Storage', 'TypeScript', 'PWA'],
    category: 'Productivity',
    icon: <StickyNote className="w-5 h-5" />,
    color: 'from-violet-600 to-fuchsia-500',
    role: 'Full Stack Developer',
    pillars: [
      { title: 'Text Notes', desc: 'Write and organize rich text notes without leaving the browser.' },
      { title: 'Sticky Notes', desc: 'Quick visual reminders you can place and rearrange on your canvas.' },
      { title: 'Mind Maps', desc: 'Connect ideas spatially with flexible, node-based thinking layouts.' },
      { title: 'Local & Private', desc: 'Notes are saved on your device—no uploads, accounts, or cloud dependency required.' },
    ],
    process: [
      { step: '01', title: 'Capture', desc: 'Open the app and start a text note, sticky, or mind map in seconds.' },
      { step: '02', title: 'Organize', desc: 'Arrange ideas visually with stickies and connected mind-map nodes.' },
      { step: '03', title: 'Persist Locally', desc: 'Everything saves in-browser so notes stay available across sessions.' },
      { step: '04', title: 'Revisit', desc: 'Return to your private workspace anytime—your notes are always there.' },
    ],
    platformInsights: [
      { label: 'Product Position', value: 'All-in-one browser-native notes app for private thinking' },
      { label: 'Note Formats', value: 'Text notes, sticky notes, and mind maps in one workspace' },
      { label: 'Privacy Model', value: 'Local-first storage with no mandatory sign-up' },
      { label: 'Outcome', value: 'Faster capture and clearer thinking without leaving the browser' },
    ],
    narrative: {
      overview:
        'Browser Notes is built for people who think in different formats—quick stickies, long-form text, and visual mind maps—and want all of it in one place. By keeping notes in the browser and saving locally, the product removes friction from everyday capture while respecting privacy. Dark mode and a focused UI make it comfortable for extended writing and planning sessions.',
      impact:
        'The app turns the browser into a personal thinking surface instead of a tab graveyard. Users can capture fleeting ideas, structure complex topics, and return to their notes without cloud lock-in—making it especially useful for builders, students, and anyone who values speed and privacy in daily note-taking.',
    },
  },
];
