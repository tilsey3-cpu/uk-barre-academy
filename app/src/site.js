export const SITE_URL = 'https://ukbarreacademy.com';
export const TYPEFORM_URL = 'https://form.typeform.com/to/gfdb0Bcd';
// The free January masterclass registration form. Empty until the form exists: the page then uses the interest form.
export const MASTERCLASS = {
  title: 'Free online Barre masterclass',
  when: 'First week of January 2027',
  detail: 'Date and time to be confirmed',
  formUrl: '',
};
export const EMAIL = 'hello@ukbarreacademy.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/ukbarreacademy/';

// 2027 course dates (Maggie Paterson, December 2026): one-day intensive, four London venues, up to 15 trainees.
// `stripe` is each date's own Stripe payment link (£375). Until a link is filled in, that date's Book
// buttons open the terms step with "Register your interest" in place of payment, so nobody can pay the wrong
// amount. `focus` marks the date the marketing push concentrates on (the hero and booking bar sell it).
const TIME = '9:30am–6:30pm';
export const COURSES = [
  {
    id: 'feb-2027',
    long: 'Saturday 6 February 2027',
    weekday: 'Saturday',
    medium: 'Saturday 6 February',
    dayMonth: '6 February',
    short: 'Sat 6 Feb',
    month: 'February',
    venue: 'BBO, Espinosa Studio',
    area: 'Battersea',
    time: TIME,
    startISO: '2027-02-06T09:30:00+00:00',
    endISO: '2027-02-06T18:30:00+00:00',
    stripe: '',
    focus: true,
    photo: 'barre-instructor-course-trainees-at-the-barre',
    alt: 'Trainees smiling along the barre',
    pos: '55% 30%',
  },
  {
    id: 'apr-2027',
    long: 'Sunday 18 April 2027',
    weekday: 'Sunday',
    medium: 'Sunday 18 April',
    dayMonth: '18 April',
    short: 'Sun 18 Apr',
    month: 'April',
    venue: 'BASE Dance Studios',
    area: 'Vauxhall',
    time: TIME,
    startISO: '2027-04-18T09:30:00+01:00',
    endISO: '2027-04-18T18:30:00+01:00',
    stripe: '',
    photo: 'barre-instructor-training-studio-sequence',
    alt: 'Trainees moving through a sequence across the studio',
    pos: '50% 35%',
  },
  {
    id: 'jun-2027',
    long: 'Saturday 5 June 2027',
    weekday: 'Saturday',
    medium: 'Saturday 5 June',
    dayMonth: '5 June',
    short: 'Sat 5 Jun',
    month: 'June',
    venue: 'Danceworks, Studio 6',
    area: 'Mayfair',
    time: TIME,
    startISO: '2027-06-05T09:30:00+01:00',
    endISO: '2027-06-05T18:30:00+01:00',
    stripe: '',
    photo: 'barre-instructor-training-standing-splits',
    alt: 'Two trainees holding standing splits at the barre',
    pos: '40% 45%',
  },
];

// The date every general Book button sells (hero card, booking bar, header, closing CTA).
export const NEXT_DATE = COURSES.find((c) => c.focus) || COURSES[0];
export const courseById = (id) => COURSES.find((c) => c.id === id) || NEXT_DATE;

// The autumn date is not yet confirmed: shown as "to be confirmed" with the interest form, never bookable.
export const LATER_2027 = {
  title: 'Autumn 2027 dates',
  detail: 'Saturday 2 or Sunday 3 October · City Academy or The Manor, to be confirmed',
  cta: 'Register your details',
};
// Kept for the interest form links (footer, booking dialog).
export const NEXT_YEAR = { year: '2027', cta: 'Register your interest' };

export const MAX_PLACES = 15;

// The campaign line (Maggie Paterson, December 2026).
export const CAMPAIGN = {
  headline: 'Raising the standard of Barre education.',
  lines: ['Rooted in ballet.', 'Grounded in technique.', 'Designed for professionals.'],
};

// The 2026 Founders programme: four completed training days. `photo` is a media name; all sold out.
export const TRAINED = '50+';
export const FOUNDERS_2026 = [
  { id: 'f1', day: '', month: 'First cohort', sub: 'Founders training day', date: 'Founders training day 1', venue: 'Venue to confirm', photo: 'uk-barre-academy-founding-cohort-group', alt: 'The first UK Barre Academy Founders cohort celebrating in the studio', pos: '50% 40%' },
  { id: 'f2', day: '4', month: 'October', sub: 'Sunday 2026', date: 'Sunday 4 October 2026', venue: 'BASE Dance Studios, Vauxhall', photo: 'uk-barre-academy-cohort-celebrating-london', alt: 'The October Founders cohort celebrating outside the studio', pos: '50% 30%' },
  { id: 'f3', day: '25', month: 'October', sub: 'Sunday 2026', date: 'Sunday 25 October 2026', venue: 'City Academy, Clerkenwell', photo: 'uk-barre-academy-founding-instructors-course-completed', alt: 'Founders cohort at the barre holding a UBA Certificate of Completion', pos: '50% 40%' },
  { id: 'f4', day: '5', month: 'December', sub: 'Saturday 2026', date: 'Saturday 5 December 2026', venue: 'The Manor, Finsbury Park', photo: 'barre-certification-training-mirror-studio', alt: 'Trainees facing the mirror at the barre during a UK Barre Academy training day', pos: '50% 55%' },
];

// CIMSPA (confirmed by CIMSPA, October 2026): UBA is a CIMSPA Education Partner. The Barre course itself is
// NOT yet CIMSPA-endorsed (endorsement in progress), so never describe the course as endorsed or approved.
export const ACCREDITATION =
  'UK Barre Academy is proud to be a CIMSPA Education Partner and CPD-accredited training provider.';

// The standard 2027 course fee: the full certification course, not an early-bird offer.
export const PRICE = { now: '£375', amount: 375, currency: 'GBP' };

// The eight modules of the training day, in teaching order.
export const MODULES = [
  'Foundations, Warm-Up and Alignment',
  'Pilates Core Foundation',
  'Feet, Ankles, Knees and Hips',
  'Classical Barre Technique',
  'Barre Flow, Choreography and Cardio Conditioning',
  'Upper Body Strength and Arm Definition',
  'Leg Strength and Barre Conditioning',
  'Barre Stretch, Mobility and Recovery',
];

// Page routes. Relative, so they work at the domain root and in local previews.
export const ROUTES = {
  home: './',
  privacy: './privacy-policy',
  complaints: './complaints-policy',
  terms: './terms-and-conditions',
  masterclass: './masterclass',
};

export const NAV = [
  { href: '#method', label: 'The method' },
  { href: '#maggie', label: 'Maggie Paterson' },
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#dates', label: '2027 dates' },
  { href: '#faq', label: 'FAQs' },
];

export const external = { target: '_blank', rel: 'noopener' };
