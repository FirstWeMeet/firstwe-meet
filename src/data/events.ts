// The events that are coming up. Keep `revealed: false` until you announce one:
// the site then shows only the hint and a blacked-out name.
// Once you know a date, add it as 'YYYY-MM-DD' (local date in Rotterdam).

export type UpcomingEvent = {
  name: string;
  hint: string;
  revealed: boolean;
  date?: string;
  status?: string;
  href?: string;
  cta?: string;
};

export const upcoming: UpcomingEvent[] = [
  {
    name: 'Blind Date Night #2',
    hint: 'Eén tafel, twee drankjes en iemand die je nog nooit hebt gezien. Na 10 december wilden jullie meer, dus hij komt er.',
    revealed: true,
    status: 'Aanmelden kan al',
    href: '/blind-dates',
    cta: 'Hoe werkt het?',
  },
  {
    name: 'Nog geheim',
    hint: 'Hint: begin alvast met je warming-up.',
    revealed: false,
  },
  {
    name: 'Single Party',
    hint: 'Hint: zet je dansschoenen alvast klaar.',
    revealed: false,
  },
  {
    name: 'Friends Edition',
    hint: 'Hint: eerst even snel kennismaken, daarna samen borrelen. Met je nieuwe vrienden.',
    revealed: false,
  },
];

// Past nights, for the recap on the blind date page.
export const pastNights = [{ date: '2026-12-10', label: 'Blind Date Night #1', venue: 'Café De Gulle Gier' }];
