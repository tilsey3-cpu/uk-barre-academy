import { COURSES, PRICE } from './site.js';
import { POLICIES, POLICY_ORDER } from './policies.js';
import { VIDEOS_SLUG } from './videos.js';

// Every route that gets pre-rendered. `file` is the HTML written to dist/ (served at the extensionless path).
export const PAGES = {
  home: {
    file: 'index.html',
    path: '/',
    // Google shows about 60 characters of a title and 155 of a description.
    title: 'UK Barre Academy | Raising the Standard of Barre Education',
    description: `CPD-accredited Barre instructor training in London, rooted in ballet. 2027 dates: ${COURSES.map((c) => c.dayMonth).join(', ')}. ${PRICE.now}, booking now.`,
  },
  'booking-confirmed': {
    file: 'booking-confirmed.html',
    path: '/booking-confirmed',
    title: 'Booking Confirmed | UK Barre Academy',
    description: 'Your UK Barre Academy instructor training place is booked.',
    hidden: true,
  },
  film: {
    file: 'film.html',
    path: '/film',
    title: 'Watch the UBA Film | UK Barre Academy',
    description: 'Watch the UK Barre Academy film with Maggie Paterson, and see the 2027 training dates.',
    hidden: true,
  },
  masterclass: {
    file: 'masterclass.html',
    path: '/masterclass',
    title: 'Free Zoom Barre Class, 5 January | UK Barre Academy',
    description: 'A free live Zoom barre class with Maggie Paterson on Tuesday 5 January 2027, 7–8pm, introducing the UBA Method. Register for your place.',
  },
  ...Object.fromEntries(
    POLICY_ORDER.map((slug) => [
      slug,
      { file: `${slug}.html`, path: `/${slug}`, title: POLICIES[slug].docTitle, description: POLICIES[slug].description },
    ])
  ),
  // Hidden: only reachable by its link. Left out of the sitemap and marked noindex.
  [VIDEOS_SLUG]: {
    file: `${VIDEOS_SLUG}.html`,
    path: `/${VIDEOS_SLUG}`,
    hidden: true,
    title: 'Practice library | UK Barre Academy',
    description: 'Practice videos from Maggie Paterson for UK Barre Academy trainees.',
  },
};

export const pageFromPath = (pathname) => {
  const slug = pathname.replace(/^.*\//, '').replace(/\.html$/, '');
  return PAGES[slug] ? slug : 'home';
};
