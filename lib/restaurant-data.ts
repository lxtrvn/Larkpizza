export type NavTab = 'home' | 'menu' | 'friday_fish_fry' | 'order' | 'reservations';

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  priceDisplay: string;
  note?: string;
}

export interface MenuSection {
  category: string;
  tagline: string;
  items: MenuItem[];
}

export const RESTAURANT_INFO = {
  name: "Larkspur Pizzeria & Cafe'",
  shortName: 'Larkspur Pizzeria & Café',
  owners: 'Matthew and Heather Brooks',
  addressLine1: '8815 Spruce Mountain Road',
  addressLine2: 'Larkspur, Colorado 80118',
  fullAddress: '8815 Spruce Mountain Road, Larkspur, Colorado 80118',
  phoneDisplay: '(303) 681-2090',
  phoneHref: 'tel:3036812090',
  email: 'info@larkspurpizza.com',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=8815+Spruce+Mountain+Rd,+Larkspur,+CO+80118',
  toastOrderUrl:
    'https://order.toasttab.com/online/larkspur-pizzaria-cafe-8815-spruce-mountain-rd',
  copyright: '© 2021 by Larkspur Pizzeria and Cafe',
};

export const BUSINESS_HOURS = [
  { day: 'Monday', hours: 'Closed', isClosed: true, isFriday: false },
  { day: 'Tuesday', hours: '3:00 PM – 8:00 PM', isClosed: false, isFriday: false },
  { day: 'Wednesday', hours: '3:00 PM – 8:00 PM', isClosed: false, isFriday: false },
  { day: 'Thursday', hours: '3:00 PM – 8:00 PM', isClosed: false, isFriday: false },
  {
    day: 'Friday',
    hours: '11:00 AM – 9:00 PM',
    note: 'Walleye Fish Fry Night',
    isClosed: false,
    isFriday: true,
  },
  { day: 'Saturday', hours: '11:00 AM – 9:00 PM', isClosed: false, isFriday: false },
  { day: 'Sunday', hours: '11:00 AM – 9:00 PM', isClosed: false, isFriday: false },
];

export const DOORDASH_NEIGHBORHOODS = [
  'Castle Rock',
  'Sageport',
  'Perry Park',
  'Keene Ranch',
  'Bell Mountain Ranch',
];

export const WALLEYE_OPTIONS: MenuItem[] = [
  {
    id: 'ff-dinner',
    name: 'Walleye Dinner',
    desc: 'Served with 6–8 oz. of delicious Walleye breaded in a saltine cracker crumb breading and served with your choice of two sides: garlic Yukon gold mashed potatoes, Minnesota wild rice, homemade coleslaw, or our life-changing green beans. All sides are freshly prepared every week!',
    priceDisplay: '$24.95',
    note: 'Friday Night Only',
  },
  {
    id: 'ff-poboy',
    name: 'Walleye Po Boy',
    desc: 'Served with one pan-fried fillet on a garlic hoagie with lettuce, tomato, and onion and served with a side of kettle chips or one of our delicious side salad options!',
    priceDisplay: '$16.95',
    note: 'Friday Night Only',
  },
];

export const MENU_SECTIONS: MenuSection[] = [
  {
    category: 'Pizza',
    tagline: 'Pizza sizes are 18", 14", and 10". Prices are in that order!',
    items: [
      {
        id: 'pz-mama-mia',
        name: 'Mama Mia',
        desc: 'Pepperoni, ham, sausage, mushroom, black olives, green peppers, tomato, and red onion.',
        priceDisplay: '$26 | $19.50 | $15.50',
      },
      {
        id: 'pz-prime-philly',
        name: 'Prime Time Philly Cheesesteak',
        desc: 'Roasted garlic ranch, shaved prime rib, mushrooms, bell pepper, red onion.',
        priceDisplay: '$26 | $19.50 | $15.50',
      },
      {
        id: 'pz-carnivore',
        name: 'Carnivore',
        desc: 'Pepperoni, ham, sausage, ground beef, bacon.',
        priceDisplay: '$25 | $19 | $15',
      },
      {
        id: 'pz-hawaiian',
        name: 'Classic Hawaiian',
        desc: 'Ham, Pineapple, Red sauce, Mozzarella.',
        priceDisplay: '$21 | $17.50 | $13',
      },
      {
        id: 'pz-pineapple-express',
        name: 'Pineapple Express',
        desc: 'Mango habanero sauce, ham, smoked bacon, mushrooms, red onion, mozzarella.',
        priceDisplay: '$25 | $19 | $15',
      },
      {
        id: 'pz-green-thumb',
        name: 'Green Thumb',
        desc: 'Tomato, mushrooms, black olives, green peppers, red onions, spinach, artichoke hearts.',
        priceDisplay: '$24.50 | $18.50 | $14.50',
      },
      {
        id: 'pz-bbq-cheeseburger',
        name: 'BBQ Bacon Cheeseburger',
        desc: 'BBQ sauce, ground beef, bacon, red onion.',
        priceDisplay: '$23 | $17 | $14',
      },
      {
        id: 'pz-pesto-chicken',
        name: 'Pesto Chicken',
        desc: 'House made pesto, chicken, spinach, mushroom, artichoke heart, feta.',
        priceDisplay: '$25 | $19 | $15',
      },
      {
        id: 'pz-buffalo-ranch',
        name: 'Buffalo Ranch Chicken',
        desc: 'Hot buffalo sauce, chicken, diced tomato, red onion, ranch dressing.',
        priceDisplay: '$24 | $18.50 | $14.50',
      },
      {
        id: 'pz-margherita',
        name: 'Margherita Pizza',
        desc: 'Roasted garlic confit, fresh mozzarella, diced tomatoes, fresh basil, balsamic glaze.',
        priceDisplay: '$23 | $17 | $14',
      },
      {
        id: 'pz-gf',
        name: 'Gluten Free Pizza',
        desc: 'One topping — $13.50. All GF pizzas are $1.50 additional charge.',
        priceDisplay: '$13.50 (+$1.50 GF)',
        note: 'Gluten Free',
      },
      {
        id: 'pz-byo',
        name: 'Create Your Own',
        desc: 'Includes one topping: Pepperoni, sausage, ham, ground beef, bacon, tomato, mushroom, black olive, green pepper, red onion, spinach, feta cheese, artichoke hearts, pineapple, jalapeno, garlic, ricotta, pepperoncini. Each Additional Topping: $0.95 · Premium Toppings (Meatballs and Chicken): $2.50.',
        priceDisplay: '$20 | $16.50 | $12',
      },
    ],
  },
  {
    category: 'Appetizers',
    tagline: 'Starters, wings, garlic breads, and house-made soup.',
    items: [
      {
        id: 'app-crab-cakes',
        name: 'Larkspur Crab Cakes',
        desc: '2 crab cakes served with roasted tomato aioli on the side along with our butternut cranberry pecan salad.',
        priceDisplay: '$18.95',
      },
      {
        id: 'app-antipasto',
        name: 'Antipasto Platter',
        desc: 'Roasted butternut squash, kalamata olives, grape tomato, artichoke, fresh mozzarella, balsamic glaze, garlic bread.',
        priceDisplay: '$14.95',
      },
      {
        id: 'app-bruschetta',
        name: 'Bruschetta',
        desc: 'Diced tomato, chopped garlic, fresh basil and EVOO served with garlic bread.',
        priceDisplay: '$14.50',
      },
      {
        id: 'app-garlic-cheese-bread',
        name: 'Garlic Cheese Bread',
        desc: '',
        priceDisplay: '$12.95',
      },
      {
        id: 'app-parm-knots',
        name: 'Parmesan Garlic Knots',
        desc: '',
        priceDisplay: '$12.95',
      },
      {
        id: 'app-pizza-roll',
        name: 'Pizza Roll',
        desc: 'Meatball, pepperoni, or sausage, mozzarella, ranch, marinara.',
        priceDisplay: '$15.50',
      },
      {
        id: 'app-mozz-sticks',
        name: 'Mozzarella Sticks',
        desc: '',
        priceDisplay: '$13.50',
      },
      {
        id: 'app-tenders',
        name: 'Chicken Tenders',
        desc: '',
        priceDisplay: '$14.50',
      },
      {
        id: 'app-wings',
        name: 'Chicken Wings',
        desc: 'Teriyaki, Honey Barbecue, Fire, Mango Habanero, "Dynamite" Dry Rub.',
        priceDisplay: '10: $15.50 | 20: $28.95',
      },
      {
        id: 'app-soup',
        name: 'Tomato Basil Soup',
        desc: '',
        priceDisplay: 'Cup: $5.50 | Bowl: $8.50',
      },
    ],
  },
  {
    category: 'Salads',
    tagline:
      'Dressing Choices: Ranch, Blue Cheese, Italian, Balsamic Vinaigrette, and Caesar.',
    items: [
      {
        id: 'sal-butternut',
        name: 'Butternut Cranberry Pecan',
        desc: 'Roasted butternut squash, mixed greens, dried cranberries, red onion, bleu cheese crumbles, candied pecans, cider vinaigrette.',
        priceDisplay: '$14.95',
      },
      {
        id: 'sal-caprese',
        name: 'Caprese Salad',
        desc: 'Fresh Mozzarella, Basil, Tomato, balsamic glaze.',
        priceDisplay: '$13.50',
      },
      {
        id: 'sal-italian-chopped',
        name: 'Italian Chopped Salad',
        desc: 'Romaine, Pepperoni, genoa salami, kalamata olives, grape tomatoes, artichoke hearts, mozzarella, and Italian vinaigrette.',
        priceDisplay: '$14.50',
      },
      {
        id: 'sal-house',
        name: 'House Salad',
        desc: 'Romaine, grape tomato, red onion, black olives, choice of dressing.',
        priceDisplay: 'Large: $13.00 | Small: $6.50',
      },
      {
        id: 'sal-greek',
        name: 'Greek Salad',
        desc: 'Spinach, feta, kalamata olives, grape tomato, artichoke hearts, Balsamic Vinaigrette.',
        priceDisplay: 'Large: $13.50 | Small: $6.75',
      },
      {
        id: 'sal-caesar',
        name: 'Caesar Salad',
        desc: 'Romaine, Parmesan, Croutons, Caesar Dressing. Add Chicken: Large +$3 | Small +$2.',
        priceDisplay: 'Large: $13.00 | Small: $6.50',
      },
    ],
  },
  {
    category: 'Calzone',
    tagline: 'Refer to the pizza section for more fillings and combinations.',
    items: [
      {
        id: 'cal-byo',
        name: 'Create Your Own Calzone',
        desc: 'Choice of two fillings, mozzarella, and marinara sauce inside. Additional Fillings: $0.95 · Ricotta: $0.95.',
        priceDisplay: '$13.50',
      },
      {
        id: 'cal-mama-mia',
        name: 'Mama Mia Calzone',
        desc: '',
        priceDisplay: '$15.50',
      },
      {
        id: 'cal-philly',
        name: 'Philly Cheesesteak Calzone',
        desc: '',
        priceDisplay: '$15.50',
      },
      {
        id: 'cal-carnivore',
        name: 'Carnivore Calzone',
        desc: '',
        priceDisplay: '$15.50',
      },
      {
        id: 'cal-green-thumb',
        name: 'Green Thumb Calzone',
        desc: '',
        priceDisplay: '$15.50',
      },
      {
        id: 'cal-buffalo',
        name: 'Buffalo Chicken Ranch Calzone',
        desc: '',
        priceDisplay: '$14.50',
      },
      {
        id: 'cal-bbq',
        name: 'BBQ Bacon Cheeseburger Calzone',
        desc: '',
        priceDisplay: '$14.00',
      },
      {
        id: 'cal-pesto-chicken',
        name: 'Pesto Chicken Calzone',
        desc: '',
        priceDisplay: '$15.95',
      },
      {
        id: 'cal-margherita',
        name: 'Margherita Calzone',
        desc: '',
        priceDisplay: '$13.95',
      },
    ],
  },
  {
    category: 'Italian Style Sandwiches',
    tagline: 'All sandwiches served with a side of potato chips or side salad.',
    items: [
      {
        id: 'san-philly',
        name: '"Prime Time" Philly Cheesesteak',
        desc: 'Sauteed mushroom, peppers, onion, shaved prime rib, creamy white cheese sauce.',
        priceDisplay: '$15.95',
      },
      {
        id: 'san-green-thumb',
        name: 'Green Thumb',
        desc: 'Tomatoes, spinach, red onion, black olives, green peppers, artichoke hearts, provolone, and nut free pesto.',
        priceDisplay: '$13.50',
      },
      {
        id: 'san-hawaiian',
        name: 'Hawaiian',
        desc: 'Ham, pineapple, onion, tomato, provolone, and teriyaki sauce.',
        priceDisplay: '$14.50',
      },
      {
        id: 'san-meatball',
        name: 'Meatball',
        desc: 'Served on a garlic hoagie with provolone and mozzarella cheeses.',
        priceDisplay: '$14.50',
      },
      {
        id: 'san-classic-italian',
        name: 'Classic Italian',
        desc: 'Ham, pepperoni, Salami, provolone, romaine, red onion, tomatoes, pepperoncini and Italian vinaigrette.',
        priceDisplay: '$14.50',
      },
      {
        id: 'san-chicken-caprese',
        name: 'Chicken Caprese',
        desc: 'Seasoned chicken breast, fresh mozzarella, tomato, fresh basil, pesto.',
        priceDisplay: '$13.95',
      },
    ],
  },
  {
    category: 'Pasta',
    tagline:
      'Pasta Sauces: Marinara, Pesto Cream, or Alfredo. All Pastas served with Garlic Bread.',
    items: [
      {
        id: 'pas-gnocchi',
        name: 'Homemade Gnocchi',
        desc: 'House made Yukon Gold Potato gnocchi sauteed with artichoke hearts, black olive, grape tomato in a nut free pesto.',
        priceDisplay: '$16.95',
      },
      {
        id: 'pas-fettuccine-alfredo',
        name: 'Fettucine Alfredo with Spinach',
        desc: 'Fettucine, Spinach, garlic in house made alfredo sauce.',
        priceDisplay: '$15.95',
      },
      {
        id: 'pas-rigatoni-sausage',
        name: 'Rigatoni Sausage',
        desc: 'Rigatoni with mild Italian Sausage and garlic in a tomato cream sauce.',
        priceDisplay: '$15.95',
      },
      {
        id: 'pas-bacon-mac',
        name: 'Bacon Mac & Cheese',
        desc: 'Cavatappi pasta, smoked bacon, onion, grape tomato in a creamy white cheese sauce.',
        priceDisplay: '$14.50',
      },
      {
        id: 'pas-shrimp-scampi',
        name: 'Shrimp Scampi',
        desc: 'Angel hair pasta with sauteed shrimp, garlic, tomato and red onion in a white wine lemon and butter sauce.',
        priceDisplay: '$18.95',
      },
      {
        id: 'pas-lasagna',
        name: 'Homemade Meat Lasagna',
        desc: 'Five layers of sausage, ground meat, cheese, and herbs topped with Marinara.',
        priceDisplay: '$16.95',
      },
      {
        id: 'pas-baked-ziti',
        name: 'Baked Ziti',
        desc: 'Rigatoni, marinara, ricotta cheese, mozzarella, baked.',
        priceDisplay: '$16.00',
      },
      {
        id: 'pas-ravioli',
        name: 'Ravioli',
        desc: 'Cheese ravioli topped with your choice of sauce.',
        priceDisplay: '$13.50',
      },
      {
        id: 'pas-stuffed-shells',
        name: 'Stuffed Shells',
        desc: 'Cheese stuffed pasta shells topped with your choice of sauce.',
        priceDisplay: '$14.95',
      },
      {
        id: 'pas-spaghetti',
        name: 'Spaghetti',
        desc: 'Served with your choice of sauce. Add Meatballs: $2.50 · Add Chicken: $2.50 · Add Shrimp: $3.50.',
        priceDisplay: '$13.00',
      },
    ],
  },
  {
    category: 'Beverages',
    tagline: 'Refreshing fountain drinks, teas, coffee, and milk.',
    items: [
      {
        id: 'bev-soft',
        name: 'Soft Drinks',
        desc: 'Coke, Diet Coke, Sprite, Root Beer, Mr. Pibb, Cherry Coke, Lemonade, Shirley Temple, Unsweetened Iced Tea, Hot Tea, Coffee, Milk, Chocolate Milk.',
        priceDisplay: '$2.95',
      },
    ],
  },
  {
    category: "Kid's Menu",
    tagline: 'Favorites sized just right for kids.',
    items: [
      {
        id: 'kid-spaghetti',
        name: 'Spaghetti',
        desc: 'Add Meatballs: $2.50.',
        priceDisplay: '$5.95',
      },
      {
        id: 'kid-mac',
        name: 'Mac & Cheese',
        desc: 'Add Meatballs: $2.50.',
        priceDisplay: '$6.50',
      },
      {
        id: 'kid-ravioli',
        name: 'Ravioli',
        desc: '',
        priceDisplay: '$5.95',
      },
      {
        id: 'kid-mozz',
        name: 'Mozzarella Sticks',
        desc: '',
        priceDisplay: '$5.95',
      },
      {
        id: 'kid-tenders',
        name: 'Chicken Tenders',
        desc: '',
        priceDisplay: '$5.50',
      },
      {
        id: 'kid-pizza',
        name: '10" Pizza',
        desc: 'Includes one topping.',
        priceDisplay: '$12.00',
      },
    ],
  },
  {
    category: 'Dessert',
    tagline: 'Sweet treats to finish your meal.',
    items: [
      {
        id: 'des-smores',
        name: "S'mores Calzones",
        desc: 'Two small calzones stuffed with marshmallow and chocolate chips and topped with powdered sugar, chocolate sauce, and graham cracker crumbs.',
        priceDisplay: '$8.50',
      },
      {
        id: 'des-cinna-knots',
        name: 'Cinnamon Sugar Knots',
        desc: '',
        priceDisplay: '$8.95',
      },
      {
        id: 'des-choc-cake',
        name: 'Chocolate Cake',
        desc: '',
        priceDisplay: '$6.95',
      },
      {
        id: 'des-flourless-choc',
        name: 'Flourless Chocolate Cake',
        desc: '',
        priceDisplay: '$6.95',
      },
      {
        id: 'des-cheesecake',
        name: 'New York Style Cheesecake',
        desc: '',
        priceDisplay: '$6.50',
      },
      {
        id: 'des-limoncello',
        name: 'Limoncello Cake',
        desc: '',
        priceDisplay: '$5.95',
      },
      {
        id: 'des-apple-crisp',
        name: "Heather's Apple Crisp",
        desc: '',
        priceDisplay: '$5.95 | Ala Mode: $6.95',
      },
      {
        id: 'des-ice-cream',
        name: 'Premium Vanilla Ice Cream',
        desc: '',
        priceDisplay: '1 Scoop: $2.00 | 2 Scoops: $3.00',
      },
    ],
  },
  {
    category: 'Beer & Wine',
    tagline: 'Draft craft beer, bottled favorites, and curated red & white wines.',
    items: [
      {
        id: 'bw-craft-beer',
        name: 'Craft Beer (Draft)',
        desc: '16 oz Glass ($6.50) · 48 oz Pitcher ($16.95) · 64 oz Pitcher ($21.00).',
        priceDisplay: '$6.50 | $16.95 | $21.00',
        note: 'Beer',
      },
      {
        id: 'bw-bottled-beer',
        name: 'Bottled Beer',
        desc: 'Michelob Ultra, Budweiser, Bud Light.',
        priceDisplay: '$3.50',
        note: 'Beer',
      },
      {
        id: 'bw-house-wine',
        name: 'House Wine (Chardonnay & Cabernet)',
        desc: 'Served by the glass.',
        priceDisplay: '$5.50 / glass',
        note: 'House Wine',
      },
      {
        id: 'bw-sauv-blanc',
        name: 'Westside Crossing Sauvignon Blanc, CA',
        desc: 'Stone Fruit, Kiwi, Balanced Acidity.',
        priceDisplay: '$11 | $38.50',
        note: 'White Wine',
      },
      {
        id: 'bw-pinot-grigio',
        name: 'Palazzo Pinot Grigio, Italy',
        desc: 'Pear, Lime Zest, Crisp, Lively Acidity.',
        priceDisplay: '$7.50 | $23',
        note: 'White Wine',
      },
      {
        id: 'bw-moscato',
        name: 'La Famiglia Moscato, CA',
        desc: 'Apricots, Peaches, Soft Floral Sweetness, Delightful.',
        priceDisplay: '$6.50 | $20',
        note: 'White Wine',
      },
      {
        id: 'bw-chianti',
        name: 'Torrigiani Chianti, Italy',
        desc: 'Raspberry, Tart Cherries, Floral, Fine Tannins, Bright Acidity.',
        priceDisplay: '$7.75 | $25',
        note: 'Red Wine',
      },
      {
        id: 'bw-red-blend',
        name: 'Les Esperon Red Blend, France',
        desc: 'Bright and fruity on both the nose and palate.',
        priceDisplay: '$9 | $36',
        note: 'Red Wine',
      },
      {
        id: 'bw-malbec',
        name: 'Colterris Malbec, CO',
        desc: 'Red Fruit, White Pepper, Subtle Tannins, Vibrant Acidity.',
        priceDisplay: '$11 | $40',
        note: 'Red Wine',
      },
    ],
  },
];
