import { SITE_IMAGES } from './menu';

export interface GalleryItem {
  id: string;
  src: string;
  mobileSrc: string;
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

export const HERO_SLIDES = [
  {
    id: 'hero-1',
    src: SITE_IMAGES.heroFeast.src,
    mobileSrc: SITE_IMAGES.heroFeast.mobileSrc,
    alt: 'Candlelit family feast at Spice Garden with steaming Kacchi Biryani in a brass handi',
    label: 'Evening Handi Feast',
  },
  {
    id: 'hero-2',
    src: SITE_IMAGES.kacchi.src,
    mobileSrc: SITE_IMAGES.kacchi.mobileSrc,
    alt: 'Close-up of authentic Old Dhaka Mutton Kacchi Biryani with saffron basmati and crispy birista',
    label: 'Old Dhaka Kacchi',
  },
  {
    id: 'hero-3',
    src: SITE_IMAGES.courtyard.src,
    mobileSrc: SITE_IMAGES.courtyard.mobileSrc,
    alt: 'Twilight courtyard veranda lit by brass lanterns overlooking lush greenery in Gulshan-2',
    label: 'Courtyard Veranda',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-feast',
    src: SITE_IMAGES.heroFeast.src,
    mobileSrc: SITE_IMAGES.heroFeast.mobileSrc,
    alt: 'Candlelit family feast table with steaming brass handi of Kacchi Biryani, copper curry bowls, and fresh naan',
    title: 'Evening Family Table',
    caption: 'Weekend handi service laid out for sharing under candlelight.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gallery-kebab',
    src: SITE_IMAGES.kebabPlatter.src,
    mobileSrc: SITE_IMAGES.kebabPlatter.mobileSrc,
    alt: 'Charcoal-grilled tandoori platter with chicken tikka skewers, seekh kebabs, and lamb chops',
    title: 'Straight from the Charcoal Grill',
    caption: 'Chicken tikka, mutton seekh kebabs, and spiced lamb chops with mint chutney.',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gallery-courtyard',
    src: SITE_IMAGES.courtyard.src,
    mobileSrc: SITE_IMAGES.courtyard.mobileSrc,
    alt: 'Lantern-lit garden veranda at twilight with teak tables and arched doors',
    title: 'Twilight Veranda',
    caption: 'Brass lanterns and lush garden breezes along our open veranda.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gallery-kala-bhuna',
    src: SITE_IMAGES.kalaBhuna.src,
    mobileSrc: SITE_IMAGES.kalaBhuna.mobileSrc,
    alt: 'Chattogram Beef Kala Bhuna garnished with ginger juliennes and dried red chilies',
    title: 'Beef Kala Bhuna',
    caption: 'Slow-seared with eighteen roasted spices until mahogany and tender.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-room',
    src: SITE_IMAGES.diningRoom.src,
    mobileSrc: SITE_IMAGES.diningRoom.mobileSrc,
    alt: 'Spice Garden dining room with emerald limewash walls, teak tables, brass pendants, and garden arches',
    title: 'The Courtyard Dining Room',
    caption: 'Afternoon light across deep green plaster, cane chairs, and teak tables.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-chingri',
    src: SITE_IMAGES.chingriMalai.src,
    mobileSrc: SITE_IMAGES.chingriMalai.mobileSrc,
    alt: 'Bagda Chingri Malai Curry with golden tiger prawns in coconut cream sauce',
    title: 'Chingri Malai Curry',
    caption: 'Tiger prawns gently simmered in freshly pressed coconut milk and green cardamom.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-dal',
    src: SITE_IMAGES.dalMakhani.src,
    mobileSrc: SITE_IMAGES.dalMakhani.mobileSrc,
    alt: 'Slow-simmered Dal Makhani with cream swirl next to flaky laccha paratha',
    title: '24-Hour Dal Makhani',
    caption: 'Overnight black lentils served with warm layered laccha paratha.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-shorshe',
    src: SITE_IMAGES.shorsheIlish.src,
    mobileSrc: SITE_IMAGES.shorsheIlish.mobileSrc,
    alt: 'Bengali Shorshe Ilish served in a dark clay bowl next to fluffy steamed chinigura rice',
    title: 'Padma Shorshe Ilish',
    caption: 'Freshly stone-ground mustard gravy poured over tender Hilsa steaks.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-paneer',
    src: SITE_IMAGES.paneerTikka.src,
    mobileSrc: SITE_IMAGES.paneerTikka.mobileSrc,
    alt: 'Charred Malai Paneer Tikka skewers with roasted bell peppers and mint chutney',
    title: 'Malai Paneer Tikka',
    caption: 'Blistered over live charcoal inside the clay tandoor.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-firni',
    src: SITE_IMAGES.saffronFirni.src,
    mobileSrc: SITE_IMAGES.saffronFirni.mobileSrc,
    alt: 'Clay-pot Saffron Firni garnished with rose petals and pistachios alongside mango lassi',
    title: 'Saffron Firni & Mango Lassi',
    caption: 'Chilled terracotta rice pudding with Rajshahi mango lassi.',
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
