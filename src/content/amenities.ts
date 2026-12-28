// Named neighbourhood amenities — CH-COPY-1059 (SRC-004 L2253–2277)
// Names and locations must be verified before publication. Never invent
// distances or journey times.

export interface AmenityCategory {
  category: string;
  items: string[];
}

export const AMENITIES: AmenityCategory[] = [
  {
    category: 'Education',
    items: ['Cedarwood School', 'Crestonville Elementary', "Sailors' Pride School", 'Sacred Heart Seminary'],
  },
  {
    category: 'Healthcare',
    items: [
      'Eli Johnson Specialist Hospital',
      'McLawson Medical Specialist Clinic',
      'Lakeshore Cancer Center',
      'Liconic Specialists Hospital',
    ],
  },
  {
    category: 'Shopping',
    items: ['Marketsquare Rumuibekwe', 'Imperial Supermarket', 'Everyday Supermarket Emporium 3'],
  },
  {
    category: 'Recreation',
    items: ['Genesis Movie Theatre', 'Port Harcourt Polo Club'],
  },
  {
    category: 'Hospitality',
    items: ['Desikok Royal Hotel', 'Skills Suites', "De'reels Hotel & Suites"],
  },
  {
    category: 'Connectivity',
    items: ['Port Harcourt\u2013Aba Expressway corridor'],
  },
];
