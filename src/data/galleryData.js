/**
 * Curated assets for the sleek v2 layout.
 * Main page displays only 6 unique high-impact photographs at a time;
 * all 10 uploaded photographs remain available inside the interactive
 * Three Worlds tabs and the Photo Archive Lightbox.
 */

export const threeWorlds = [
  {
    id: 'kitchen',
    number: '01',
    title: 'The Kitchen',
    eyebrow: 'All-Day Plates & Bowls',
    description:
      'Wholesome breakfast classics, comforting eggs, and signature loaded bowls plated fresh with house-crafted salsas and chutneys.',
    highlights: ['All-Day Breakfast', 'Branded 202 Bowls', 'House Dips & Sourdough'],
    image: '/images/cafe-202-bowl-granite.jpg',
    alt: 'Signature The 202 Cafe & Kitchen bowl with grilled toppings, tortilla chips, and three house dips on dark granite',
    objectPosition: 'center 55%',
  },
  {
    id: 'bakehouse',
    number: '02',
    title: 'Bake House',
    eyebrow: 'By The 202 Cafe',
    description:
      'Crisp savoury platters, buttered muska buns, and warm cafe pairings served straight from the Bakehouse counter for easy sharing.',
    highlights: ['Crisp Rolls & Platters', 'Buttered Muska Bun', 'Warm Coffee Pairings'],
    image: '/images/cafe-202-bakehouse-rolls.jpg',
    alt: 'Crispy golden rolls served on Bakehouse by 202 Cafe parchment paper with spiced dip',
    objectPosition: 'center center',
  },
  {
    id: 'eden',
    number: '03',
    title: 'Eden',
    eyebrow: 'Wood-Fired Evenings',
    description:
      'When the sun dips behind the trees, our open-air courtyard lights up around the glowing dome oven and leafy canopy tables.',
    highlights: ['Open Wood-Fired Oven', 'Garden Seating', 'String-Lit Evenings'],
    image: '/images/cafe-202-eden-pizza.jpg',
    alt: 'Eden open wood-fired pizza oven glowing under trailing greenery and evening string lights',
    objectPosition: 'center 32%',
  },
];

export const spacesTriptych = [
  {
    id: 'sage-room',
    num: 'I',
    title: 'The Sage Room',
    subtitle: 'Woven cane lights, blush seating & indoor calm',
    src: '/images/cafe-202-interior-mint.jpg',
    alt: 'Sage-green indoor dining room with cane ceiling fixtures, potted plants, and blush booth seating',
    objectPosition: 'center center',
  },
  {
    id: 'garden-walk',
    num: 'II',
    title: 'The Garden Path',
    subtitle: 'Terracotta greens beneath warm evening fairy lights',
    src: '/images/cafe-202-garden-walkway.jpg',
    alt: 'Stone garden walkway lined with terracotta potted plants under a canopy of string lights',
    objectPosition: 'center 42%',
  },
  {
    id: 'verandah',
    num: 'III',
    title: 'The Verandah',
    subtitle: 'Rattan armchairs, patterned tiles & breezy shade',
    src: '/images/cafe-202-patio-rattan.jpg',
    alt: 'Covered terrace lounge with woven rattan armchairs, patterned ceramic floor tiles, and warm pendants',
    objectPosition: 'center 46%',
  },
];

// Full 10-photo archive accessible on demand via Lightbox modal
export const galleryItems = [
  {
    id: 'exterior-facade',
    src: '/images/cafe-202-exterior-hero.jpg',
    alt: 'Daylight exterior of The 202 Cafe & Kitchen, Bake House, and Eden wood-fired pizza framed by tall green trees',
    title: 'The Courtyard Facade',
    caption: 'The 202 Cafe & Kitchen · Bake House · Eden',
    category: 'outdoor',
  },
  {
    id: 'latte-art',
    src: '/images/cafe-202-latte-art.jpg',
    alt: 'Two cups of velvety latte art served with cookies on Café 202 branded saucers',
    title: 'Café 202 Latte Ritual',
    caption: 'Velvety pours for unhurried mornings',
    category: 'food-coffee',
  },
  {
    id: 'signature-bowl',
    src: '/images/cafe-202-bowl-granite.jpg',
    alt: 'Signature rice bowl in a branded The 202 Cafe & Kitchen ceramic bowl with three house dips',
    title: 'The 202 Signature Bowl',
    caption: 'Served fresh with trio of house dips',
    category: 'food-coffee',
  },
  {
    id: 'bakehouse-rolls',
    src: '/images/cafe-202-bakehouse-rolls.jpg',
    alt: 'Crispy golden rolls served on Bakehouse by 202 Cafe parchment paper with creamy spiced dip',
    title: 'Bakehouse Crispy Rolls',
    caption: 'Paired with house-spiced dipping sauce',
    category: 'food-coffee',
  },
  {
    id: 'eden-pizza',
    src: '/images/cafe-202-eden-pizza.jpg',
    alt: 'Eden open wood-fired pizza counter with glowing script sign beneath trailing garden vines and string lights',
    title: 'Eden — Wood-Fired Bar',
    caption: 'Evening warmth from the wood-fired oven',
    category: 'outdoor',
  },
  {
    id: 'interior-mint',
    src: '/images/cafe-202-interior-mint.jpg',
    alt: 'Sage-green dining room inside The 202 with woven cane ceiling lights, potted plants, and blush booth seating',
    title: 'The Sage Dining Room',
    caption: 'Soft greens, cane textures & indoor plants',
    category: 'interiors',
  },
  {
    id: 'garden-walkway',
    src: '/images/cafe-202-garden-walkway.jpg',
    alt: 'Stone garden walkway lined with terracotta potted plants beneath leafy trees and twinkling string lights at night',
    title: 'The String-Lit Walkway',
    caption: 'Lush potted greens leading into the garden',
    category: 'outdoor',
  },
  {
    id: 'patio-rattan',
    src: '/images/cafe-202-patio-rattan.jpg',
    alt: 'Covered terrace lounge with woven rattan armchairs, botanical cushions, patterned floor tiles, and cane pendants',
    title: 'The Verandah Patio',
    caption: 'Woven lamps, patterned tiles & breezy seating',
    category: 'interiors',
  },
  {
    id: 'mural-lounge',
    src: '/images/cafe-202-mural-lounge.jpg',
    alt: 'Warm courtyard lounge featuring a hand-painted horse and tree wall mural, Edison bulbs, and wicker seating',
    title: 'The Mural Courtyard',
    caption: 'Hand-painted heritage charm under warm bulbs',
    category: 'interiors',
  },
  {
    id: 'breakfast-menu-sheet',
    src: '/images/cafe-202-menu-breakfast.jpg',
    alt: 'Printed All-Day Breakfast menu sheet showing verified dishes, prices, dietary indicators, and breakfast photography',
    title: 'All-Day Breakfast Folio',
    caption: 'Verified printed menu sheet',
    category: 'menu',
  },
];
