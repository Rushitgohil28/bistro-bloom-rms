const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

const TOPPINGS = [
  { id: 'extra-cheese', name: 'Extra Mozzarella', price: 60, isVeg: true, color: '#FDE047', shape: 'cheese' },
  { id: 'paneer-tikka', name: 'Charred Paneer Cubes', price: 75, isVeg: true, color: '#F59E0B', shape: 'paneer' },
  { id: 'black-olives', name: 'Black Olives', price: 45, isVeg: true, color: '#1E293B', shape: 'olive' },
  { id: 'jalapenos', name: 'Pickled Jalapeños', price: 40, isVeg: true, color: '#22C55E', shape: 'jalapeno' },
  { id: 'fresh-basil', name: 'Fresh Sweet Basil', price: 35, isVeg: true, color: '#15803D', shape: 'basil' },
  { id: 'sweet-corn', name: 'Golden Sweet Corn', price: 40, isVeg: true, color: '#FACC15', shape: 'corn' },
  { id: 'mushrooms', name: 'Garlic Mushrooms', price: 55, isVeg: true, color: '#A8A29E', shape: 'mushroom' },
  { id: 'caramel-onion', name: 'Caramelized Onions', price: 40, isVeg: true, color: '#9333EA', shape: 'onion' },
  { id: 'pepperoni', name: 'Smoked Pepperoni', price: 95, isVeg: false, color: '#DC2626', shape: 'pepperoni' },
  { id: 'truffle-drizzle', name: 'Truffle & Herb Drizzle', price: 80, isVeg: true, color: '#854D0E', shape: 'sauce' }
];

const MENU_ITEMS = [
  {
    id: 'pizza-margherita',
    name: 'Classic Neapolitan Margherita',
    category: 'Wood-Fired Pizza',
    description: 'San Marzano tomato sauce, fresh buffalo mozzarella, extra-virgin olive oil & hand-torn basil on a 48-hour fermented crust.',
    price: 349,
    isVeg: true,
    popular: true,
    prepTime: '14 min',
    calories: '680 kcal',
    rating: 4.9,
    modelType: 'pizza',
    modelColor: '#E11D48',
    sizes: [
      { name: 'Regular (8")', priceDelta: 0 },
      { name: 'Medium (10")', priceDelta: 110 },
      { name: 'Large (12")', priceDelta: 190 }
    ],
    defaultToppings: ['fresh-basil'],
    availableToppings: ['extra-cheese', 'paneer-tikka', 'black-olives', 'jalapenos', 'fresh-basil', 'sweet-corn', 'mushrooms', 'caramel-onion', 'pepperoni', 'truffle-drizzle']
  },
  {
    id: 'pizza-farmhouse',
    name: 'Garden Harvest & Pesto Pizza',
    category: 'Wood-Fired Pizza',
    description: 'Roasted bell peppers, garlic mushrooms, sweet corn & basil pesto swirl over bubbling mozzarella.',
    price: 419,
    isVeg: true,
    popular: true,
    prepTime: '16 min',
    calories: '740 kcal',
    rating: 4.8,
    modelType: 'pizza',
    modelColor: '#EA580C',
    sizes: [
      { name: 'Regular (8")', priceDelta: 0 },
      { name: 'Medium (10")', priceDelta: 120 },
      { name: 'Large (12")', priceDelta: 210 }
    ],
    defaultToppings: ['sweet-corn', 'mushrooms'],
    availableToppings: ['extra-cheese', 'paneer-tikka', 'black-olives', 'jalapenos', 'fresh-basil', 'sweet-corn', 'mushrooms', 'caramel-onion', 'truffle-drizzle']
  },
  {
    id: 'pizza-pepperoni',
    name: 'Smoky Pepperoni & Hot Honey',
    category: 'Wood-Fired Pizza',
    description: 'Crisp smoked pepperoni cups, aged provolone, wildflower chili honey & charred sourdough crust.',
    price: 479,
    isVeg: false,
    popular: true,
    prepTime: '15 min',
    calories: '820 kcal',
    rating: 4.9,
    modelType: 'pizza',
    modelColor: '#DC2626',
    sizes: [
      { name: 'Regular (8")', priceDelta: 0 },
      { name: 'Medium (10")', priceDelta: 130 },
      { name: 'Large (12")', priceDelta: 220 }
    ],
    defaultToppings: ['pepperoni'],
    availableToppings: ['extra-cheese', 'black-olives', 'jalapenos', 'fresh-basil', 'caramel-onion', 'pepperoni', 'truffle-drizzle']
  },
  {
    id: 'burger-brioche',
    name: 'Truffle Brioche Smash Burger',
    category: 'Gourmet Burgers',
    description: 'Double-seared herb patty, melted aged cheddar, crisp butter lettuce, vine tomato & house garlic aioli in a toasted brioche bun.',
    price: 299,
    isVeg: true,
    popular: true,
    prepTime: '12 min',
    calories: '610 kcal',
    rating: 4.8,
    modelType: 'burger',
    modelColor: '#D97706',
    sizes: [
      { name: 'Single Patty', priceDelta: 0 },
      { name: 'Double Patty', priceDelta: 90 }
    ],
    defaultToppings: ['extra-cheese'],
    availableToppings: ['extra-cheese', 'jalapenos', 'caramel-onion', 'mushrooms', 'truffle-drizzle']
  },
  {
    id: 'burger-crispy-chicken',
    name: 'Nashville Crispy Chicken Burger',
    category: 'Gourmet Burgers',
    description: 'Buttermilk-brined crispy chicken fillet, spiced honey glaze, crunchy slaw & dill pickles on sesame brioche.',
    price: 339,
    isVeg: false,
    popular: false,
    prepTime: '14 min',
    calories: '690 kcal',
    rating: 4.7,
    modelType: 'burger',
    modelColor: '#B45309',
    sizes: [
      { name: 'Regular', priceDelta: 0 },
      { name: 'Jumbo', priceDelta: 100 }
    ],
    defaultToppings: ['jalapenos'],
    availableToppings: ['extra-cheese', 'jalapenos', 'caramel-onion', 'truffle-drizzle']
  },
  {
    id: 'pasta-alfredo',
    name: 'Creamy Truffle Fettuccine',
    category: 'Artisanal Pasta',
    description: 'Silky parmesan & roasted garlic cream sauce tossed with fresh fettuccine, cracked black pepper & herb pangrattato.',
    price: 369,
    isVeg: true,
    popular: true,
    prepTime: '13 min',
    calories: '640 kcal',
    rating: 4.8,
    modelType: 'pasta',
    modelColor: '#FEF3C7',
    sizes: [
      { name: 'Regular Bowl', priceDelta: 0 },
      { name: 'Sharing Bowl', priceDelta: 150 }
    ],
    defaultToppings: ['fresh-basil', 'mushrooms'],
    availableToppings: ['extra-cheese', 'black-olives', 'fresh-basil', 'sweet-corn', 'mushrooms', 'truffle-drizzle', 'paneer-tikka']
  },
  {
    id: 'pasta-arrabbiata',
    name: 'Spicy Penne Arrabbiata',
    category: 'Artisanal Pasta',
    description: 'Slow-simmered Calabrian chili & heirloom tomato ragù, confit garlic, olives & fresh basil.',
    price: 329,
    isVeg: true,
    popular: false,
    prepTime: '12 min',
    calories: '560 kcal',
    rating: 4.7,
    modelType: 'pasta',
    modelColor: '#EF4444',
    sizes: [
      { name: 'Regular Bowl', priceDelta: 0 },
      { name: 'Sharing Bowl', priceDelta: 140 }
    ],
    defaultToppings: ['black-olives', 'fresh-basil'],
    availableToppings: ['extra-cheese', 'black-olives', 'jalapenos', 'fresh-basil', 'mushrooms', 'paneer-tikka']
  },
  {
    id: 'bowl-mediterranean',
    name: 'Mediterranean Glow Bowl',
    category: 'Fresh Bowls',
    description: 'Warm herb quinoa, roasted chickpeas, avocado, cherry tomatoes, cucumber, hummus & lemon-tahini dressing.',
    price: 319,
    isVeg: true,
    popular: true,
    prepTime: '10 min',
    calories: '480 kcal',
    rating: 4.9,
    modelType: 'bowl',
    modelColor: '#16A34A',
    sizes: [
      { name: 'Regular', priceDelta: 0 },
      { name: 'Protein Boost', priceDelta: 85 }
    ],
    defaultToppings: ['sweet-corn', 'black-olives'],
    availableToppings: ['paneer-tikka', 'black-olives', 'jalapenos', 'sweet-corn', 'caramel-onion', 'truffle-drizzle']
  },
  {
    id: 'starter-truffle-fries',
    name: 'Loaded Parmesan Truffle Fries',
    category: 'Sides & Starters',
    description: 'Crispy skin-on shoestring fries tossed in rosemary sea salt, white truffle oil & aged parmesan snow.',
    price: 219,
    isVeg: true,
    popular: true,
    prepTime: '8 min',
    calories: '420 kcal',
    rating: 4.8,
    modelType: 'fries',
    modelColor: '#F59E0B',
    sizes: [
      { name: 'Regular', priceDelta: 0 },
      { name: 'Bucket', priceDelta: 90 }
    ],
    defaultToppings: ['extra-cheese'],
    availableToppings: ['extra-cheese', 'jalapenos', 'caramel-onion', 'truffle-drizzle']
  },
  {
    id: 'drink-berry-cooler',
    name: 'Sparkling Yuzu & Berry Cooler',
    category: 'Craft Drinks & Desserts',
    description: 'Crushed wild strawberries, Japanese yuzu citrus, muddled mint & sparkling botanical tonic over crystal ice.',
    price: 169,
    isVeg: true,
    popular: false,
    prepTime: '4 min',
    calories: '120 kcal',
    rating: 4.9,
    modelType: 'drink',
    modelColor: '#F43F5E',
    sizes: [
      { name: 'Regular (350ml)', priceDelta: 0 },
      { name: 'Tall Pitcher (600ml)', priceDelta: 80 }
    ],
    defaultToppings: ['fresh-basil'],
    availableToppings: ['fresh-basil']
  },
  {
    id: 'dessert-tiramisu',
    name: 'Classic Espresso Tiramisu',
    category: 'Craft Drinks & Desserts',
    description: 'Mascarpone cloud layered with single-origin espresso-soaked savoiardi & Valrhona cocoa dust.',
    price: 259,
    isVeg: true,
    popular: true,
    prepTime: '5 min',
    calories: '390 kcal',
    rating: 4.9,
    modelType: 'dessert',
    modelColor: '#78350F',
    sizes: [
      { name: 'Single Jar', priceDelta: 0 },
      { name: 'Duo Share', priceDelta: 170 }
    ],
    defaultToppings: [],
    availableToppings: ['truffle-drizzle']
  }
];

function createInitialTables() {
  return Array.from({ length: 10 }, (_, idx) => ({
    id: `table-${idx + 1}`,
    number: idx + 1,
    label: idx < 6 ? `Table ${idx + 1}` : idx < 8 ? `Window ${idx + 1}` : `Patio ${idx + 1}`,
    seats: idx % 3 === 0 ? 6 : 4,
    nfcTagId: `NFC-TBL-${String(idx + 1).padStart(2, '0')}`
  }));
}

function loadStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial = {
      restaurantName: 'Bistro Bloom',
      tagline: 'Wood-Fired Kitchen & Artisan Bar',
      tables: createInitialTables(),
      orders: [],
      reviews: [],
      nextOrderNum: 1001
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    const fallback = {
      restaurantName: 'Bistro Bloom',
      tagline: 'Wood-Fired Kitchen & Artisan Bar',
      tables: createInitialTables(),
      orders: [],
      reviews: [],
      nextOrderNum: 1001
    };
    return fallback;
  }
}

function saveStore(store) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

module.exports = {
  TOPPINGS,
  MENU_ITEMS,
  loadStore,
  saveStore
};
