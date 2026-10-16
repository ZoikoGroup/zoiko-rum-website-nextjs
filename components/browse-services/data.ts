export interface ServiceFamily {
  id: string;
  name: string;
  description: string;
  /** Dot colour used in the directory */
  dot: string;
  image: string;
  services: string[];
  /** Regulated families carry an "Eligibility varies" note */
  regulated?: boolean;
  /** Families shown as "adjacent capability" in Related services */
  adjacent: string[];
}

export interface Service {
  name: string;
  family: ServiceFamily;
}

export const families: ServiceFamily[] = [
  {
    id: 'strategy',
    name: 'Strategy & Consulting',
    description: 'Expert support for strategy, transformation, operations, research and program leadership.',
    dot: '#0B6E69',
    image: '/images/home/Gradient.png',
    services: ['Corporate strategy', 'Operations', 'Transformation', 'Market research', 'PMO'],
    adjacent: ['finance', 'people'],
  },
  {
    id: 'technology',
    name: 'Technology & AI',
    description: 'Specialist help across software, data, AI, cloud, product and cybersecurity.',
    dot: '#3B5BA9',
    image: '/images/home/Gradient (1).png',
    services: ['Software', 'AI/ML', 'Data', 'Cloud', 'Product', 'Cybersecurity'],
    adjacent: ['design', 'strategy'],
  },
  {
    id: 'finance',
    name: 'Finance & Accounting',
    description: 'Professional expertise for finance leadership, planning, accounting, controls and transactions.',
    dot: '#8A5A12',
    image: '/images/home/Gradient (2).png',
    services: ['CFO advisory', 'FP&A', 'Accounting', 'Audit support', 'Transactions'],
    adjacent: ['strategy', 'technology'],
  },
  {
    id: 'legal',
    name: 'Legal & Compliance',
    description: 'Professional support for commercial, corporate, employment, privacy and regulatory needs, subject to applicable eligibility.',
    dot: '#8E2B22',
    image: '/images/home/Gradient (3).png',
    services: ['Commercial', 'Corporate', 'Employment', 'Privacy', 'Regulatory'],
    regulated: true,
    adjacent: ['people', 'finance'],
  },
  {
    id: 'marketing',
    name: 'Marketing & Growth',
    description: 'Expertise across brand, performance, research, CRM and communications.',
    dot: '#A23E7C',
    image: '/images/home/Gradient (4).png',
    services: ['Brand', 'Performance', 'Research', 'CRM', 'Communications'],
    adjacent: ['design', 'technology'],
  },
  {
    id: 'design',
    name: 'Design & Creative',
    description: 'Professional design and production across product, UX/UI, brand, content and creative work.',
    dot: '#5B4BB0',
    image: '/images/home/Gradient (5).png',
    services: ['Product design', 'UX/UI', 'Brand identity', 'Content', 'Production'],
    adjacent: ['marketing', 'technology'],
  },
  {
    id: 'people',
    name: 'People & HR',
    description: 'Specialist support for HR strategy, talent, compensation, learning and organizational design.',
    dot: '#2F7A3E',
    image: '/images/home/Gradient (6).png',
    services: ['HR strategy', 'Talent', 'Compensation', 'L&D', 'Organizational design'],
    adjacent: ['strategy', 'legal'],
  },
  {
    id: 'engineering',
    name: 'Engineering & Architecture',
    description: 'Technical professional services across engineering, architecture and specialist consulting, subject to market eligibility.',
    dot: '#4B5563',
    image: '/images/home/Gradient (7).png',
    services: ['Mechanical', 'Electrical', 'Civil', 'Architecture', 'Technical consulting'],
    regulated: true,
    adjacent: ['strategy', 'technology'],
  },
];

/** Relevance order: round-robin across families, so every family is represented early. */
export const servicesByRelevance: Service[] = (() => {
  const out: Service[] = [];
  const longest = Math.max(...families.map((f) => f.services.length));
  for (let i = 0; i < longest; i++) {
    for (const family of families) {
      if (family.services[i]) out.push({ name: family.services[i], family });
    }
  }
  return out;
})();

export const totalServices = servicesByRelevance.length;

export const findService = (name: string): Service =>
  servicesByRelevance.find((s) => s.name === name) ?? servicesByRelevance[0];

export const describeService = (s: Service) =>
  `Specialist ${s.name.toLowerCase()} support within ${s.family.name.toLowerCase()} — scoped to your engagement and delivered by independent professionals or firms.`;

/** Up to four same-family services plus the first service of each adjacent family. */
export const relatedServices = (s: Service): { service: Service; relation: 'Same family' | 'Adjacent capability' }[] => {
  const adjacent = s.family.adjacent
    .map((id) => families.find((f) => f.id === id))
    .filter((f): f is ServiceFamily => Boolean(f))
    .map((f) => ({ service: { name: f.services[0], family: f }, relation: 'Adjacent capability' as const }));
  const same = s.family.services
    .filter((n) => n !== s.name)
    .slice(0, 4)
    .map((n) => ({ service: { name: n, family: s.family }, relation: 'Same family' as const }));
  return [...adjacent, ...same];
};

export interface Outcome {
  title: string;
  body: string;
  services: string[];
  image: string;
}

export const outcomes: Outcome[] = [
  {
    title: 'Prepare for a fundraise',
    body: 'Finance leadership, planning and transaction support routes.',
    services: ['CFO advisory', 'FP&A', 'Transactions'],
    image: '/images/home/Gradient (2).png',
  },
  {
    title: 'Launch a new product',
    body: 'Product, design and go-to-market services that typically help.',
    services: ['Product', 'Product design', 'Brand'],
    image: '/images/home/Gradient (5).png',
  },
  {
    title: 'Strengthen data privacy',
    body: 'Privacy and security-related professional services.',
    services: ['Privacy', 'Cybersecurity', 'Regulatory'],
    image: '/images/home/Gradient (3).png',
  },
  {
    title: 'Restructure a team',
    body: 'People, organization design and operations support.',
    services: ['Organizational design', 'HR strategy', 'Operations'],
    image: '/images/home/Gradient (6).png',
  },
];
