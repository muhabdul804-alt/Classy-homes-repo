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
    image: 'https://images.unsplash.com/photo-1779183116186-be845d7af635?auto=format&fit=crop&w=1200&q=80',
    items: ['Cedarwood School', 'Crestonville Elementary', "Sailors' Pride School", 'Sacred Heart Seminary'],
  },
  {
    category: 'Healthcare',
    image: 'https://images.unsplash.com/photo-1762603677582-7b809b5490d8?auto=format&fit=crop&w=1200&q=80',
    items: [
      'Eli Johnson Specialist Hospital',
      'McLawson Medical Specialist Clinic',
      'Lakeshore Cancer Center',
      'Liconic Specialists Hospital',
    ],
  },
  {
    category: 'Shopping',
    image: 'https://images.unsplash.com/photo-1791359677724-c18b1f76feb0?auto=format&fit=crop&w=1200&q=80',
    items: ['Marketsquare Rumuibekwe', 'Imperial Supermarket', 'Everyday Supermarket Emporium 3'],
  },
  {
    category: 'Recreation',
    image: 'https://images.unsplash.com/photo-1683446595275-305bda62efb8?auto=format&fit=crop&w=1200&q=80',
    items: ['Genesis Movie Theatre', 'Port Harcourt Polo Club'],
  },
  {
    category: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1785071098509-df1d94747fba?auto=format&fit=crop&w=1200&q=80',
    items: ['Desikok Royal Hotel', 'Skills Suites', "De'reels Hotel & Suites"],
  },
  {
    category: 'Connectivity',
    image: 'https://images.unsplash.com/photo-1559585888-6b01c8ea796b?auto=format&fit=crop&w=1200&q=80',
    items: ['Port Harcourt\u2013Aba Expressway corridor'],
  },
];
