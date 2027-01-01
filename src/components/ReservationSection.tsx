import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import {
  formatTime12h,
  getDhakaNow,
  getScheduleForDate,
  getTimeSlotsForDate,
  isTimeWithinSchedule,
} from '../utils/dhakaTime';
import { buildReservationWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { SectionHeading } from './SectionHeading';

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
}

export function ReservationSection() {
  const dhakaToday = useMemo(() => getDhakaNow().dateString, []);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(dhakaToday);
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(4);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedSchedule = useMemo(() => (date ? getScheduleForDate(date) : null), [date]);
  const timeSlots = useMemo(() => (date ? getTimeSlotsForDate(date) : []), [date]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid phone number (e.g. 017XXXXXXXX).';
    }
    if (!date) {
      next.date = 'Please choose a dining date.';
    } else if (date < dhakaToday) {
      next.date = 'Past dates cannot be reserved. Choose today or later.';
    } else {
      const sched = getScheduleForDate(date);
      if (sched.closed) {
        next.date = `We are closed on ${sched.label}s. Please pick another day.`;
      }
    }
    if (!time) {
      next.time = 'Please choose a seating time.';
    } else if (date && !next.date) {
      const check = isTimeWithinSchedule(date, time);
      if (!check.valid) next.time = check.reason;
    }
    if (!Number.isFinite(guests) || guests < 1 || guests > 20) {
      next.guests = 'Party size must be between 1 and 20 guests.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedMessage(null);
      return;
    }
    const message = buildReservationWhatsAppMessage({
      name,
      phone,
      date,
      time,
      guests,
      note,
    });
    setPreparedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="reserve"
      className="py-20 sm:py-28 lg:py-32 bg-[#123524] text-[#F7F1E3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <SectionHeading
            kicker="Reservations"
            title="Hold a table for your family."
            description="Complete the details and send your request directly to our host desk on WhatsApp. We confirm seating within 15 minutes during service hours."
            light
          />

          <div className="mt-8 pt-6 border-t border-[#F7F1E3]/15 space-y-3 text-sm text-[#F7F1E3]/80">
            <p>
              <strong className="text-[#E3C668] font-medium">Selected day:</strong>{' '}
              {selectedSchedule
                ? selectedSchedule.closed
                  ? `${selectedSchedule.label} (Closed)`
                  : `${selectedSchedule.label}, ${formatTime12h(selectedSchedule.open)} – ${formatTime12h(
                      selectedSchedule.close,
                    )} BST`
                : 'Select a date'}
            </p>
            {selectedSchedule?.note && (
              <p className="text-xs text-[#E3C668]/90">{selectedSchedule.note}.</p>
            )}
            <p className="text-xs text-[#F7F1E3]/65">
              For tables larger than 20 guests, please message us directly on WhatsApp at{' '}
              {RESTAURANT_CONFIG.phoneDisplay}.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F7F1E3] dark:bg-[#0f2419] text-[#1A241F] dark:text-[#F5EFE0] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/25">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="res-name"
                  className="block text-xs font-medium text-[#123524] dark:text-[#E3C668] mb-1.5"
                >
                  Full name *
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tanvir Ahmed"
                  required
                  className="w-full h-11 px-4 rounded-xl bg-white dark:bg-[#132f20] border border-[#123524]/20 dark:border-[#F5EFE0]/20 text-sm text-[#1A241F] dark:text-[#F5EFE0] focus:outline-none focus:border-[#C9A227]"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9A3412] dark:text-[#F6B28B]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-phone"
                  className="block text-xs font-medium text-[#123524] dark:text-[#E3C668] mb-1.5"
                >
                  Phone number *
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XX-XXXXXX"
                  required
                  className="w-full h-11 px-4 rounded-xl bg-white dark:bg-[#132f20] border border-[#123524]/20 dark:border-[#F5EFE0]/20 text-sm text-[#1A241F] dark:text-[#F5EFE0] tabular-nums focus:outline-none focus:border-[#C9A227]"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9A3412] dark:text-[#F6B28B]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="res-date"
                  className="block text-xs font-medium text-[#123524] dark:text-[#E3C668] mb-1.5"
                >
                  Date *
                </label>
                <input
                  id="res-date"
                  type="date"
                  value={date}
                  min={dhakaToday}
                  onChange={(e) => {
                    const nextDate = e.target.value;
                    setDate(nextDate);
                    setPreparedMessage(null);
                    if (nextDate) {
                      const nextSlots = getTimeSlotsForDate(nextDate);
                      if (nextSlots.length > 0 && !nextSlots.includes(time)) {
                        setTime(nextSlots.includes('19:30') ? '19:30' : nextSlots[0]);
                      }
                    }
                  }}
                  required
                  className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#132f20] border border-[#123524]/20 dark:border-[#F5EFE0]/20 text-sm text-[#1A241F] dark:text-[#F5EFE0] tabular-nums focus:outline-none focus:border-[#C9A227]"
                />
                {errors.date && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9A3412] dark:text-[#F6B28B]">
                    {errors.date}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-time"
                  className="block text-xs font-medium text-[#123524] dark:text-[#E3C668] mb-1.5"
                >
                  Time (BST) *
                </label>
                <select
                  id="res-time"
                  value={time}
                  onChange={(e) => {
                    setTime(e.target.value);
                    setPreparedMessage(null);
                  }}
                  disabled={timeSlots.length === 0}
                  className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#132f20] border border-[#123524]/20 dark:border-[#F5EFE0]/20 text-sm text-[#1A241F] dark:text-[#F5EFE0] tabular-nums focus:outline-none focus:border-[#C9A227] disabled:opacity-50"
                >
                  {timeSlots.length === 0 ? (
                    <option value="">Closed</option>
                  ) : (
                    timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {formatTime12h(slot)}
                      </option>
                    ))
                  )}
                </select>
                {errors.time && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9A3412] dark:text-[#F6B28B]">
                    {errors.time}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-guests"
                  className="block text-xs font-medium text-[#123524] dark:text-[#E3C668] mb-1.5"
                >
                  Guests *
                </label>
                <input
                  id="res-guests"
                  type="number"
                  min={1}
                  max={20}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full h-11 px-4 rounded-xl bg-white dark:bg-[#132f20] border border-[#123524]/20 dark:border-[#F5EFE0]/20 text-sm text-[#1A241F] dark:text-[#F5EFE0] tabular-nums focus:outline-none focus:border-[#C9A227]"
                />
                {errors.guests && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9A3412] dark:text-[#F6B28B]">
                    {errors.guests}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="res-note"
                className="block text-xs font-medium text-[#123524] dark:text-[#E3C668] mb-1.5"
              >
                Special note (optional)
              </label>
              <textarea
                id="res-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="High chair, birthday dessert, quieter corner, spice preference..."
                className="w-full p-4 rounded-xl bg-white dark:bg-[#132f20] border border-[#123524]/20 dark:border-[#F5EFE0]/20 text-sm text-[#1A241F] dark:text-[#F5EFE0] focus:outline-none focus:border-[#C9A227] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto h-12 px-8 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] font-medium text-sm hover:bg-[#1a4731] dark:hover:bg-[#d8b339] transition-colors cursor-pointer"
            >
              Prepare WhatsApp Reservation
            </button>
          </form>

          {preparedMessage && (
            <div
              role="status"
              className="mt-6 pt-6 border-t border-[#123524]/15 dark:border-[#F5EFE0]/15 space-y-4"
            >
              <p className="text-sm font-medium text-[#123524] dark:text-[#9AD9B0]">
                Your reservation message is ready. Send it on WhatsApp to complete the request.
              </p>

              <pre className="p-4 rounded-xl bg-white/80 dark:bg-[#132f20] border border-[#123524]/10 dark:border-[#F5EFE0]/10 text-xs leading-relaxed whitespace-pre-wrap font-sans text-[#1A241F] dark:text-[#F5EFE0]">
                {preparedMessage}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(preparedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#123524] text-[#F7F1E3] dark:bg-[#C9A227] dark:text-[#0b2217] text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#123524]/25 dark:border-[#F5EFE0]/25 text-sm font-medium text-[#123524] dark:text-[#F5EFE0] hover:bg-[#123524]/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
