import { RESTAURANT_CONFIG, type DaySchedule } from '../config/restaurant';

export interface DhakaNow {
  dateString: string; // YYYY-MM-DD in Asia/Dhaka
  dayIndex: number; // 0 = Sun ... 6 = Sat
  minutesFromMidnight: number;
  timeLabel: string; // e.g., "07:45 PM"
}

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  todaySchedule: DaySchedule;
  dhakaNow: DhakaNow;
}

const DAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function formatTime12h(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function getDhakaNow(now: Date = new Date()): DhakaNow {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: RESTAURANT_CONFIG.timezone,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const year = get('year');
  const month = get('month');
  const day = get('day');
  const rawHour = Number(get('hour'));
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(get('minute'));
  const weekday = get('weekday');
  const dayIndex = DAY_MAP[weekday] ?? 0;

  const hhmm = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  return {
    dateString: `${year}-${month}-${day}`,
    dayIndex,
    minutesFromMidnight: hour * 60 + minute,
    timeLabel: formatTime12h(hhmm),
  };
}

export function getScheduleForDate(dateString: string): DaySchedule {
  // Parse YYYY-MM-DD safely in UTC midnight so local browser TZ doesn't shift the weekday
  const [y, m, d] = dateString.split('-').map(Number);
  const dayIndex = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return (
    RESTAURANT_CONFIG.openingHours.find((s) => s.dayIndex === dayIndex) ??
    RESTAURANT_CONFIG.openingHours[0]
  );
}

export function getRestaurantOpenStatus(now: Date = new Date()): OpenStatus {
  const dhakaNow = getDhakaNow(now);
  const todaySchedule =
    RESTAURANT_CONFIG.openingHours.find((s) => s.dayIndex === dhakaNow.dayIndex) ??
    RESTAURANT_CONFIG.openingHours[0];

  if (todaySchedule.closed) {
    const nextOpenDay = findNextOpenDay(dhakaNow.dayIndex);
    return {
      isOpen: false,
      label: 'Closed',
      detail: `Opens ${nextOpenDay.shortLabel} at ${formatTime12h(nextOpenDay.open)} BST`,
      todaySchedule,
      dhakaNow,
    };
  }

  const openMin = toMinutes(todaySchedule.open);
  const closeMin = toMinutes(todaySchedule.close);

  if (dhakaNow.minutesFromMidnight >= openMin && dhakaNow.minutesFromMidnight < closeMin) {
    return {
      isOpen: true,
      label: 'Open now',
      detail: `Until ${formatTime12h(todaySchedule.close)} BST`,
      todaySchedule,
      dhakaNow,
    };
  }

  if (dhakaNow.minutesFromMidnight < openMin) {
    return {
      isOpen: false,
      label: 'Closed',
      detail: `Opens today at ${formatTime12h(todaySchedule.open)} BST`,
      todaySchedule,
      dhakaNow,
    };
  }

  const nextOpenDay = findNextOpenDay(dhakaNow.dayIndex);
  const prefix = nextOpenDay.dayIndex === (dhakaNow.dayIndex + 1) % 7 ? 'tomorrow' : nextOpenDay.shortLabel;
  return {
    isOpen: false,
    label: 'Closed',
    detail: `Opens ${prefix} at ${formatTime12h(nextOpenDay.open)} BST`,
    todaySchedule,
    dhakaNow,
  };
}

function findNextOpenDay(currentDayIndex: number): DaySchedule {
  for (let offset = 1; offset <= 7; offset += 1) {
    const idx = (currentDayIndex + offset) % 7;
    const sched = RESTAURANT_CONFIG.openingHours.find((s) => s.dayIndex === idx);
    if (sched && !sched.closed) return sched;
  }
  return RESTAURANT_CONFIG.openingHours[0];
}

export function isTimeWithinSchedule(dateString: string, timeHHMM: string): { valid: boolean; reason?: string } {
  if (!dateString || !timeHHMM) {
    return { valid: false, reason: 'Please select both date and time.' };
  }
  const schedule = getScheduleForDate(dateString);
  if (schedule.closed) {
    return { valid: false, reason: `We are closed on ${schedule.label}s.` };
  }
  const selectedMin = toMinutes(timeHHMM);
  const openMin = toMinutes(schedule.open);
  // Last reservation seating 30 minutes before close
  const lastSeatingMin = toMinutes(schedule.close) - 30;

  if (selectedMin < openMin || selectedMin > lastSeatingMin) {
    return {
      valid: false,
      reason: `On ${schedule.label}s, reservations are accepted between ${formatTime12h(
        schedule.open,
      )} and ${formatTime12h(
        `${String(Math.floor(lastSeatingMin / 60)).padStart(2, '0')}:${String(
          lastSeatingMin % 60,
        ).padStart(2, '0')}`,
      )} BST.`,
    };
  }

  const dhakaNow = getDhakaNow();
  if (dateString === dhakaNow.dateString && selectedMin <= dhakaNow.minutesFromMidnight) {
    return { valid: false, reason: 'Please pick a future time today (Dhaka time).' };
  }

  return { valid: true };
}

export function getTimeSlotsForDate(dateString: string): string[] {
  if (!dateString) return [];
  const schedule = getScheduleForDate(dateString);
  if (schedule.closed) return [];
  const start = toMinutes(schedule.open);
  const end = toMinutes(schedule.close) - 30;
  const slots: string[] = [];
  for (let m = start; m <= end; m += 30) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    slots.push(`${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`);
  }
  return slots;
}
