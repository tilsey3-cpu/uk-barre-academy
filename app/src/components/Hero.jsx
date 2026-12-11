import { useEffect, useRef } from 'react';
import { asset } from '../asset.js';
import { sx } from '../lib/sx.js';
import { CAMPAIGN, COURSES, NEXT_DATE, PRICE, TRAINED } from '../site.js';
import Picture from './Picture.jsx';
import BookLink from './BookLink.jsx';
import { CimspaLogo, CpdBadge } from './Accreditation.jsx';

const S = {
  section: sx('background: var(--warm); color: var(--paper);'),
  shade1: sx('position: absolute; inset: 0; background: rgba(16,13,10,0.28);'),
  shade2: sx('position: absolute; inset: 0; background: linear-gradient(180deg, rgba(16,13,10,0.62) 0%, rgba(16,13,10,0.12) 28%, rgba(16,13,10,0.14) 52%, rgba(16,13,10,0.78) 100%);'),
  shade3: sx('position: absolute; inset: 0; background: radial-gradient(ellipse 60% 50% at 18% 85%, rgba(20,16,12,0.35) 0%, rgba(20,16,12,0) 100%);'),
  main: sx('position: relative; z-index: 2;'),
  h1: sx('margin: 0; max-width: 900px;'),
  marks: sx('margin-top: 22px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 22px; animation-delay: .75s;'),
  lead: sx('margin: 18px 0 0; max-width: 460px; color: rgba(255,255,255,0.9); animation-delay: .65s;'),
  card: sx('display: block; color: var(--paper); padding: 20px; border-radius: 18px; background: var(--warm); border: 1px solid rgba(255,255,255,0.14);'),
  cardTop: sx('display: flex; justify-content: space-between; align-items: center; gap: 10px;'),
  cardLabel: sx('color: rgba(255,255,255,0.75);'),
  badge: sx('display: inline-flex; align-items: center; gap: 7px; padding: 5px 11px; border-radius: 9999px; background: var(--cream); color: var(--ink); font-size: 13px; line-height: 18px; font-weight: 500;'),
  dot: sx('width: 6px; height: 6px; border-radius: 9999px; background: var(--success);'),
  dates: sx('margin: 14px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column;'),
  row: sx('display: flex; align-items: center; gap: 14px; padding: 10px 0; border-top: 1px solid rgba(255,255,255,0.12); color: var(--paper); text-decoration: none;'),
  rowDay: sx('flex: 0 0 44px; font-size: 32px; line-height: 1; font-weight: 300; letter-spacing: -0.04em; font-variant-numeric: tabular-nums;'),
  rowText: sx('flex: 1; display: flex; flex-direction: column; gap: 1px; min-width: 0;'),
  rowMonth: sx('font-size: 16px; line-height: 1.2; font-weight: 500;'),
  rowVenue: sx('font-size: 13px; line-height: 1.3; color: rgba(255,255,255,0.72);'),
  rowArrow: sx('flex: 0 0 auto; font-size: 15px; color: rgba(255,255,255,0.8);'),
  meta: sx('display: block; margin-top: 6px; font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.8);'),
  now: sx('font-weight: 600; color: var(--paper);'),
  cta: sx('text-decoration: none; display: flex; justify-content: center; align-items: center; margin-top: 16px; min-height: 44px; border-radius: 9999px; background: var(--paper); color: var(--ink); font-size: 14px; font-weight: 500;'),
  next: sx('margin-top: 10px; display: flex; flex-direction: column; gap: 14px; padding: 18px 20px 20px; border-radius: 18px; background: var(--warm); border: 1px solid rgba(255,255,255,0.14); color: var(--paper); text-decoration: none;'),
  nextText: sx('display: flex; flex-direction: column; gap: 2px; min-width: 0;'),
  nextTitle: sx('font-size: 17px; line-height: 1.25; letter-spacing: -0.01em;'),
  nextSub: sx('font-size: 13px; line-height: 1.4; color: rgba(255,255,255,0.75);'),
  nextCta: sx('display: flex; justify-content: center; align-items: center; min-height: 44px; border-radius: 9999px; background: var(--cream); color: var(--ink); font-size: 14px; font-weight: 500;'),
};

const MOBILE = '(max-width: 760px)';

export default function Hero() {
  const videoRef = useRef(null);

  // The poster is the first paint; the film loads afterwards, and never under reduced motion.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.muted = true;
    v.src = asset(matchMedia(MOBILE).matches ? 'media/uba-hero-web-mobile.mp4' : 'media/uba-hero-web.mp4');
    const show = () => v.classList.add('on');
    v.addEventListener('playing', show);
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
    return () => v.removeEventListener('playing', show);
  }, []);

  return (
    <section className="hero dk" style={S.section}>
      <Picture
        name="uk-barre-academy-barre-instructor-training-london"
        alt=""
        sizes="(max-width: 760px) 200vw, 100vw"
        priority
        className="hero-media"
      />
      <video ref={videoRef} className="hero-media hero-vid" autoPlay muted loop playsInline preload="none" aria-hidden="true" />
      <div style={S.shade1} />
      <div style={S.shade2} />
      <div style={S.shade3} />

      {/* Room for the fixed header, which HomePage renders once. */}
      <div aria-hidden="true" style={{ height: 80, flex: '0 0 auto' }} />

      <div className="w wide hero-main" style={S.main}>
        <div className="hero-foot">
          <div className="hero-head" style={{ minWidth: 0 }}>
            <h1 className="t-hero" style={S.h1}>
              <span className="ln"><span style={{ animationDelay: '.3s' }}>Raising the standard</span></span>
              <span className="ln"><span style={{ animationDelay: '.45s' }}>of Barre education.</span></span>
            </h1>
            <p className="rise t-lead" style={S.lead}>
              {CAMPAIGN.lines.join(' ')} CPD-accredited Barre instructor certification, with {TRAINED} teachers trained
              in our 2026 Founders programme.
            </p>
            <div className="rise hero-marks" style={S.marks}>
              <CimspaLogo white eager height={36} />
              <CpdBadge />
            </div>
          </div>
          <div className="rise hero-card" style={{ animationDelay: '.8s' }}>
          <div className="hc" style={S.card}>
            <span style={S.cardTop}>
              <span className="t-label" style={S.cardLabel}>2027 training dates</span>
              <span style={S.badge}><span aria-hidden="true" style={S.dot} />Booking now</span>
            </span>
            <ul style={S.dates}>
              {COURSES.map((c) => (
                <li key={c.id}>
                  <BookLink course={c.id} className="btn hc-row" style={S.row}>
                    <span style={S.rowDay}>{c.dayMonth.split(' ')[0]}</span>
                    <span style={S.rowText}>
                      <span style={S.rowMonth}>{c.month}</span>
                      <span style={S.rowVenue}>{c.area}</span>
                    </span>
                    <span aria-hidden="true" style={S.rowArrow}>→</span>
                  </BookLink>
                </li>
              ))}
            </ul>
            <span style={S.meta}>
              One-day intensive · {NEXT_DATE.time} · <b style={S.now}>{PRICE.now}</b>
            </span>
            <a className="btn hc-cta" href="#dates" style={S.cta}>See the 2027 dates →</a>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
