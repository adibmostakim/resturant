import { MENU_IMAGES } from './menu';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  aspectClass: string;
}

export interface SampleReview {
  id: string;
  name: string;
  neighborhood: string;
  rating: number;
  date: string;
  quote: string;
  ordered: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-feast',
    src: MENU_IMAGES.hero,
    alt: 'Candlelit family feast table with steaming brass handi of Kacchi Biryani, copper curry bowls, and fresh naan',
    title: 'Evening Family Table',
    caption: 'Weekend handi service laid out for sharing under candlelight.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gallery-kebab',
    src: MENU_IMAGES.kebabPlatter,
    alt: 'Charcoal-grilled tandoori platter with chicken tikka skewers, seekh kebabs, and lamb chops',
    title: 'Straight from the Charcoal Grill',
    caption: 'Chicken tikka, mutton seekh kebabs, and spiced lamb chops with mint chutney.',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gallery-room',
    src: MENU_IMAGES.diningRoom,
    alt: 'Spice Garden dining room with emerald limewash walls, teak tables, brass pendants, and garden arches',
    title: 'The Courtyard Dining Room',
    caption: 'Afternoon light across deep green plaster, cane chairs, and teak tables.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-shorshe',
    src: MENU_IMAGES.shorsheIlish,
    alt: 'Bengali Shorshe Ilish served in a dark clay bowl next to fluffy steamed chinigura rice',
    title: 'Padma Shorshe Ilish',
    caption: 'Freshly stone-ground mustard gravy poured over tender Hilsa steaks.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-kacchi',
    src: MENU_IMAGES.kacchi,
    alt: 'Close-up of steaming Old Dhaka Kacchi Biryani in a copper handi pot',
    title: 'Saffron Kacchi Handi',
    caption: 'Slow-cooked mutton sealed beneath fragrant basmati and caramelized potato.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-butter-chicken',
    src: MENU_IMAGES.butterChicken,
    alt: 'Old Delhi Murgh Makhani in a matte ceramic bowl paired with blistered garlic naan',
    title: 'Murgh Makhani & Garlic Naan',
    caption: 'Velvety tomato-cashew curry paired with ghee-brushed tandoori bread.',
    aspectClass: 'aspect-[4/3]',
  },
];

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    name: 'Farhana Rahman',
    neighborhood: 'Banani, Dhaka',
    rating: 5,
    date: 'Sample review · Nov 2026',
    quote:
      'We booked a table for my parents’ anniversary and the Kacchi Biryani arrived steaming straight from the brass handi. The dining room feels calm enough for a long family conversation.',
    ordered: 'Old Dhaka Mutton Kacchi & Borhani',
  },
  {
    id: 'rev-2',
    name: 'Arifuzzaman Chowdhury',
    neighborhood: 'Gulshan-1, Dhaka',
    rating: 5,
    date: 'Sample review · Oct 2026',
    quote:
      'Rare to find Shorshe Ilish where the mustard bite is balanced cleanly without overwhelming the fish. Ordering takeaway through WhatsApp on Friday evenings has become our habit.',
    ordered: 'Shorshe Ilish & Heritage Bharta Trio',
  },
  {
    id: 'rev-3',
    name: 'Nusrat Jahan',
    neighborhood: 'Baridhara, Dhaka',
    rating: 5,
    date: 'Sample review · Sep 2026',
    quote:
      'My vegetarian sister had plenty of thoughtful choices, not just afterthoughts. The charcoal Dal Makhani and charred Malai Paneer Tikka were the highlights of our dinner.',
    ordered: '24-Hour Dal Makhani & Garlic Naan',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-halal',
    question: 'Is everything on the menu halal?',
    answer:
      'Yes. All meats, poultry, and dairy are sourced daily from certified halal suppliers in Dhaka, and our kitchen prepares zero alcohol-based sauces or ingredients.',
  },
  {
    id: 'faq-spice',
    question: 'Can spice levels be adjusted for children or milder palates?',
    answer:
      'Absolutely. Dishes marked spicy can be prepared mild, medium, or traditional Dhaka heat on request. Mention your preference in the reservation note or WhatsApp order message.',
  },
  {
    id: 'faq-delivery',
    question: 'How does WhatsApp ordering and delivery work?',
    answer:
      'Build your order inside the cart, choose Delivery or Pickup, and tap Send Order via WhatsApp. Our kitchen replies directly to confirm prep time, cash-on-delivery or pickup timing, and total bill. Delivery covers Gulshan, Banani, Baridhara, and Niketan.',
  },
  {
    id: 'faq-friday',
    question: 'What are your Friday opening hours?',
    answer:
      'On Fridays we open at 1:30 PM after Jummah prayer and serve continuously through dinner until 11:30 PM. Our live status badge always follows Dhaka time (BST).',
  },
  {
    id: 'faq-groups',
    question: 'Do you accept reservations for large family gatherings?',
    answer:
      'Yes, our quiet courtyard section comfortably seats families and groups up to 20 guests. For parties of 10 or more, please reserve at least 24 hours ahead via the form below.',
  },
  {
    id: 'faq-parking',
    question: 'Is parking available near the restaurant?',
    answer:
      'Complimentary valet assistance is available right outside our Road 71 gate during lunch and dinner hours, with dedicated space for family SUVs and drop-offs.',
  },
];
