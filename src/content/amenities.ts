// Named neighbourhood amenities — CH-COPY-1059 (SRC-004 L2253–2277)
// Names and locations must be verified before publication. Never invent
// distances or journey times.

export interface AmenityCategory {
  category: string;
  image: string;
  items: string[];
}

export const AMENITIES: AmenityCategory[] = [
  {
    category: 'Education',
    image: '/media/amenities/education.webp',
    items: ['Cedarwood School', 'Crestonville Elementary', "Sailors' Pride School", 'Sacred Heart Seminary'],
  },
  {
    category: 'Healthcare',
    image: '/media/amenities/healthcare.webp',
    items: [
      'Eli Johnson Specialist Hospital',
      'McLawson Medical Specialist Clinic',
      'Lakeshore Cancer Center',
      'Liconic Specialists Hospital',
    ],
  },
  {
    category: 'Shopping',
    image: '/media/amenities/shopping.webp',
    items: ['Marketsquare Rumuibekwe', 'Imperial Supermarket', 'Everyday Supermarket Emporium 3'],
  },
  {
    category: 'Recreation',
    image: '/media/amenities/recreation.webp',
    items: ['Genesis Movie Theatre', 'Port Harcourt Polo Club'],
  },
  {
    category: 'Hospitality',
    image: '/media/amenities/hospitality.webp',
    items: ['Desikok Royal Hotel', 'Skills Suites', "De'reels Hotel & Suites"],
  },
  {
    category: 'Connectivity',
    image: '/media/amenities/connectivity.webp',
    items: ['Port Harcourt\u2013Aba Expressway corridor'],
  },
];
