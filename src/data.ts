import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'h1',
    name: 'Tech-Fleece Oversized Hoodie',
    price: 85,
    originalPrice: 110,
    category: 'hoodies',
    description: 'Premium heavyweight cotton blend with a futuristic silhouette. Designed for the ultimate street flex.',
    details: [
      '450GSM Heavyweight Cotton',
      'Dropped shoulders for oversized fit',
      'Hidden side-seam pockets',
      'Reinforced ribbed cuffs'
    ],
    isNew: true,
    isBestSeller: true,
    stockCount: 15,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { name: 'Midnight Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
      { name: 'Slate Grey', hex: '#708090', image: 'https://images.unsplash.com/photo-1513789172139-c1f2539bd209?auto=format&fit=crop&q=80&w=800' },
      { name: 'Crimson Red', hex: '#8b0000', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800' },
      { name: 'Royal Blue', hex: '#002366', image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: 'b1',
    name: 'Utility Cargo Joggers',
    price: 75,
    category: 'bottoms',
    description: 'Tapered fit with functional cargo pockets and adjustable ankle toggles. The perfect match for any drip.',
    details: [
      'Water-resistant nylon blend',
      '6-pocket utility design',
      'Adjustable bungee cord ankles',
      'Reflective branding details'
    ],
    isNew: true,
    stockCount: 8,
    sizes: ['S', 'M', 'L', 'XL'],
    variants: [
      { name: 'Stealth Black', hex: '#1a1a1a', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800' },
      { name: 'Olive Drab', hex: '#3b3c36', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800' },
      { name: 'Sand Stone', hex: '#c2b280', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: 's1',
    name: 'Elite Performance Tracksuit Set',
    price: 140,
    originalPrice: 180,
    category: 'sets',
    description: 'The complete look. Engineered for comfort and style, whether you\'re on the move or making a statement.',
    details: [
      'Includes Hoodie and Matching Bottoms',
      'Breathable tech-mesh lining',
      'Gold-tipped drawstrings',
      'Embroidered "Manlike" logo'
    ],
    isBestSeller: true,
    stockCount: 5,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { name: 'Triple Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800' },
      { name: 'Pure White', hex: '#ffffff', image: 'https://images.unsplash.com/photo-1509948914032-90359b974842?auto=format&fit=crop&q=80&w=800' },
      { name: 'Gold Accent', hex: '#d4af37', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: 'h2',
    name: 'Essential Boxy Hoodie',
    price: 65,
    category: 'hoodies',
    description: 'A daily essential. Clean lines, premium feel, and a fit that never goes out of style.',
    details: [
      '100% Organic Cotton',
      'Pre-shrunk for perfect fit',
      'Minimalist branding',
      'Soft-touch interior'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: [
      { name: 'Heather Grey', hex: '#d3d3d3', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
      { name: 'Navy Blue', hex: '#000080', image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&q=80&w=800' }
    ]
  }
];
