import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import type { CartItem } from '../hooks/useCart';
import { formatBDT } from '../utils/format';
import { buildOrderWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { AnimatedCurrency } from './AnimatedCurrency';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  fulfillment: 'delivery' | 'pickup';
  onChangeFulfillment: (mode: 'delivery' | 'pickup') => void;
  subtotal: number;
  deliveryFee: number;
  total: number;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  fulfillment,
  onChangeFulfillment,
  subtotal,
  deliveryFee,
  total,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const orderMessage = useMemo(
    () =>
      buildOrderWhatsAppMessage({
        items,
        fulfillment,
        customerName,
        phone,
        address,
        note,
        subtotal,
        deliveryFee,
        total,
      }),
    [items, fulfillment, customerName, phone, address, note, subtotal, deliveryFee, total],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const remainingForFreeDelivery = Math.max(0, RESTAURANT_CONFIG.freeDeliveryAbove - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your order cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07140d]/65 backdrop-blur-xs"
          />

          {/* Slide-over drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 w-full max-w-md h-full bg-[#F7F1E3] dark:bg-[#0e2117] text-[#1A241F] dark:text-[#F5EFE0] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#123524]/12 dark:border-[#F5EFE0]/12 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#123524] dark:text-[#F5EFE0]">
                  Your Order
                </h2>
                <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2]">
                  Saved in your browser · Send via WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="w-10 h-10 rounded-full hover:bg-[#123524]/8 dark:hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {items.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag
                    className="w-10 h-10 mx-auto text-[#123524]/30 dark:text-[#E3C668]/40"
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                  <p className="font-display text-xl text-[#123524] dark:text-[#F5EFE0]">
                    Your table order is empty
                  </p>
                  <p className="text-sm text-[#4C5952] dark:text-[#B8B2A2] max-w-xs mx-auto">
                    Browse Chef’s Specials or the full menu to add dishes for delivery or pickup.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="inline-flex items-center justify-center mt-2 h-10 px-6 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] text-sm font-medium"
                  >
                    Browse Menu
                  </a>
                </div>
              ) : (
                <>
                  {/* Fulfillment switch */}
                  <div className="grid grid-cols-2 p-1 rounded-full bg-[#EFE7D4] dark:bg-[#142d20] border border-[#123524]/10 dark:border-[#F5EFE0]/10">
                    {(['delivery', 'pickup'] as const).map((mode) => {
                      const active = fulfillment === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => onChangeFulfillment(mode)}
                          aria-pressed={active}
                          className={`h-9 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217]'
                              : 'text-[#123524]/75 dark:text-[#F5EFE0]/75 hover:text-[#123524] dark:hover:text-[#F5EFE0]'
                          }`}
                        >
                          {mode === 'delivery' ? 'Delivery' : 'Pickup'}
                        </button>
                      );
                    })}
                  </div>

                  {fulfillment === 'delivery' && (
                    <p className="text-xs text-[#4C5952] dark:text-[#C8C3B3]">
                      {remainingForFreeDelivery > 0
                        ? `Estimated ${RESTAURANT_CONFIG.estimatedDelivery}. Add ${formatBDT(
                            remainingForFreeDelivery,
                          )} more for free Dhaka delivery.`
                        : `Free delivery unlocked! Estimated ${RESTAURANT_CONFIG.estimatedDelivery}.`}
                    </p>
                  )}
                  {fulfillment === 'pickup' && (
                    <p className="text-xs text-[#4C5952] dark:text-[#C8C3B3]">
                      Ready in {RESTAURANT_CONFIG.estimatedPickup} at{' '}
                      {RESTAURANT_CONFIG.address.line1}, {RESTAURANT_CONFIG.address.line2}.
                    </p>
                  )}

                  {/* Line items */}
                  <ul className="divide-y divide-[#123524]/12 dark:divide-[#F5EFE0]/12 border-y border-[#123524]/12 dark:border-[#F5EFE0]/12">
                    {items.map((item) => (
                      <li key={item.id} className="py-4 flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-base font-semibold text-[#123524] dark:text-[#F5EFE0] leading-snug">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#4C5952] dark:text-[#B8B2A2] mt-0.5 tabular-nums">
                            {formatBDT(item.price)} each
                          </p>

                          <div className="mt-2.5 flex items-center gap-3">
                            <div className="inline-flex items-center gap-0.5 h-8 p-0.5 rounded-full border border-[#123524]/20 dark:border-[#F5EFE0]/20">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#123524]/10 dark:hover:bg-white/10 cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <span className="w-6 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#123524]/10 dark:hover:bg-white/10 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name} from cart`}
                              className="text-xs text-[#9A3412] dark:text-[#F6B28B] inline-flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>

                        <p className="text-sm font-semibold text-[#123524] dark:text-[#E3C668] tabular-nums whitespace-nowrap shrink-0">
                          {formatBDT(item.price * item.quantity)}
                        </p>
                      </li>
                    ))}
                  </ul>

                  {/* Optional order details for WhatsApp */}
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#123524] dark:text-[#E3C668]">
                      Contact details (included in WhatsApp message)
                    </p>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      aria-label="Customer name"
                      className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#142d20] border border-[#123524]/15 dark:border-[#F5EFE0]/15 text-sm focus:outline-none focus:border-[#C9A227]"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number (e.g. 017XX-XXXXXX)"
                      aria-label="Customer phone number"
                      className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#142d20] border border-[#123524]/15 dark:border-[#F5EFE0]/15 text-sm tabular-nums focus:outline-none focus:border-[#C9A227]"
                    />
                    {fulfillment === 'delivery' && (
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Delivery address (Gulshan / Banani / Baridhara)"
                        aria-label="Delivery address"
                        className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#142d20] border border-[#123524]/15 dark:border-[#F5EFE0]/15 text-sm focus:outline-none focus:border-[#C9A227]"
                      />
                    )}
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Spice level or cutlery note (optional)"
                      aria-label="Order note"
                      className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#142d20] border border-[#123524]/15 dark:border-[#F5EFE0]/15 text-sm focus:outline-none focus:border-[#C9A227]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs text-[#4C5952] dark:text-[#B8B2A2] hover:text-[#9A3412] dark:hover:text-[#F6B28B] hover:underline cursor-pointer"
                  >
                    Clear entire order
                  </button>
                </>
              )}
            </div>

            {/* Footer totals & WhatsApp action */}
            {items.length > 0 && (
              <div className="px-5 py-4 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15 bg-[#EFE7D4]/70 dark:bg-[#0b1b13] space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#4C5952] dark:text-[#C8C3B3]">
                    <span>Subtotal</span>
                    <AnimatedCurrency value={subtotal} className="tabular-nums" />
                  </div>
                  {fulfillment === 'delivery' && (
                    <div className="flex justify-between text-[#4C5952] dark:text-[#C8C3B3]">
                      <span>Delivery</span>
                      <span className="tabular-nums">
                        {deliveryFee === 0 ? 'Free' : formatBDT(deliveryFee)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between font-semibold text-base text-[#123524] dark:text-[#F5EFE0] pt-1.5 border-t border-[#123524]/10 dark:border-[#F5EFE0]/10">
                    <span>Estimated total</span>
                    <AnimatedCurrency value={total} className="tabular-nums" />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={buildWhatsAppUrl(orderMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-12 px-5 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] text-sm font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy order text"
                    title="Copy order text"
                    className="w-12 h-12 rounded-full border border-[#123524]/25 dark:border-[#F5EFE0]/25 flex items-center justify-center hover:bg-[#123524]/5 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#1E603A] dark:text-[#9AD9B0]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
