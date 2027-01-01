export type MenuCategory =
  | 'Starters'
  | 'Biryanis & Rice'
  | 'Bangladeshi Classics'
  | 'Indian Curries'
  | 'Tandoor & Breads'
  | 'Desserts & Drinks';

export interface ResponsiveImage {
  src: string; // desktop WebP (<150 KB)
  mobileSrc: string; // phone WebP (<=640px)
}

export interface TasteProfile {
  richness: 1 | 2 | 3 | 4 | 5;
  aroma: 1 | 2 | 3 | 4 | 5;
  tang: 1 | 2 | 3 | 4 | 5;
  heat: 0 | 1 | 2 | 3 | 4 | 5;
}

export type PlateTone = 'emerald' | 'amber' | 'terracotta' | 'clay' | 'brass';

export interface MenuItem {
  id: string;
  name: string;
  banglaName?: string;
  category: MenuCategory;
  price: number; // BDT
  description: string;
  story: string;
  whyChoose: string;
  tasteProfile: TasteProfile;
  bestCombo: string[]; // 2–3 matching dish IDs
  plateTone: PlateTone;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  spiceLevel?: 1 | 2 | 3;
  isChefSpecial?: boolean;
  isPopular?: boolean;
  servingNote: string;
  image?: string;
  mobileImage?: string;
  imageAlt?: string;
}

const img = (slug: string): ResponsiveImage => ({
  src: `/src/assets/images/${slug}.webp`,
  mobileSrc: `/src/assets/images/${slug}-sm.webp`,
});

export const SITE_IMAGES = {
  heroFeast: img('hero-spice-feast'),
  courtyard: img('courtyard-lanterns'),
  diningRoom: img('dining-room'),
  kacchi: img('kacchi-biryani'),
  butterChicken: img('butter-chicken'),
  shorsheIlish: img('shorshe-ilish'),
  kebabPlatter: img('kebab-platter'),
  kalaBhuna: img('kala-bhuna'),
  chingriMalai: img('chingri-malai'),
  dalMakhani: img('dal-makhani'),
  paneerTikka: img('paneer-tikka'),
  saffronFirni: img('saffron-firni'),
  lambShingara: img('lamb-shingara'),
  morogPolao: img('morog-polao'),
  roganJosh: img('rogan-josh'),
  palakPaneer: img('palak-paneer'),
  garlicNaan: img('garlic-naan'),
  mangoLassi: img('mango-lassi'),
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
  // STARTERS (5)
  {
    id: 'starter-paneer-tikka',
    name: 'Charred Malai Paneer Tikka',
    category: 'Starters',
    price: 480,
    description:
      'House-pressed cottage cheese marinated in hung yogurt, cardamom, and saffron, roasted over hardwood charcoal with peppers and red onion.',
    story:
      'Derived from northern Indian tandoori roasting techniques, paneer tikka pairs dairy set fresh in-house with the gentle smoke of live clay-oven charcoal so the edges blister while the center stays pillowy.',
    whyChoose:
      'A satisfying meatless starter with mild cardamom warmth and bright mint chutney that wakes up the palate before heavier curries.',
    tasteProfile: { richness: 4, aroma: 4, tang: 3, heat: 1 },
    bestCombo: ['in-dal-makhani', 'bread-garlic-naan', 'drink-mango-lassi'],
    plateTone: 'amber',
    isVegetarian: true,
    isPopular: true,
    servingNote: '6 skewers',
    image: SITE_IMAGES.paneerTikka.src,
    mobileImage: SITE_IMAGES.paneerTikka.mobileSrc,
    imageAlt: 'Charred Malai Paneer Tikka skewers with roasted peppers, lime, and emerald mint chutney',
  },
  {
    id: 'starter-shingara',
    name: 'Old Dhaka Lamb Shingara',
    banglaName: 'সিঙ্গারা',
    category: 'Starters',
    price: 260,
    description:
      'Flaky spiced pastry pockets filled with minced lamb, cubed potato, toasted cumin, and fresh coriander. Served with tamarind chutney.',
    story:
      'A staple of Bengal’s afternoon adda and tea stalls, the shingara is folded thicker and crisper than northern samosas, traditionally enclosing savory cubed potato and whole spices.',
    whyChoose:
      'Crisp, handheld, and easy to pass around the table while waiting for biryanis or tandoor platters.',
    tasteProfile: { richness: 3, aroma: 4, tang: 3, heat: 2 },
    bestCombo: ['biryani-kacchi', 'drink-borhani'],
    plateTone: 'brass',
    isSpicy: true,
    spiceLevel: 1,
    servingNote: '4 pieces',
    image: SITE_IMAGES.lambShingara.src,
    mobileImage: SITE_IMAGES.lambShingara.mobileSrc,
    imageAlt: 'Golden flaky Old Dhaka Lamb Shingara pastry pockets with tamarind chutney and fresh cilantro',
  },
  {
    id: 'starter-onion-bhaji',
    name: 'Crispy Red Onion & Lentil Piaju',
    banglaName: 'পেঁয়াজু',
    category: 'Starters',
    price: 220,
    description:
      'Hand-ground red lentils folded with sliced shallots, green chili, and nigella seeds, fried until deeply crisp.',
    story:
      'In Bangladesh, piaju is anchored by coarse masoor dal rather than chickpea flour, creating a nutty crunch tied closely to monsoon evenings and family iftar spreads.',
    whyChoose:
      'Light, crunchy, and completely plant-based with fresh green chili lift and aromatic kalonji seeds.',
    tasteProfile: { richness: 2, aroma: 3, tang: 2, heat: 2 },
    bestCombo: ['bd-mug-dal', 'bd-bharta-platter'],
    plateTone: 'terracotta',
    isVegetarian: true,
    isSpicy: true,
    spiceLevel: 1,
    servingNote: '6 pieces',
  },
  {
    id: 'starter-shami-kebab',
    name: 'Heritage Beef Shami Kebab',
    banglaName: 'শামি কাবাব',
    category: 'Starters',
    price: 420,
    description:
      'Slow-simmered minced beef and yellow split peas pounded with whole warm spices, stuffed with fresh mint and green chili.',
    story:
      'Classic Mughal-era shami kebabs travel across Old Dhaka wedding feasts and family polao dinners, valued for their delicate, melt-on-the-tongue texture.',
    whyChoose:
      'Savory, deeply spiced, and crisp on the outside without feeling heavy—ideal alongside fragrant rice.',
    tasteProfile: { richness: 4, aroma: 5, tang: 2, heat: 3 },
    bestCombo: ['biryani-morog-polao', 'drink-borhani'],
    plateTone: 'clay',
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
    story:
      'Open-flame roasted papadum brings gentle crunch and black-pepper warmth alongside sweet, sour, and herbaceous chutneys prepared fresh every morning.',
    whyChoose:
      'Effortless table opener that lets everyone nibble while deciding on main courses.',
    tasteProfile: { richness: 1, aroma: 3, tang: 4, heat: 1 },
    bestCombo: ['in-butter-chicken', 'bread-garlic-naan'],
    plateTone: 'emerald',
    isVegetarian: true,
    servingNote: 'For the table',
  },

  // BIRYANIS & RICE (5)
  {
    id: 'biryani-kacchi',
    name: 'Old Dhaka Mutton Kacchi Biryani',
    banglaName: 'কাচ্চি বিরিয়ানি',
    category: 'Biryanis & Rice',
    price: 890,
    description:
      'Our signature weekend handi. Bone-in goat marinated overnight in yogurt and mace, sealed beneath saffron-streaked basmati rice, golden potato, and crispy birista.',
    story:
      'Kacchi literally means “raw”: marinated goat and par-boiled fragrant rice are layered together raw inside a heavy copper handi, sealed with dough, and steamed slowly in their own juices. In Dhaka, adding golden potato completes the unmistakable celebratory signature.',
    whyChoose:
      'Deeply aromatic, generous enough to share, and balanced with tender potato and sweet fried shallots against warm mace and cardamom.',
    tasteProfile: { richness: 5, aroma: 5, tang: 2, heat: 2 },
    bestCombo: ['drink-borhani', 'starter-shami-kebab', 'dessert-firni'],
    plateTone: 'brass',
    isSpicy: true,
    spiceLevel: 2,
    isChefSpecial: true,
    isPopular: true,
    servingNote: 'Serves 1–2',
    image: SITE_IMAGES.kacchi.src,
    mobileImage: SITE_IMAGES.kacchi.mobileSrc,
    imageAlt: 'Old Dhaka Mutton Kacchi Biryani in a hammered copper handi with golden potato and saffron rice',
  },
  {
    id: 'biryani-morog-polao',
    name: 'Royal Morog Polao',
    banglaName: 'মোরগ পোলাও',
    category: 'Biryanis & Rice',
    price: 620,
    description:
      'Aromatic chinigura rice cooked in ghee and kewra water with tender quarter chicken, caramelized shallots, and roasted cashews.',
    story:
      'Beloved at Dhaka family gatherings and festive lunches, morog polao leans gently floral and nutty rather than fiery, highlighting Bangladeshi short-grain chinigura rice steeped in chicken stock and warm ghee.',
    whyChoose:
      'Mild enough for children and grandparents alike while still feeling celebratory and fragrant.',
    tasteProfile: { richness: 4, aroma: 5, tang: 1, heat: 1 },
    bestCombo: ['starter-shami-kebab', 'drink-borhani', 'dessert-firni'],
    plateTone: 'amber',
    isPopular: true,
    servingNote: 'Serves 1',
    image: SITE_IMAGES.morogPolao.src,
    mobileImage: SITE_IMAGES.morogPolao.mobileSrc,
    imageAlt: 'Royal Bangladeshi Morog Polao on a brass platter with tender braised chicken, cashews, and crispy shallots',
  },
  {
    id: 'biryani-tehari',
    name: 'Mustard Oil Beef Tehari',
    banglaName: 'তেহারি',
    category: 'Biryanis & Rice',
    price: 540,
    description:
      'Fragrant short-grain rice steamed with bite-sized spiced beef, whole green chilies, and pure cold-pressed mustard oil.',
    story:
      'Unique to Old Dhaka’s everyday culinary identity, tehari swaps ghee for sharp golden mustard oil and cuts beef into small morsels so every spoonful carries rice, meat, and bright green-chili perfume.',
    whyChoose:
      'Punchier and lighter than heavy kacchi—ideal for a bold lunch or weeknight dinner craving.',
    tasteProfile: { richness: 3, aroma: 5, tang: 3, heat: 3 },
    bestCombo: ['drink-borhani', 'bd-bharta-platter'],
    plateTone: 'terracotta',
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
    story:
      'Using the same sealed-pot dum cooking tradition as meat biryanis, young jackfruit mimics slow-braised tenderness while soaking up whole cinnamon, clove, and saffron steam.',
    whyChoose:
      'A complete vegetarian centerpiece that delivers full biryani aroma and celebratory presentation.',
    tasteProfile: { richness: 3, aroma: 5, tang: 2, heat: 1 },
    bestCombo: ['starter-paneer-tikka', 'drink-mango-lassi'],
    plateTone: 'emerald',
    isVegetarian: true,
    servingNote: 'Serves 1–2',
  },
  {
    id: 'rice-chinigura',
    name: 'Steamed Dinajpur Chinigura Rice',
    banglaName: 'চিনিগুঁড়া ভাত',
    category: 'Biryanis & Rice',
    price: 160,
    description:
      'Naturally fragrant Bangladeshi short-grain white rice steamed light and fluffy to pair with mustard curries and dals.',
    story:
      'Grown in the fertile northern plains of Dinajpur, chinigura pearls carry a delicate floral aroma even when simply steamed with pure water.',
    whyChoose:
      'The classic clean canvas for soaking up glossy mustard gravy, bharta, and slow-cooked lentils.',
    tasteProfile: { richness: 1, aroma: 4, tang: 1, heat: 0 },
    bestCombo: ['bd-shorshe-ilish', 'bd-mug-dal'],
    plateTone: 'clay',
    isVegetarian: true,
    servingNote: 'Bowl',
  },

  // BANGLADESHI CLASSICS (5)
  {
    id: 'bd-shorshe-ilish',
    name: 'Shorshe Ilish',
    banglaName: 'সরষে ইলিশ',
    category: 'Bangladeshi Classics',
    price: 980,
    description:
      'Padma-style Hilsa fish steaks gently poached in a freshly ground yellow and black mustard emulsion, finished with green chilies and raw mustard oil.',
    story:
      'Hilsa is Bangladesh’s prized river fish, cherished for its rich silver flesh. Stone-grinding yellow and black mustard seeds together yields a pungent, velvety sauce that clings to each steak when finished with a final spoon of raw mustard oil.',
    whyChoose:
      'Unmistakably Bengali—sharp mustard perfume balanced naturally by the buttery richness of fresh Hilsa.',
    tasteProfile: { richness: 4, aroma: 5, tang: 4, heat: 3 },
    bestCombo: ['rice-chinigura', 'bd-bharta-platter', 'bd-mug-dal'],
    plateTone: 'amber',
    isSpicy: true,
    spiceLevel: 2,
    isChefSpecial: true,
    servingNote: '2 steaks',
    image: SITE_IMAGES.shorsheIlish.src,
    mobileImage: SITE_IMAGES.shorsheIlish.mobileSrc,
    imageAlt: 'Traditional Bengali Shorshe Ilish fish curry in golden mustard gravy beside steamed rice',
  },
  {
    id: 'bd-kala-bhuna',
    name: 'Chattogram Beef Kala Bhuna',
    banglaName: 'কালা ভুনা',
    category: 'Bangladeshi Classics',
    price: 760,
    description:
      'Deeply caramelized slow-braised beef seared with eighteen roasted spices, crushed garlic, and crispy dry red chilies until dark and velvety.',
    story:
      'Originating in Bangladesh’s port city of Chattogram, kala bhuna gets its deep mahogany color not from soy or burnt sugar, but from patiently slow-cooking onions and whole roasted spices over many hours until rich and concentrated.',
    whyChoose:
      'Intense savory depth with a clean peppery finish—a standout match for flaky paratha or hot rice.',
    tasteProfile: { richness: 5, aroma: 5, tang: 2, heat: 4 },
    bestCombo: ['bread-laccha-paratha', 'rice-chinigura', 'drink-borhani'],
    plateTone: 'clay',
    isSpicy: true,
    spiceLevel: 3,
    isPopular: true,
    servingNote: 'Serves 2',
    image: SITE_IMAGES.kalaBhuna.src,
    mobileImage: SITE_IMAGES.kalaBhuna.mobileSrc,
    imageAlt: 'Chattogram Beef Kala Bhuna in a dark cast-iron bowl with crispy shallots, red chilies, and ginger juliennes',
  },
  {
    id: 'bd-chingri-malai',
    name: 'Bagda Chingri Malai Curry',
    banglaName: 'চিংড়ি মালাইকারি',
    category: 'Bangladeshi Classics',
    price: 920,
    description:
      'Jumbo tiger prawns simmered in sweet freshly pressed coconut milk, whole green cardamom, cinnamon bark, and golden ghee.',
    story:
      'A celebrated coastal Bengali curry balancing delicate brackish-water tiger prawns with smooth coconut cream and whole fragrant spices rather than heavy heat.',
    whyChoose:
      'Silky, gently sweet, and elegant—loved by diners who prefer aromatic spice over chili fire.',
    tasteProfile: { richness: 4, aroma: 5, tang: 1, heat: 1 },
    bestCombo: ['rice-chinigura', 'bd-mug-dal'],
    plateTone: 'brass',
    isPopular: true,
    servingNote: 'Serves 2',
    image: SITE_IMAGES.chingriMalai.src,
    mobileImage: SITE_IMAGES.chingriMalai.mobileSrc,
    imageAlt: 'Bagda Chingri Malai Curry with jumbo tiger prawns in golden saffron-coconut cream sauce',
  },
  {
    id: 'bd-bharta-platter',
    name: 'Heritage Bharta Trio',
    banglaName: 'ভর্তা প্ল্যাটার',
    category: 'Bangladeshi Classics',
    price: 340,
    description:
      'Hand-mashed charred eggplant, smoky potato with fried chilies, and roasted garlic lentil bharta finished in pungent mustard oil.',
    story:
      'Bharta captures the soul of everyday Bangladeshi home cooking: ingredients are roasted over open flame until smoky, then mashed by hand with raw shallots, toasted red chili, and bright mustard oil.',
    whyChoose:
      'A vivid mix of smoky, tangy, and spicy bites meant to be scooped straight over steamed rice.',
    tasteProfile: { richness: 2, aroma: 4, tang: 4, heat: 3 },
    bestCombo: ['rice-chinigura', 'bd-mug-dal'],
    plateTone: 'terracotta',
    isVegetarian: true,
    isSpicy: true,
    spiceLevel: 2,
    servingNote: '3 bowls',
  },
  {
    id: 'bd-mug-dal',
    name: 'Roasted Moong Dal with Ghee',
    banglaName: 'ভাজা মুগ ডাল',
    category: 'Bangladeshi Classics',
    price: 280,
    description:
      'Dry-toasted golden moong lentils simmered with bay leaf, turmeric, and ginger, tempered with browned cumin and clarified butter.',
    story:
      'Toasting yellow moong beans before boiling unlocks a warm, nutty perfume unique to Bengali kitchens, finished with a crackling tempering of whole cumin and ghee.',
    whyChoose:
      'Comforting, balanced, and gentle on the stomach—ties together any multi-dish family spread.',
    tasteProfile: { richness: 3, aroma: 4, tang: 1, heat: 0 },
    bestCombo: ['rice-chinigura', 'bd-shorshe-ilish'],
    plateTone: 'amber',
    isVegetarian: true,
    servingNote: 'Serves 2',
  },

  // INDIAN CURRIES (5)
  {
    id: 'in-butter-chicken',
    name: 'Old Delhi Murgh Makhani',
    category: 'Indian Curries',
    price: 680,
    description:
      'Char-grilled chicken thighs folded into a silky heirloom tomato and cashew butter gravy scented with crushed kasuri methi.',
    story:
      'Created in mid-20th-century Delhi kitchens to rescue leftover tandoori chicken inside a bright tomato-and-butter sauce, this version balances slow-simmered tomatoes with smoky grilled chicken and dried fenugreek leaf.',
    whyChoose:
      'Crowd-pleasing, velvety, and mild—the dependable anchor alongside garlic butter naan.',
    tasteProfile: { richness: 5, aroma: 4, tang: 3, heat: 1 },
    bestCombo: ['bread-garlic-naan', 'starter-papad-basket', 'drink-mango-lassi'],
    plateTone: 'terracotta',
    isChefSpecial: true,
    isPopular: true,
    servingNote: 'Serves 2',
    image: SITE_IMAGES.butterChicken.src,
    mobileImage: SITE_IMAGES.butterChicken.mobileSrc,
    imageAlt: 'Creamy Butter Chicken Murgh Makhani with blistered garlic naan and mint chutney',
  },
  {
    id: 'in-dal-makhani',
    name: '24-Hour Charcoal Dal Makhani',
    category: 'Indian Curries',
    price: 460,
    description:
      'Whole black urad lentils simmered overnight over fading tandoor embers with vine tomatoes, cultured butter, and cream.',
    story:
      'True dal makhani relies on time rather than shortcuts: whole black lentils break down slowly atop cooling overnight coals, creating natural silkiness enriched gently with butter and fresh ginger.',
    whyChoose:
      'Rich enough to stand as the main event for vegetarian guests, pairing seamlessly with flaky laccha paratha.',
    tasteProfile: { richness: 5, aroma: 4, tang: 2, heat: 1 },
    bestCombo: ['bread-laccha-paratha', 'starter-paneer-tikka', 'drink-mango-lassi'],
    plateTone: 'clay',
    isVegetarian: true,
    isPopular: true,
    servingNote: 'Serves 2',
    image: SITE_IMAGES.dalMakhani.src,
    mobileImage: SITE_IMAGES.dalMakhani.mobileSrc,
    imageAlt: 'Rich 24-hour Charcoal Dal Makhani black lentils with butter and cream beside flaky laccha paratha',
  },
  {
    id: 'in-rogan-josh',
    name: 'Kashmiri Lamb Rogan Josh',
    category: 'Indian Curries',
    price: 840,
    description:
      'Tender lamb shoulder braised slowly with Kashmiri chili, dry ginger, fennel powder, and aromatic yogurt gravy.',
    story:
      'A cornerstone of Kashmir’s royal wazwan tradition, rogan josh gets its crimson sheen from mild, fruity Kashmiri chilies and its fragrance from ground fennel and dry ginger rather than heavy onion paste.',
    whyChoose:
      'Deep aromatic warmth with tender fall-apart lamb and a balanced, ruby-red gravy.',
    tasteProfile: { richness: 4, aroma: 5, tang: 2, heat: 3 },
    bestCombo: ['bread-garlic-naan', 'rice-chinigura', 'dessert-shahi-tukda'],
    plateTone: 'terracotta',
    isSpicy: true,
    spiceLevel: 2,
    servingNote: 'Serves 2',
    image: SITE_IMAGES.roganJosh.src,
    mobileImage: SITE_IMAGES.roganJosh.mobileSrc,
    imageAlt: 'Kashmiri Lamb Rogan Josh braised in glossy crimson-amber gravy with ginger juliennes',
  },
  {
    id: 'in-palak-paneer',
    name: 'Smoked Garlic Palak Paneer',
    category: 'Indian Curries',
    price: 520,
    description:
      'Freshly wilted baby spinach puréed with roasted cumin and cream, topped with warm house-made paneer cubes.',
    story:
      'Blanching fresh spinach leaves keeps their vivid green color and bright mineral sweetness, lifted here with golden crisped garlic slivers poured over just before serving.',
    whyChoose:
      'Fresh, savory, and balanced—brings bright greens and wholesome protein to the table.',
    tasteProfile: { richness: 3, aroma: 4, tang: 2, heat: 1 },
    bestCombo: ['bread-garlic-naan', 'in-dal-makhani'],
    plateTone: 'emerald',
    isVegetarian: true,
    servingNote: 'Serves 2',
    image: SITE_IMAGES.palakPaneer.src,
    mobileImage: SITE_IMAGES.palakPaneer.mobileSrc,
    imageAlt: 'Smoked Garlic Palak Paneer in vibrant emerald spinach gravy with seared cottage cheese and crispy garlic',
  },
  {
    id: 'in-chana-masala',
    name: 'Amritsari Spiced Chana Masala',
    category: 'Indian Curries',
    price: 390,
    description:
      'Chickpeas steeped with black tea, dried mango powder, and crushed pomegranate seeds for a deep tangy warmth.',
    story:
      'Inspired by Punjabi street-side kitchens in Amritsar, steeping chickpeas with whole tea leaves deepens their hue and subtle tannic backbone while amchur provides crisp citrus lift.',
    whyChoose:
      'Bright, hearty, and naturally plant-based with lively tang that cuts cleanly through rich breads.',
    tasteProfile: { richness: 2, aroma: 4, tang: 4, heat: 3 },
    bestCombo: ['bread-laccha-paratha', 'starter-onion-bhaji'],
    plateTone: 'brass',
    isVegetarian: true,
    isSpicy: true,
    spiceLevel: 2,
    servingNote: 'Serves 2',
  },

  // TANDOOR & BREADS (4)
  {
    id: 'tandoor-royal-platter',
    name: 'Royal Charcoal Kebab Platter',
    category: 'Tandoor & Breads',
    price: 1450,
    description:
      'A sharing feast from the clay oven: chicken tikka skewers, juicy mutton seekh kebabs, and charred lamb chops served with pickled onions and mint chutney.',
    story:
      'Built around live charcoal cooking inside a cylindrical clay tandoor, each cut receives its own marinade—yogurt and Kashmiri chili for tikka, fresh herbs for seekh, and warm whole spices for lamb chops.',
    whyChoose:
      'Best value centerpiece for groups of 3 to 4 who want smoky variety right at the center of the table.',
    tasteProfile: { richness: 4, aroma: 5, tang: 3, heat: 3 },
    bestCombo: ['bread-garlic-naan', 'in-dal-makhani', 'drink-borhani'],
    plateTone: 'clay',
    isSpicy: true,
    spiceLevel: 2,
    isChefSpecial: true,
    servingNote: 'Serves 3–4',
    image: SITE_IMAGES.kebabPlatter.src,
    mobileImage: SITE_IMAGES.kebabPlatter.mobileSrc,
    imageAlt: 'Charcoal-grilled kebab platter with chicken tikka, mutton seekh kebabs, lamb chops, and mint chutney',
  },
  {
    id: 'bread-garlic-naan',
    name: 'Blistered Garlic Butter Naan',
    category: 'Tandoor & Breads',
    price: 130,
    description:
      'Hand-stretched leavened dough baked inside our clay tandoor, brushed generously with roasted garlic ghee and fresh cilantro.',
    story:
      'Slapped directly onto the blazing inner wall of the clay oven, naan puffs rapidly in seconds, creating crisp charred bubbles alongside soft chew ideal for scooping rich gravies.',
    whyChoose:
      'Fragrant, warm, and essential alongside Murgh Makhani, Rogan Josh, or Palak Paneer.',
    tasteProfile: { richness: 3, aroma: 5, tang: 1, heat: 0 },
    bestCombo: ['in-butter-chicken', 'in-palak-paneer'],
    plateTone: 'amber',
    isVegetarian: true,
    isPopular: true,
    servingNote: '1 piece',
    image: SITE_IMAGES.garlicNaan.src,
    mobileImage: SITE_IMAGES.garlicNaan.mobileSrc,
    imageAlt: 'Blistered Garlic Butter Naan stacked inside a brass basket brushed with ghee and cilantro',
  },
  {
    id: 'bread-laccha-paratha',
    name: 'Flaky Whole-Wheat Laccha Paratha',
    category: 'Tandoor & Breads',
    price: 120,
    description:
      'Multi-layered golden flatbread brushed with ghee and griddled until delicate and crisp around the edges.',
    story:
      'Meaning “coiled” or “layered,” laccha paratha is rolled with ghee, pleated like a fan, coiled tight, and griddled so dozens of thin flaky rings unfurl on the plate.',
    whyChoose:
      'Sturdy enough to scoop thick Kala Bhuna or Dal Makhani while staying delightfully crisp.',
    tasteProfile: { richness: 3, aroma: 3, tang: 1, heat: 0 },
    bestCombo: ['bd-kala-bhuna', 'in-dal-makhani'],
    plateTone: 'brass',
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
    story:
      'A hearty northern flatbread where spiced minced meat is sealed inside pillowy dough before baking against glowing tandoor walls.',
    whyChoose:
      'Savory enough to eat on its own with mint chutney or paired alongside light lentil dals.',
    tasteProfile: { richness: 4, aroma: 4, tang: 1, heat: 2 },
    bestCombo: ['bd-mug-dal', 'drink-borhani'],
    plateTone: 'terracotta',
    isSpicy: true,
    spiceLevel: 1,
    servingNote: '1 piece',
  },

  // DESSERTS & DRINKS (4)
  {
    id: 'dessert-firni',
    name: 'Clay-Pot Saffron Firni',
    banglaName: 'ফিরনি',
    category: 'Desserts & Drinks',
    price: 240,
    description:
      'Slow-reduced milk and crushed fragrant rice set chilled inside unglazed terracotta cups with pistachios, saffron strands, and dried rose petals.',
    story:
      'Unlike whole-grain kheer, classic Dhaka firni uses coarsely crushed aromatic rice and sets chilled inside porous unglazed clay pots, lending a subtle earthy coolness to sweet cardamom milk.',
    whyChoose:
      'Light, cooling, and fragrant—the traditional gentle finish after spicy biryani or kebabs.',
    tasteProfile: { richness: 4, aroma: 5, tang: 1, heat: 0 },
    bestCombo: ['biryani-kacchi', 'drink-mango-lassi'],
    plateTone: 'amber',
    isVegetarian: true,
    isPopular: true,
    servingNote: 'Chilled pot',
    image: SITE_IMAGES.saffronFirni.src,
    mobileImage: SITE_IMAGES.saffronFirni.mobileSrc,
    imageAlt: 'Clay-pot Saffron Firni topped with pistachios and rose petals beside golden mango lassi',
  },
  {
    id: 'dessert-shahi-tukda',
    name: 'Cardamom Shahi Tukda',
    banglaName: 'শাহী টুকরা',
    category: 'Desserts & Drinks',
    price: 290,
    description:
      'Ghee-toasted brioche soaked in warm saffron syrup and layered beneath thick cardamom rabri and toasted almonds.',
    story:
      'A royal Mughal dessert translating to “royal piece,” traditionally shared at family celebrations by layering crisp golden bread beneath slow-simmered milk reduction.',
    whyChoose:
      'Indulgent and textured, balancing crisp syrup-soaked edges with cool creamy rabri.',
    tasteProfile: { richness: 5, aroma: 5, tang: 1, heat: 0 },
    bestCombo: ['in-rogan-josh', 'biryani-morog-polao'],
    plateTone: 'brass',
    isVegetarian: true,
    servingNote: '2 slices',
  },
  {
    id: 'drink-borhani',
    name: 'Traditional Dhaka Borhani',
    banglaName: 'বোরহানি',
    category: 'Desserts & Drinks',
    price: 170,
    description:
      'House-spiced tangy yogurt drink blended with fresh mint, green chili, roasted cumin, and black salt. The classic companion to Kacchi.',
    story:
      'An essential part of Old Dhaka wedding feasts and biryani dinners, borhani blends cool churned yogurt with digestive spices like roasted cumin, coriander, and rock salt.',
    whyChoose:
      'Refreshing, savory, and zesty—cuts smoothly through rich ghee-cooked rice and slow-braised meats.',
    tasteProfile: { richness: 2, aroma: 4, tang: 5, heat: 2 },
    bestCombo: ['biryani-kacchi', 'biryani-tehari'],
    plateTone: 'emerald',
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
    story:
      'Bangladesh’s northern Rajshahi region is celebrated for fragrant, honey-sweet mangoes; blended straight into thick cool yogurt, it softens fiery dishes without masking their spices.',
    whyChoose:
      'Naturally sweet, silky, and chilled—a favorite pairing with spicy curries and kids’ meals.',
    tasteProfile: { richness: 4, aroma: 4, tang: 3, heat: 0 },
    bestCombo: ['in-butter-chicken', 'starter-paneer-tikka'],
    plateTone: 'amber',
    isVegetarian: true,
    isPopular: true,
    servingNote: '300 ml glass',
    image: SITE_IMAGES.mangoLassi.src,
    mobileImage: SITE_IMAGES.mangoLassi.mobileSrc,
    imageAlt: 'Silky golden Rajshahi Mango Lassi in a fluted crystal glass topped with crushed pistachios and saffron',
  },
];
