export type Service = {
  title: string;
  /** Completes "I'd like to talk about ..." in the contact form. */
  topic: string;
  desc: string;
  includes: string[];
  /** Large gold figure shown instead of a plain title. */
  figure?: string;
  cta?: string;
};

export const services: Service[] = [
  {
    title: 'Business websites',
    topic: 'a business website',
    desc: 'A fast site that explains what you do, answers the questions customers ask first, and makes it easy for them to call, message, or book.',
    includes: [
      'Pages written and laid out around your business',
      'Works well on every phone and screen size',
      'Contact forms, maps, and search basics included',
    ],
  },
  {
    title: 'Web apps and platforms',
    topic: 'a web app or platform',
    desc: 'Tools people log in to and rely on, from booking systems to learning portals. I build the screens your customers use and the admin side your team runs.',
    includes: [
      'Accounts, roles, and secure sign-in',
      'Dashboards, bookings, and payments',
      'Connections to the tools you already use',
    ],
  },
  {
    title: 'Product development',
    topic: 'building a product',
    desc: 'You bring the idea. I help decide what belongs in the first version, build it, launch it, and improve it once real people are using it.',
    includes: [
      'A clear plan before any code is written',
      'A working first version you can test early',
      'Regular updates while it is being built',
    ],
  },
  {
    title: 'AI features',
    topic: 'adding AI features',
    desc: 'AI built around your requirements. Tell me which task takes too much time, and I add a feature that handles it inside your site or app.',
    includes: [
      'Chat assistants that know your business',
      'Repeated tasks handled automatically',
      'Custom features added as you need them',
    ],
  },
  {
    title: 'Interface design',
    topic: 'interface design',
    desc: 'Screens that people understand without instructions. I design them in Figma, agree them with you, then build them the way they were drawn.',
    includes: [
      'Layouts for phone, tablet, and desktop',
      'Clickable designs to try before the build',
      'Colours, type, and buttons that stay consistent',
    ],
  },
  {
    title: 'Speed and fixes',
    topic: 'improving my current site',
    desc: 'Already have a site that feels slow, dated, or broken? I find out what is wrong, explain it in plain words, and put it right.',
    includes: [
      'Faster loading pages',
      'Broken layouts, forms, and links repaired',
      'Cleaner page titles and structure for search',
    ],
  },
  {
    title: 'Something custom',
    topic: 'something custom',
    desc: 'Not on this list? Share your requirements and I will create it for you, in the simplest way that does the job.',
    includes: [
      'Built from your requirements',
      'A clear price and plan before I start',
      'Room to add more later',
    ],
    cta: 'Share your requirements',
  },
  {
    title: 'Night support, when offices are closed.',
    topic: 'ongoing support',
    figure: '24/7',
    desc: 'Most teams go home in the evening, and problems do not wait until morning. When your site breaks late and no one else is answering, you can message me.',
    includes: [
      'Urgent fixes at night, on weekends, and on holidays',
      'Updates, backups, and security checks',
      'Content changes and small improvements',
    ],
    cta: 'Get support',
  },
];
