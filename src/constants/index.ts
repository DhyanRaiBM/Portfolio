export const profile = {
  name: 'Dhyan Rai',
  shortName: 'Dhyan Rai',
  title: 'Lead Backend Engineer',
  location: 'Bangalore, India',
  email: 'dhyanraibm@gmail.com',
  phone: '+91 9741459464',
  linkedin: 'https://www.linkedin.com/in/dhyan-rai-bm',
  github: 'https://github.com/Dhyan-Rai-BM',
  resume: '/resume.pdf',
  tagline:
    'I build backend systems that hold up in production — APIs, cloud infrastructure, and the messy parts in between.',
  about:
    'I am a Lead Backend Engineer at FaeBikes. Before that I spent a year at Postship building commerce platforms, did full-stack work at FixitAI, and interned at JPMorgan Chase. I like shipping things that are reliable, measurable, and simple enough for other engineers to own.',
};

export const experience = [
  {
    company: 'FaeBikes',
    role: 'Lead Backend Engineer',
    location: 'Bangalore, India',
    period: 'Sep 2025 — Present',
    highlights: [
      'Integrated IoT data pipelines with Intellicar to fetch and process live bike telemetry for real-time tracking.',
      'Architected a unified wallet with Razorpay and PhonePe — provider-agnostic checkout and automated reconciliation across gateways and webhooks.',
      'Built compliance-ready rider onboarding via DigiLocker Aadhaar and government DL verification, replacing manual checks with automated validation and fraud guards.',
      'Cut AWS cost by ~45% by consolidating services behind one load balancer, trimming redundant firewall and CloudWatch overhead, automating ECR retention, and moving non-prod ECS workloads to Spot.',
    ],
  },
  {
    company: 'Postship',
    role: 'Software Developer',
    location: 'Bangalore, India',
    period: 'Sep 2024 — Sep 2025',
    highlights: [
      'Developed and containerized Golang APIs with Docker for modular, production-ready deployments.',
      'Built a Shopify app with Remix and a Golang backend — APIs, webhooks, and Liquid templates.',
      'Created a Magento extension backed by Golang and Symfony, integrating cross-merchant systems.',
      'Reduced API latency with Redis caching and parallelized request handling.',
      'Shipped new frontend surfaces in Next.js, React, and Tailwind from Figma designs.',
    ],
  },
  {
    company: 'FixitAI',
    role: 'Full Stack Developer',
    location: 'Gurgaon, India',
    period: 'Jul 2024 — Sep 2024',
    highlights: [
      'Built responsive interfaces with Next.js and Shadcn, integrated with FastAPI services.',
      'Implemented real-time chat with typing indicators and persistent sessions.',
      'Developed audio-bot and chat-bot showcases for an international event in Dubai.',
      'Collaborated on API architecture and CI/CD with senior engineers.',
    ],
  },
  {
    company: 'JPMorgan Chase & Co.',
    role: 'Software Engineering Intern',
    location: 'Bangalore, India (Remote)',
    period: 'Feb 2024 — May 2024',
    highlights: [
      'Drafted user stories in Trello, estimated effort, and aligned sprint deliverables.',
      'Led daily stand-ups and sprint ceremonies to improve coordination and delivery velocity.',
      'Ran sprint reviews and retrospectives to tighten iteration feedback loops.',
    ],
  },
];

export type WorkItem = {
  title: string;
  context: string;
  summary: string;
  tags: string[];
};

export const selectedWork: WorkItem[] = [
  {
    title: 'Unified Wallet',
    context: 'FaeBikes',
    summary:
      'Multi-gateway wallet on Razorpay and PhonePe with provider-agnostic checkout and automated reconciliation across webhooks.',
    tags: ['Go', 'Razorpay', 'PhonePe', 'Webhooks'],
  },
  {
    title: 'Bike Telemetry Pipeline',
    context: 'FaeBikes',
    summary:
      'Live telemetry from Intellicar into processing pipelines that power real-time tracking and operational visibility.',
    tags: ['Intellicar', 'Data Pipelines'],
  },
  {
    title: 'Shopify App Platform',
    context: 'Postship',
    summary:
      'Remix + Go Shopify app spanning APIs, webhooks, and Liquid — modular services containerized for production.',
    tags: ['Go', 'Remix', 'Shopify', 'Docker'],
  },
  {
    title: 'ImageNary AI',
    context: 'Personal',
    summary:
      'AI image enhancement tool using Cloudinary for restoration and generative fill, with a responsive Next.js interface.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Cloudinary'],
  },
  {
    title: 'MediaHub API',
    context: 'Personal',
    summary:
      'Video platform API with authentication, CRUD, likes, and playlists — built on Node.js, Express, and MongoDB.',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
];

export const skills = {
  Languages: ['Go', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'Shopify Liquid'],
  'Frameworks & Libraries': [
    'React',
    'Next.js',
    'Remix',
    'Tailwind CSS',
    'Shadcn UI',
    'Node.js',
    'Express',
    'FastAPI',
    'Symfony',
  ],
  'Tools & DevOps': [
    'AWS',
    'Docker',
    'Redis',
    'CI/CD',
    'Git',
    'Sentry',
    'Firebase FCM',
    'Postman',
  ],
  Databases: ['PostgreSQL', 'MongoDB', 'MySQL'],
  Platforms: ['Shopify', 'Magento', 'Intellicar'],
  Concepts: [
    'Microservices',
    'REST',
    'GraphQL',
    'gRPC',
    'Caching',
    'RBAC',
    'Event-Driven Architecture',
    'Agile / Scrum',
  ],
};

export const education = [
  {
    school: 'FMKMC College, Mangalore University',
    place: 'Madikeri, Karnataka',
    degree: 'Bachelor of Computer Applications',
    period: 'Aug 2021 — Jul 2024',
  },
  {
    school: 'Vivekananda PU College',
    place: 'Puttur, Karnataka',
    degree: 'Pre-University College',
    period: 'Jun 2019 — Jul 2021',
  },
];

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];
