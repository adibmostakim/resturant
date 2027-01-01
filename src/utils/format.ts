import { RESTAURANT_CONFIG } from '../config/restaurant';

export function formatBDT(amount: number): string {
  return `${RESTAURANT_CONFIG.currencySymbol}${amount.toLocaleString('en-BD')}`;
}
