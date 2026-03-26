export interface Product {
  id: string;
  name: string;
  collection: string;
  price: string;
  image: string;
  description: string;
  specs: {
    case: string;
    movement: string;
    dial: string;
    waterResistance: string;
  };
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Heritage Chronograph',
    collection: 'Classic Series',
    price: '$12,500',
    image: '/images/horologe_1.png',
    description: 'A masterpiece of precision engineering, the Heritage Chronograph blends timeless design with modern functionality.',
    specs: {
      case: '40mm 18k Gold',
      movement: 'Automatic Self-Winding',
      dial: 'Sunray Green',
      waterResistance: '100m'
    }
  },
  {
    id: '2',
    name: 'Ocean Deep Diver',
    collection: 'Sport Series',
    price: '$8,900',
    image: '/images/horologe_4.png',
    description: 'Built for the abyss, the Ocean Deep Diver offers unparalleled reliability in the most extreme conditions.',
    specs: {
      case: '42mm Titanium',
      movement: 'Calibre 3235',
      dial: 'Deep Azure',
      waterResistance: '300m'
    }
  },
  {
    id: '3',
    name: 'Midnight Stellar',
    collection: 'Celestial Series',
    price: '$15,200',
    image: '/images/horologe_10.png',
    description: 'Inspired by the night sky, featuring a moon phase complication and diamond-set indices.',
    specs: {
      case: '38mm Platinum',
      movement: 'Manual Wind',
      dial: 'Aventurine Glass',
      waterResistance: '50m'
    }
  },
  {
    id: '4',
    name: 'Grand Complication',
    collection: 'Masterpiece Series',
    price: '$45,000',
    image: '/images/horologe_11.jpg',
    description: 'The pinnacle of horological art, featuring a perpetual calendar and minute repeater.',
    specs: {
      case: '41mm Rose Gold',
      movement: 'Hand-Finished Mechanical',
      dial: 'Silvered Opaline',
      waterResistance: '30m'
    }
  },
  {
    id: '5',
    name: 'Aviator Pro',
    collection: 'Sport Series',
    price: '$10,200',
    image: '/images/horologe_6.png',
    description: 'Designed for the modern pilot, with a dual-time zone function and high-visibility dial.',
    specs: {
      case: '44mm Stainless Steel',
      movement: 'GMT Automatic',
      dial: 'Matte Blue',
      waterResistance: '100m'
    }
  },
  {
    id: '6',
    name: 'Elegance Diamond',
    collection: 'Classic Series',
    price: '$22,000',
    image: '/images/horologe_3.png',
    description: 'A delicate timepiece for formal occasions, adorned with brilliant-cut diamonds.',
    specs: {
      case: '34mm White Gold',
      movement: 'Quartz Precision',
      dial: 'Mother of Pearl',
      waterResistance: '30m'
    }
  }
];

export const TIMELINE = [
  { year: '1884', event: 'Founded in La Chaux-de-Fonds, Switzerland.' },
  { year: '1912', event: 'Introduction of the first waterproof wristwatch.' },
  { year: '1945', event: 'The legendary Heritage Chronograph is born.' },
  { year: '1969', event: 'First HOROLOGE timepiece reaches the lunar surface.' },
  { year: '2026', event: 'Unveiling the future of sustainable horology.' }
];

export const BOUTIQUES = [
  { city: 'Geneva', address: 'Rue du Rhône 12, 1204 Genève', phone: '+41 22 310 12 12' },
  { city: 'Paris', address: 'Place Vendôme 18, 75001 Paris', phone: '+33 1 42 60 12 12' },
  { city: 'New York', address: 'Fifth Avenue 712, NY 10019', phone: '+1 212 555 12 12' },
  { city: 'Tokyo', address: 'Ginza 6-10-1, Chuo-ku, Tokyo', phone: '+81 3 3572 12 12' }
];
