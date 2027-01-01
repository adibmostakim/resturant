import { RESTAURANT_CONFIG } from '../config/restaurant';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const FOOTER_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#specials', label: "Chef's Specials" },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Sample Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#reserve', label: 'Reservations' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b2217] text-[#F7F1E3] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F1E3]/12">
          <div className="md:col-span-5 space-y-3">
            <a href="#top" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              {RESTAURANT_CONFIG.name}
            </a>
            <p className="text-sm text-[#F7F1E3]/70 max-w-sm leading-relaxed">
              {RESTAURANT_CONFIG.tagline}. Serving warm family tables and takeaway orders across
              Gulshan-2, Dhaka since {RESTAURANT_CONFIG.established}.
            </p>
            <p className="text-xs text-[#E3C668]/90 pt-1">
              {RESTAURANT_CONFIG.address.full}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E3C668] mb-4">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#F7F1E3]/75">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#F7F1E3] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E3C668] mb-4">
              Hours &amp; Desk
            </p>
            <p className="text-sm text-[#F7F1E3]/75">
              Sun–Wed: 12:00 PM – 11:00 PM
            </p>
            <p className="text-sm text-[#F7F1E3]/75">
              Thu &amp; Sat: 12:00 PM – 11:30 PM
            </p>
            <p className="text-sm text-[#F7F1E3]/75">
              Fri: 1:30 PM – 11:30 PM
            </p>
            <a
              href={buildWhatsAppUrl(buildGeneralWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block pt-2 text-sm font-medium text-[#E3C668] hover:underline"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#F7F1E3]/55">
          <p>© {year} {RESTAURANT_CONFIG.name}, Dhaka. All rights reserved.</p>
          <p className="max-w-lg sm:text-right">{RESTAURANT_CONFIG.isFictionalNotice}</p>
        </div>
      </div>
    </footer>
  );
}
