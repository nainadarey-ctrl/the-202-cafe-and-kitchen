/**
 * Menu data strictly transcribed from the uploaded All-Day Breakfast menu photo
 * (`public/images/cafe-202-menu-breakfast.jpg`).
 *
 * Categories without verified menu photos are intentionally kept empty so no
 * unprovided items or prices are invented. Add verified items directly to the
 * corresponding `items` arrays below.
 */

export const menuSheetImage = {
  src: '/images/cafe-202-menu-breakfast.jpg',
  alt: 'The 202 Cafe & Kitchen printed All-Day Breakfast menu sheet listing dishes, dietary icons, and prices',
};

export const menuLegend = [
  { key: 'bestseller', label: 'Bestseller' },
  { key: 'chef', label: "Chef's recommendation" },
  { key: 'veg', label: 'Vegetarian' },
  { key: 'non-veg', label: 'Non-Vegetarian' },
  { key: 'nuts', label: 'Contains Nuts' },
  { key: 'egg', label: 'Contains Egg' },
];

export const menuFootnotes = [
  'Please inform our server in case of any allergy or allergens.',
  'Government taxes are applicable.',
];

export const menuCategories = [
  {
    id: 'all-day-breakfast',
    label: 'All-Day Breakfast',
    number: '01',
    subtitle: 'Served all day — verified directly from our printed breakfast menu.',
    verified: true,
    items: [
      {
        id: 'fresh-fruits-platter',
        name: 'Fresh Fruits Platter',
        price: 229,
        dietary: 'veg',
        badges: [],
        description: 'Seasonal fresh fruits platter',
      },
      {
        id: 'mini-idli-platter',
        name: 'Mini Idli Platter',
        price: 249,
        dietary: 'veg',
        badges: ['chef'],
        description: 'Mini idlis served with tamarind, green and coconut chutneys',
      },
      {
        id: '202-not-a-vada-pav',
        name: '202 ‘Not’ A Vada Pav',
        price: 249,
        dietary: 'veg',
        badges: ['bestseller'],
        description: 'Vada pav served with cheese, schezwan and green chutney (2 pcs)',
      },
      {
        id: 'muska-bun',
        name: 'Muska Bun',
        price: 95,
        dietary: 'veg',
        badges: ['bestseller'],
        description: 'Old-fashioned bun with butter spread',
      },
      {
        id: 'classic-pancake',
        name: 'Classic Pancake',
        price: 199,
        dietary: 'veg',
        badges: [],
        description: '',
        addOns: [
          '+ Banana @ 29/-',
          '+ Fresh Fruits @ 39/-',
          '+ Nutella @ 49/-',
        ],
      },
      {
        id: 'scrambled-eggs',
        name: 'Scrambled Eggs',
        price: 219,
        dietary: 'egg',
        badges: [],
        choice: 'Choice of: Classic/Masala',
        description: '3 eggs scrambled served with a toasted multigrain bread and salad',
      },
      {
        id: 'omelette',
        name: 'Omelette',
        price: 249,
        dietary: 'egg',
        badges: ['bestseller'],
        choice: 'Choice of: Classic Onion/ Cheese & Spinach/Vegetable',
        description: '3 egg omelette served with a toasted multigrain bread and salad',
      },
      {
        id: 'turkish-eggs-ciblir',
        name: 'Turkish Eggs Ciblir',
        price: 365,
        dietary: 'egg',
        badges: ['chef'],
        description:
          'Poached eggs, chopped garlic, greek yogurt, sourdough bread (Portion: 3 eggs)',
      },
      {
        id: 'shakshuka',
        name: 'Shakshuka',
        price: 379,
        dietary: 'egg',
        badges: [],
        description:
          'Onion, tomato, bell peppers, zucchini, fresh coriander, sourdough bread (Portion: 3 Eggs)',
      },
      {
        id: 'boiled-eggs',
        name: 'Boiled Eggs',
        price: 199,
        dietary: 'egg',
        badges: [],
        description:
          '3 eggs served with our in-house mix of tomatoes, onions & green chutney',
      },
      {
        id: 'english-breakfast',
        name: 'English Breakfast',
        price: 449,
        dietary: 'non-veg',
        badges: ['chef'],
        description:
          'Choice of 2 eggs preparation, chicken sausages, baked beans, grilled tomato, sauteed mushrooms and a toasted multigrain bread',
      },
    ],
  },
  {
    id: 'coffee-beverages',
    label: 'Coffee & Beverages',
    number: '02',
    subtitle: 'Handcrafted coffees, iced pours and cafe beverages.',
    verified: false,
    placeholderNote:
      'This menu page is ready to be updated once the printed Coffee & Beverages sheet is supplied.',
    items: [],
  },
  {
    id: 'starters',
    label: 'Starters',
    number: '03',
    subtitle: 'Small plates, Bakehouse bites and dishes to share.',
    verified: false,
    placeholderNote:
      'This menu page is ready to be updated once the printed Starters sheet is supplied.',
    items: [],
  },
  {
    id: 'main-course',
    label: 'Main Course',
    number: '04',
    subtitle: 'Comforting bowls, kitchen signatures and wood-fired plates from Eden.',
    verified: false,
    placeholderNote:
      'This menu page is ready to be updated once the printed Main Course sheet is supplied.',
    items: [],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    number: '05',
    subtitle: 'Sweet pairings from our kitchen and Bakehouse.',
    verified: false,
    placeholderNote:
      'This menu page is ready to be updated once the printed Desserts sheet is supplied.',
    items: [],
  },
];
