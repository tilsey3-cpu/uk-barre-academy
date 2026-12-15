import { useEffect, useState } from 'react';
import { sx } from '../lib/sx.js';
import { COURSES, EMAIL, PRICE, ROUTES } from '../site.js';
import { SiteProvider } from './Site.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { Check } from './Icons.jsx';

const NEXT = [
  'A payment receipt from Stripe arrives by email straight away.',
  'Your joining instructions, with the day’s schedule and arrival details, follow ahead of your training day.',
  'Your UK Barre Academy Instructor Training Manual is given to you on the day.',
];

const S = {
  section: sx('background: var(--cream); color: var(--ink); padding: clamp(140px, 18vh, 180px) 0 clamp(64px, 9vh, 96px);'),
  inner: sx('max-width: 720px;'),
  lead: sx('margin: 16px 0 0; color: var(--muted);'),
  card: sx('margin-top: 28px; border-radius: 16px; background: var(--ink); color: var(--paper); padding: clamp(22px, 2.6vw, 32px); display: flex; flex-direction: column; gap: 6px;'),
  pill: sx('align-self: flex-start; margin-bottom: 8px; padding: 5px 11px; border-radius: 9999px; background: var(--cream); color: var(--ink); font-size: 13px; line-height: 18px; font-weight: 500;'),
  date: sx('font-size: clamp(26px, 2.6vw, 36px); line-height: 1.1; letter-spacing: -0.03em;'),
  meta: sx('margin: 0; font-size: 15px; line-height: 1.5; color: rgba(255,255,255,0.8);'),
  list: sx('margin: 28px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px;'),
  li: sx('display: flex; gap: 10px; align-items: flex-start;'),
  tick: sx('flex: 0 0 auto; margin-top: 2px;'),
  foot: sx('margin: 28px 0 0; font-size: 14px; line-height: 1.6; color: var(--muted);'),
  link: sx('color: var(--ink);'),
};

// Where each date's Stripe Payment Link sends people after paying: /booking-confirmed?date=<COURSES id>.
// It shows the date and venue they paid for (read from the address after load, so the page stays SSR-safe).
export default function BookingConfirmedPage() {
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const id = new URLSearchParams(location.search).get('date');
    setCourse(COURSES.find((c) => c.id === id) || null);
  }, []);

  return (
    <SiteProvider home="./">
      <div id="top" className="u site">
        <div className="dk" style={{ position: 'absolute', inset: '0 0 auto', zIndex: 5, background: 'var(--ink)' }}>
          <Header />
        </div>
        <main id="main">
          <section style={S.section}>
            <div className="w">
              <div style={S.inner}>
                <h1 className="t-h2" style={{ margin: 0 }}>Your place is booked.</h1>
                <p className="t-body" style={S.lead}>
                  Thank you for booking your UK Barre Academy instructor training. We look forward to welcoming you to the
                  studio.
                </p>
                {course ? (
                  <div style={S.card}>
                    <span style={S.pill}>Paid · {PRICE.now}</span>
                    <span style={S.date}>{course.long}</span>
                    <p style={S.meta}>{course.venue}, {course.area}, London</p>
                    <p style={S.meta}>{course.time} · One training day, eight teaching hours</p>
                  </div>
                ) : null}
                <ul style={S.list}>
                  {NEXT.map((n) => (
                    <li key={n} className="t-small" style={S.li}>
                      <Check size={17} color="var(--success)" style={S.tick} />
                      {n}
                    </li>
                  ))}
                </ul>
                <p style={S.foot}>
                  Questions about your booking? Email <a href={`mailto:${EMAIL}`} style={S.link}>{EMAIL}</a>. Our{' '}
                  <a href={ROUTES.terms} style={S.link}>Terms &amp; Conditions</a> cover cancellations and transfers.
                </p>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </SiteProvider>
  );
}
