export const EMAIL = 'abdulraheemdev04@gmail.com';

export const SOCIALS = [
  {name: 'GitHub', slug: 'github', url: 'https://github.com/raheemisraheem'},
  {name: 'LinkedIn', slug: 'linkedin', url: 'https://www.linkedin.com/in/abdul-raheem-quraishi-08319829b'},
  {name: 'X', slug: 'x', url: 'https://x.com/raheemisraheem'},
  {name: 'Instagram', slug: 'instagram', url: 'https://www.instagram.com/zainiscoding/'},
] as const;

export type Project = {
  id: string;
  name: string;
  type: string;
  desc: string;
  overview: string;
  highlights: string[];
  stack: string[];
  live?: string;
  source?: string;
  mark: string;
  className: string;
};

export const PROJECTS: Project[] = [
  {
    id: '01',
    name: 'SmartStock',
    type: 'FULL-STACK SAAS / INVENTORY',
    desc: 'Multi-tenant inventory SaaS for small businesses, with organization-scoped access, role-based permissions, and an auditable stock ledger.',
    overview:
      'SmartStock is a multi-tenant inventory management SaaS for small businesses. Each organization has its own authentication context, membership, and role-based access control, so catalog and stock operations stay scoped to the active tenant.',
    highlights: [
      'Organization-scoped authentication, membership, and RBAC keep every catalog and stock action inside the active tenant.',
      'Current balances live in StockLevel, while StockLog is an immutable, append-only movement ledger. Both update atomically in the same MongoDB replica-set transaction, with per-organization idempotency protection.',
      'Tenant-scoped products, categories, variants, multi-location stock, suppliers, and purchase orders, including atomic yearly numbering and partial or full receiving.',
      'Responsive React workspace with light and dark themes, INR formatting, search, filters, and pagination, plus automated backend integration tests using node:test, Supertest, and mongodb-memory-server.',
    ],
    stack: ['React', 'Vite', 'TanStack Query', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Zod', 'JWT', 'Vercel'],
    live: 'https://smartstock-puce-pi.vercel.app',
    source: 'https://github.com/raheemisraheem/smartstock',
    mark: 'SMARTSTOCK',
    className: 'smartstock',
  },
  {
    id: '02',
    name: 'Frigid General Trading',
    type: 'CLIENT WORK / UAE',
    desc: 'Digital catalogue for an HVAC spare-parts business, with searchable products, Sanity CMS updates, stock enquiries, and WhatsApp ordering.',
    overview:
      'A live digital catalogue for an HVAC spare-parts business in the UAE. Customers can search products, send stock enquiries, and continue the order on WhatsApp, while staff maintain inventory through Sanity CMS.',
    highlights: [
      'Searchable product catalogue built for a real HVAC spare-parts business.',
      'Sanity CMS workflow so staff can update inventory without a code change.',
      'Stock enquiry flow that connects customers with the sales team.',
      'WhatsApp ordering path for a familiar, low-friction purchase conversation.',
    ],
    stack: ['JavaScript', 'Sanity CMS', 'Vercel'],
    live: 'https://www.frigidgt.com/',
    mark: 'FRIGID',
    className: 'frigid',
  },
  {
    id: '03',
    name: 'FabricFury',
    type: 'E-COMMERCE / INTERNSHIP',
    desc: 'E-commerce web experience built during a Full Stack Web Developer internship, using Next.js, TypeScript, and Firebase Firestore.',
    overview:
      'Internship project on the FabricFury e-commerce platform. The work covered the web experience and product data, including a video-led landing page, with Next.js, TypeScript, and Firebase Firestore.',
    highlights: [
      'Full Stack Web Developer Intern contribution to a live e-commerce storefront.',
      'Web experience and product data implemented with Next.js and Firebase Firestore.',
      'TypeScript used across the application for a more reliable frontend codebase.',
      'Video-led landing page as part of the public shopping experience.',
    ],
    stack: ['Next.js', 'TypeScript', 'Firebase Firestore'],
    live: 'https://fabricfury.in/',
    source: 'https://github.com/raheemisraheem/fabric-fury',
    mark: 'fabric/fury',
    className: 'fabric',
  },
  {
    id: '04',
    name: 'Collaborative AI',
    type: 'AI / EXPERIMENT',
    desc: 'Multi-agent research and decision-making workflows that coordinate specialized agents around a shared task.',
    overview:
      'An experiment in multi-agent research and decision-making. Specialized agents collaborate on a workflow so research tasks can be broken into coordinated steps rather than a single prompt.',
    highlights: [
      'Multi-agent setup for research and decision-making workflows.',
      'Specialized agents orchestrated around a shared task.',
      'REST APIs used to automate research steps between agents.',
    ],
    stack: ['Python', 'LangChain', 'CrewAI'],
    source: 'https://github.com/raheemisraheem/collaborative-multi-agent-ai',
    mark: '{ agents }',
    className: 'ai',
  },
];

export const SKILL_GROUPS = [
  {
    id: '01',
    title: 'Frontend',
    items: [
      ['React', 'react'],
      ['Next.js', 'nextdotjs'],
      ['TypeScript', 'typescript'],
      ['JavaScript', 'javascript'],
      ['Tailwind CSS', 'tailwindcss'],
      ['TanStack Query', 'reactquery'],
      ['HTML', 'html5'],
      ['CSS', 'css3'],
    ],
  },
  {
    id: '02',
    title: 'Backend',
    items: [
      ['Node.js', 'nodedotjs'],
      ['Express', 'express'],
      ['Python', 'python'],
      ['REST APIs', 'postman'],
      ['Shopify Liquid', 'shopify'],
    ],
  },
  {
    id: '03',
    title: 'Data',
    items: [
      ['MongoDB', 'mongodb'],
      ['Firebase', 'firebase'],
      ['MySQL', 'mysql'],
    ],
  },
  {
    id: '04',
    title: 'Cloud & DevOps',
    items: [
      ['AWS', 'amazonwebservices'],
      ['Vercel', 'vercel'],
      ['Docker', 'docker'],
      ['Kubernetes', 'kubernetes'],
      ['Jenkins', 'jenkins'],
      ['Terraform', 'terraform'],
    ],
  },
] as const;

export const NAV = [
  {href: '#work', label: 'Work'},
  {href: '#experience', label: 'Experience'},
  {href: '#about', label: 'About'},
  {href: '#skills', label: 'Stack'},
  {href: '#communities', label: 'Community'},
  {href: '#contact', label: 'Contact'},
] as const;

export const SECTIONS = ['work', 'experience', 'about', 'skills', 'communities', 'contact'] as const;
