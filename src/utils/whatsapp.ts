import { RESTAURANT_CONFIG } from '../config/restaurant';
import type { CartItem } from '../hooks/useCart';
import { formatBDT } from './format';
import { formatTime12h } from './dhakaTime';

export function buildWhatsAppUrl(message: string): string {
  const raw = RESTAURANT_CONFIG.whatsappNumber.trim();
  const safeNumber = /x/i.test(raw) ? raw.replace(/[^\dxX]/g, '') : raw.replace(/[^\d]/g, '');
  return `https://wa.me/${safeNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppMessage(): string {
  return `Hello ${RESTAURANT_CONFIG.name}, I would like to ask about dining or placing an order.`;
}

export interface OrderDetails {
  items: CartItem[];
  fulfillment: 'delivery' | 'pickup';
  customerName: string;
  phone: string;
  address: string;
  note: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export function buildOrderWhatsAppMessage(order: OrderDetails): string {
  const lines: string[] = [
    `*New ${order.fulfillment === 'delivery' ? 'Delivery' : 'Pickup'} Order — ${RESTAURANT_CONFIG.name}*`,
    '',
  ];

  order.items.forEach((item) => {
    lines.push(
      `• ${item.quantity} × ${item.name} — ${formatBDT(item.price * item.quantity)}`,
    );
  });

  lines.push('');
  lines.push(`Subtotal: ${formatBDT(order.subtotal)}`);
  if (order.fulfillment === 'delivery') {
    lines.push(
      `Delivery fee: ${order.deliveryFee === 0 ? 'Free' : formatBDT(order.deliveryFee)}`,
    );
  }
  lines.push(`*Estimated Total: ${formatBDT(order.total)}*`);
  lines.push('');
  lines.push(`Order type: ${order.fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}`);
  if (order.customerName.trim()) lines.push(`Name: ${order.customerName.trim()}`);
  if (order.phone.trim()) lines.push(`Phone: ${order.phone.trim()}`);
  if (order.fulfillment === 'delivery' && order.address.trim()) {
    lines.push(`Address: ${order.address.trim()}`);
  }
  if (order.note.trim()) lines.push(`Note: ${order.note.trim()}`);
  lines.push('');
  lines.push('Please confirm preparation time. Thank you!');

  return lines.join('\n');
}

export interface ReservationDetails {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  note: string;
}

export function buildReservationWhatsAppMessage(res: ReservationDetails): string {
  const lines = [
    `*Table Reservation Request — ${RESTAURANT_CONFIG.name}*`,
    '',
    `Name: ${res.name.trim()}`,
    `Phone: ${res.phone.trim()}`,
    `Date: ${res.date}`,
    `Time: ${formatTime12h(res.time)} (Dhaka time)`,
    `Guests: ${res.guests}`,
  ];
  if (res.note.trim()) {
    lines.push(`Note: ${res.note.trim()}`);
  }
  lines.push('');
  lines.push('Please confirm availability for our table. Thank you!');
  return lines.join('\n');
}
