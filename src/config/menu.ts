export type MenuCategory =
  | 'Starters'
  | 'Biryanis & Rice'
  | 'Bangladeshi Classics'
  | 'Indian Curries'
  | 'Tandoor & Breads'
  | 'Desserts & Drinks';

export interface MenuItem {
  id: string;
  name: string;
  banglaName?: string;
  category: MenuCategory;
  price: number; // BDT
  description: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  spiceLevel?: 1 | 2 | 3;
  isChefSpecial?: boolean;
  servingNote?: string;
  image?: string;
  imageAlt?: string;
}

export const MENU_IMAGES = {
  hero: '/src/assets/images/hero_spice_feast_1798817010652.jpg',
  diningRoom: '/src/assets/images/dining_room_heritage_1798817012443.jpg',
  kacchi: '/src/assets/images/kacchi_biryani_special_1798817012405.jpg',
  butterChicken: '/src/assets/images/butter_chicken_naan_1798817012316.jpg',
  shorsheIlish: '/src/assets/images/hilsa_mustard_curry_1798817013333.jpg',
  kebabPlatter: '/src/assets/images/kebabs_tandoori_platter_1798817012830.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Biryanis & Rice',
  'Bangladeshi Classics',
  'Indian Curries',
  'Tandoor & Breads',
  'Desserts & Drinks',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters (5)
  {
    id: 'starter-shingara',
    name: 'Old Dhaka Lamb Shingara',
    category: 'Starters',
    price: 260,
    description:
      'Flaky spiced pastry pockets filled with minced lamb, cubed potato, toasted cumin, and fresh coriander. Served with tamarind chutney.',
    isSpicy: true,
    spiceLevel: 1,
    servingNote: '4 pieces',
  },
  {
    id: 'starter-onion-bhaji',
    name: 'Crispy Red Onion & Lentil Piaju',
    category: 'Starters',
    price: 220,
    description:
      'Hand-ground red lentils folded with sliced shallots, green chili, and nigella seeds, fried until deeply crisp.',
    isVegetarian: true,
    isSpicy: true,
    spiceLevel: 1,
    servingNote: '6 pieces',
  },
  {
    id: 'starter-paneer-tikka',
    name: 'Charred Malai Paneer Tikka',
    category: 'Starters',
    price: 480,
    description:
      'House-pressed cottage cheese marinated in hung yogurt, cardamom, and saffron, roasted over hardwood charcoal.',
    isVegetarian: true,
    servingNote: '6 skewers',
  },
  {
    id: 'starter-shami-kebab',
    name: 'Heritage Beef Shami Kebab',
    category: 'Starters',
    price: 420,
    description:
      'Slow-simmered minced beef and yellow split peas pounded with whole warm spices, stuffed with fresh mint and green chili.',
    isSpicy: true,
    spiceLevel: 2,
    servingNote: '4 patties',
  },
  {
    id: 'starter-papad-basket',
    name: 'Roasted Papad & House Chutneys',
    category: 'Starters',
    price: 180,
    description:
      'Crisp lentil wafers accompanied by raw mango relish, roasted tomato bharta, and emerald mint-coriander chutney.',
    isVegetarian: true,
    servingNote: 'For the table',
  },

  // Biryanis & Rice (5)
  {
    id: 'biryani-kacchi',
    name: 'Old Dhaka Mutton Kacchi Biryani',
    banglaName: 'কাচ্চি বিরিয়ানি',
    category: 'Biryanis & Rice',
    price: 890,
    description:
      'Our signature weekend handi. Bone-in goat marinated overnight in yogurt and mace, sealed beneath saffron-streaked basmati rice, golden potato, and crispy birista.',
    isSpicy: true,
    spiceLevel: 2,
    isChefSpecial: true,
    servingNote: 'Serves 1–2',
    image: MENU_IMAGES.kacchi,
    imageAlt: 'Old Dhaka Mutton Kacchi Biryani in a hammered copper handi with golden potato and saffron rice',
  },
  {
    id: 'biryani-morog-polao',
    name: 'Royal Morog Polao',
    category: 'Biryanis & Rice',
    price: 620,
    description:
      'Aromatic chinigura rice cooked in ghee and kewra water with tender quarter chicken, caramelized shallots, and roasted cashews.',
    servingNote: 'Serves 1',
  },
  {
    id: 'biryani-tehari',
    name: 'Mustard Oil Beef Tehari',
    category: 'Biryanis & Rice',
    price: 540,
    description:
      'Fragrant short-grain rice steamed with bite-sized spiced beef, whole green chilies, and pure cold-pressed mustard oil.',
    isSpicy: true,
    spiceLevel: 2,
    servingNote: 'Serves 1',
  },
  {
    id: 'biryani-subz-dum',
    name: 'Saffron Vegetable Dum Biryani',
    category: 'Biryanis & Rice',
    price: 490,
    description:
      'Seasonal market vegetables, jackfruit, and paneer slow-cooked under dough seal with rosewater, mint, and browned onions.',
    isVegetarian: true,
    servingNote: 'Serves 1–2',
  },
  {
    id: 'rice-chinigura',
    name: 'Steamed Dinajpur Chinigura Rice',
    category: 'Biryanis & Rice',
    price: 160,
    description:
      'Naturally fragrant Bangladeshi short-grain white rice steamed light and fluffy to pair with mustard curries and dals.',
    isVegetarian: true,
    servingNote: 'Bowl',
  },

  // Bangladeshi Classics (5)
  {
    id: 'bd-shorshe-ilish',
    name: 'Shorshe Ilish',
    banglaName: 'সরষে ইলিশ',
    category: 'Bangladeshi Classics',
    price: 980,
    description:
      'Padma-style Hilsa fish steaks gently poached in a freshly ground yellow and black mustard emulsion, finished with green chilies and raw mustard oil.',
    isSpicy: true,
    spiceLevel: 2,
    isChefSpecial: true,
    servingNote: '2 steaks',
    image: MENU_IMAGES.shorsheIlish,
    imageAlt: 'Traditional Bengali Shorshe Ilish fish curry in golden mustard gravy beside steamed rice',
  },
  {
    id: 'bd-kala-bhuna',
    name: 'Chattogram Beef Kala Bhuna',
    category: 'Bangladeshi Classics',
    price: 760,
    description:
      'Deeply caramelized slow-braised beef seared with eighteen roasted spices, crushed garlic, and crispy dry red chilies until dark and velvety.',
    isSpicy: true,
    spiceLevel: 3,
    servingNote: 'Serves 2',
  },
  {
    id: 'bd-chingri-malai',
    name: 'Bagda Chingri Malai Curry',
    category: 'Bangladeshi Classics',
    price: 920,
    description:
      'Jumbo tiger prawns simmered in sweet freshly pressed coconut milk, whole green cardamom, cinnamon bark, and golden ghee.',
    servingNote: 'Serves 2',
  },
  {
    id: 'bd-bharta-platter',
    name: 'Heritage Bharta Trio',
    category: 'Bangladeshi Classics',
    price: 340,
    description:
      'Hand-mashed charred eggplant, smoky potato with fried chilies, and roasted garlic lentil bharta finished in pungent mustard oil.',
    isVegetarian: true,
    isSpicy: true,
    spiceLevel: 2,
    servingNote: '3 bowls',
  },
  {
    id: 'bd-mug-dal',
    name: 'Roasted Moong Dal with Ghee',
    category: 'Bangladeshi Classics',
    price: 280,
    description:
      'Dry-toasted golden moong lentils simmered with bay leaf, turmeric, and ginger, tempered with browned cumin and clarified butter.',
    isVegetarian: true,
    servingNote: 'Serves 2',
  },

  // Indian Curries (5)
  {
    id: 'in-butter-chicken',
    name: 'Old Delhi Murgh Makhani',
    category: 'Indian Curries',
    price: 680,
    description:
      'Char-grilled chicken thighs folded into a silky heirloom tomato and cashew butter gravy scented with crushed kasuri methi.',
    isChefSpecial: true,
    servingNote: 'Serves 2',
    image: MENU_IMAGES.butterChicken,
    imageAlt: 'Creamy Butter Chicken Murgh Makhani with blistered garlic naan and mint chutney',
  },
  {
    id: 'in-rogan-josh',
    name: 'Kashmiri Lamb Rogan Josh',
    category: 'Indian Curries',
    price: 840,
    description:
      'Tender lamb shoulder braised slowly with Kashmiri chili, dry ginger, fennel powder, and aromatic yogurt gravy.',
    isSpicy: true,
    spiceLevel: 2,
    servingNote: 'Serves 2',
  },
  {
    id: 'in-dal-makhani',
    name: '24-Hour Charcoal Dal Makhani',
    category: 'Indian Curries',
    price: 460,
    description:
      'Whole black urad lentils simmered overnight over fading tandoor embers with vine tomatoes, cultured butter, and cream.',
    isVegetarian: true,
    servingNote: 'Serves 2',
  },
  {
    id: 'in-palak-paneer',
    name: 'Smoked Garlic Palak Paneer',
    category: 'Indian Curries',
    price: 520,
    description:
      'Freshly wilted baby spinach puréed with roasted cumin and cream, topped with warm house-made paneer cubes.',
    isVegetarian: true,
    servingNote: 'Serves 2',
  },
  {
    id: 'in-chana-masala',
    name: 'Amritsari Spiced Chana Masala',
    category: 'Indian Curries',
    price: 390,
    description:
      'Chickpeas steeped with black tea, dried mango powder, and crushed pomegranate seeds for a deep tangy warmth.',
    isVegetarian: true,
    isSpicy: true,
    spiceLevel: 2,
    servingNote: 'Serves 2',
  },

  // Tandoor & Breads (4)
  {
    id: 'tandoor-royal-platter',
    name: 'Royal Charcoal Kebab Platter',
    category: 'Tandoor & Breads',
    price: 1450,
    description:
      'A sharing feast from the clay oven: chicken tikka skewers, juicy mutton seekh kebabs, and charred lamb chops served with pickled onions and mint chutney.',
    isSpicy: true,
    spiceLevel: 2,
    isChefSpecial: true,
    servingNote: 'Serves 3–4',
    image: MENU_IMAGES.kebabPlatter,
    imageAlt: 'Charcoal-grilled kebab platter with chicken tikka, mutton seekh kebabs, lamb chops, and mint chutney',
  },
  {
    id: 'bread-garlic-naan',
    name: 'Blistered Garlic Butter Naan',
    category: 'Tandoor & Breads',
    price: 130,
    description:
      'Hand-stretched leavened dough baked inside our clay tandoor, brushed generously with roasted garlic ghee and fresh cilantro.',
    isVegetarian: true,
    servingNote: '1 piece',
  },
  {
    id: 'bread-laccha-paratha',
    name: 'Flaky Whole-Wheat Laccha Paratha',
    category: 'Tandoor & Breads',
    price: 120,
    description:
      'Multi-layered golden flatbread brushed with ghee and griddled until delicate and crisp around the edges.',
    isVegetarian: true,
    servingNote: '1 piece',
  },
  {
    id: 'bread-keema-kulcha',
    name: 'Spiced Mutton Keema Kulcha',
    category: 'Tandoor & Breads',
    price: 240,
    description:
      'Soft tandoori flatbread stuffed with herb-scented minced mutton, toasted coriander seed, and green chili.',
    isSpicy: true,
    spiceLevel: 1,
    servingNote: '1 piece',
  },

  // Desserts & Drinks (4)
  {
    id: 'dessert-firni',
    name: 'Clay-Pot Saffron Firni',
    category: 'Desserts & Drinks',
    price: 240,
    description:
      'Slow-reduced milk and crushed fragrant rice set chilled inside unglazed terracotta cups with pistachios and rose petals.',
    isVegetarian: true,
    servingNote: 'Chilled pot',
  },
  {
    id: 'dessert-shahi-tukda',
    name: 'Cardamom Shahi Tukda',
    category: 'Desserts & Drinks',
    price: 290,
    description:
      'Ghee-toasted brioche soaked in warm saffron syrup and layered beneath thick cardamom rabri and toasted almonds.',
    isVegetarian: true,
    servingNote: '2 slices',
  },
  {
    id: 'drink-borhani',
    name: 'Traditional Dhaka Borhani',
    category: 'Desserts & Drinks',
    price: 170,
    description:
      'House-spiced tangy yogurt drink blended with fresh mint, green chili, roasted cumin, and black salt. The classic companion to Kacchi.',
    isVegetarian: true,
    isSpicy: true,
    spiceLevel: 1,
    servingNote: '300 ml glass',
  },
  {
    id: 'drink-mango-lassi',
    name: 'Rajshahi Mango Lassi',
    category: 'Desserts & Drinks',
    price: 220,
    description:
      'Silky churned yogurt blended with ripe sweet mango pulp, a pinch of green cardamom, and crushed ice.',
    isVegetarian: true,
    servingNote: '300 ml glass',
  },
];
