import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { formatTime12h, type OpenStatus } from '../utils/dhakaTime';
import { SectionHeading } from './SectionHeading';

interface ContactSectionProps {
  openStatus: OpenStatus;
}

export function ContactSection({ openStatus }: ContactSectionProps) {
  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${RESTAURANT_CONFIG.map.bbox}&layer=mapnik&marker=${RESTAURANT_CONFIG.map.lat}%2C${RESTAURANT_CONFIG.map.lng}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 lg:py-32 editorial-texture border-b border-[#123524]/10 dark:border-[#F5EFE0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left details & Opening Hours */}
          <div className="lg:col-span-5 space-y-10">
            <SectionHeading
              kicker="Visit Us"
              title="Find us on Road 71, Gulshan-2."
              description="Walk in for lunch or dinner, or message ahead for takeaway pickup and valet arrival."
            />

            <div className="space-y-4 text-sm text-[#35423B] dark:text-[#D5CFC0]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 mt-1 shrink-0 text-[#9E7D14] dark:text-[#E3C668]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-[#123524] dark:text-[#F5EFE0]">
                    {RESTAURANT_CONFIG.address.line1}
                  </p>
                  <p>
                    {RESTAURANT_CONFIG.address.line2}, {RESTAURANT_CONFIG.address.country}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 shrink-0 text-[#9E7D14] dark:text-[#E3C668]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{RESTAURANT_CONFIG.phoneDisplay}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  className="w-4 h-4 shrink-0 text-[#9E7D14] dark:text-[#E3C668]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${RESTAURANT_CONFIG.email}`}
                  className="hover:underline break-all"
                >
                  {RESTAURANT_CONFIG.email}
                </a>
              </div>
            </div>

            {/* Opening Hours table with live Dhaka status */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#123524]/15 dark:border-[#F5EFE0]/15">
                <h3 className="font-display text-xl font-semibold text-[#123524] dark:text-[#F5EFE0]">
                  Opening Hours
                </h3>
                <p className="text-xs sm:text-sm">
                  <span
                    className={`font-semibold ${
                      openStatus.isOpen
                        ? 'text-[#1E603A] dark:text-[#9AD9B0]'
                        : 'text-[#9A3412] dark:text-[#F6B28B]'
                    }`}
                  >
                    {openStatus.label}
                  </span>
                  <span className="text-[#4C5952] dark:text-[#B8B2A2]"> · {openStatus.detail}</span>
                </p>
              </div>

              <dl className="divide-y divide-[#123524]/10 dark:divide-[#F5EFE0]/10 text-sm">
                {RESTAURANT_CONFIG.openingHours.map((day) => {
                  const isToday = day.dayIndex === openStatus.dhakaNow.dayIndex;
                  return (
                    <div
                      key={day.label}
                      className={`py-2.5 flex items-center justify-between gap-4 ${
                        isToday ? 'font-semibold text-[#123524] dark:text-[#E3C668]' : 'text-[#35423B] dark:text-[#D5CFC0]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{day.label}</span>
                        {isToday && (
                          <span className="text-[11px] font-medium opacity-80">Today</span>
                        )}
                      </dt>
                      <dd className="tabular-nums text-right">
                        {day.closed
                          ? 'Closed'
                          : `${formatTime12h(day.open)} – ${formatTime12h(day.close)}`}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <p className="mt-2.5 text-xs text-[#4C5952] dark:text-[#B8B2A2] tabular-nums">
                All times shown in Bangladesh Standard Time (Dhaka · currently{' '}
                {openStatus.dhakaNow.timeLabel}).
              </p>
            </div>
          </div>

          {/* Right Map Panel — OpenStreetMap (no API key required) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden border border-[#123524]/15 dark:border-[#F5EFE0]/15 bg-[#EFE7D4] dark:bg-[#13291d]">
              <iframe
                title="Spice Garden location map in Gulshan-2, Dhaka"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full border-0 dark:grayscale-[25%] dark:contrast-105"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#4C5952] dark:text-[#C8C3B3]">
              <span>Gulshan-2 Circle · Valet parking available outside Road 71 gate</span>
              <a
                href={RESTAURANT_CONFIG.map.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#123524] dark:text-[#E3C668] hover:underline whitespace-nowrap"
              >
                <span>Open directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
