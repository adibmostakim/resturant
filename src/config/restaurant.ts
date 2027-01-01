export interface DaySchedule {
  /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
  dayIndex: number;
  label: string;
  shortLabel: string;
  open: string; // 24-hour "HH:MM" in Dhaka time (BST, UTC+6)
  close: string; // 24-hour "HH:MM" in Dhaka time (BST, UTC+6)
  closed?: boolean;
  note?: string;
}

export const RESTAURANT_CONFIG = {
  name: 'Spice Garden',
  tagline: 'Bangladeshi & Indian Family Kitchen',
  established: 2008,
  /** Replace with your real WhatsApp number in international format without + or spaces */
  whatsappNumber: '8801XXXXXXXXX',
  phoneDisplay: '+880 1XXX-XXXXXX',
  email: 'hello@spicegarden-dhaka.example',
  address: {
    line1: 'House 14, Road 71',
    line2: 'Gulshan-2, Dhaka 1212',
    country: 'Bangladesh',
    full: 'House 14, Road 71, Gulshan-2, Dhaka 1212, Bangladesh',
  },
  timezone: 'Asia/Dhaka',
  currencySymbol: '৳',
  currencyCode: 'BDT',
  deliveryFee: 120,
  freeDeliveryAbove: 2000,
  estimatedDelivery: '40–55 mins',
  estimatedPickup: '25–30 mins',
  map: {
    /** Approximate center of Gulshan-2, Dhaka */
    lat: 23.7925,
    lng: 90.4078,
    bbox: '90.3978%2C23.7865%2C90.4178%2C23.7985',
    googleMapsUrl: 'https://maps.google.com/?q=23.7925,90.4078',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  openingHours: [
    { dayIndex: 0, label: 'Sunday', shortLabel: 'Sun', open: '12:00', close: '23:00' },
    { dayIndex: 1, label: 'Monday', shortLabel: 'Mon', open: '12:00', close: '23:00' },
    { dayIndex: 2, label: 'Tuesday', shortLabel: 'Tue', open: '12:00', close: '23:00' },
    { dayIndex: 3, label: 'Wednesday', shortLabel: 'Wed', open: '12:00', close: '23:00' },
    { dayIndex: 4, label: 'Thursday', shortLabel: 'Thu', open: '12:00', close: '23:30' },
    {
      dayIndex: 5,
      label: 'Friday',
      shortLabel: 'Fri',
      open: '13:30',
      close: '23:30',
      note: 'Opens after Jummah prayer',
    },
    { dayIndex: 6, label: 'Saturday', shortLabel: 'Sat', open: '12:00', close: '23:30' },
  ] as DaySchedule[],
  highlights: [
    { value: '2008', label: 'Family kitchen founded' },
    { value: '28', label: 'Heritage recipes on the menu' },
    { value: '7 Days', label: 'Lunch & dinner service' },
    { value: 'Gulshan-2', label: 'Quiet courtyard dining' },
  ],
  isFictionalNotice:
    'Spice Garden is a fictional restaurant created for demonstration. Contact details, phone numbers, and reviews shown here are sample placeholders.',
};
