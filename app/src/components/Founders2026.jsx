import { useEffect, useRef } from 'react';
import { sx } from '../lib/sx.js';
import { FOUNDERS_2026, MODULES, TRAINED } from '../site.js';
import { REVIEW_CAPTION, TESTIMONIALS } from '../testimonials.js';
import Picture from './Picture.jsx';

const GRADE = 'filter: saturate(0.85) contrast(1.04) sepia(0.06);';

// Facts already stated elsewhere on the page, gathered as the programme's record.
const RECORD = [
  { n: TRAINED, l: 'movement professionals trained' },
  { n: String(FOUNDERS_2026.length), l: 'training days, every one sold out' },
  { n: String(MODULES.length), l: 'modules taught on each day' },
  { n: '2026', l: 'the year UK Barre Academy launched' },
];

const QUOTE = TESTIMONIALS.find((t) => t.title === 'Well-balanced training');

const S = {
  // The ink of the dates section fades into cream as you scroll, instead of a hard edge.
  section: sx('position: relative; color: var(--ink); background-color: var(--cream); background-color: color-mix(in oklab, var(--ink), var(--cream) calc(var(--t, 1) * 100%)); background-image: linear-gradient(180deg, var(--ink) 0, rgba(14,13,11,0) clamp(180px, 26vh, 280px)); padding-top: clamp(150px, 20vh, 220px);'),
  content: sx('opacity: var(--o, 1);'),
  head: sx('display: grid; gap: 20px 64px; align-items: end;'),
  h2: sx('margin: 0;'),
  lead: sx('margin: 0; max-width: 460px; color: var(--muted);'),
  record: sx('margin: clamp(36px, 5vh, 56px) 0 clamp(36px, 5vh, 56px); padding: 0; list-style: none; display: grid; border-top: 1px solid var(--line);'),
  recItem: sx('padding: 18px 20px 0 0; display: flex; flex-direction: column; gap: 6px;'),
  recN: sx('font-size: clamp(40px, 4.4vw, 64px); line-height: 1; font-weight: 300; letter-spacing: -0.04em; font-variant-numeric: tabular-nums;'),
  recL: sx('margin: 0; font-size: 14px; line-height: 1.4; color: var(--muted); max-width: 200px;'),
  grid: sx('margin: 0; padding: 0; list-style: none;'),
  card: sx('position: relative; margin: 0; border-radius: 16px; overflow: hidden; background: var(--ink); color: var(--paper); aspect-ratio: 16 / 11;'),
  photo: sx(`position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; ${GRADE}`),
  scrim: sx('position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,13,11,0.42) 0%, rgba(14,13,11,0) 30%, rgba(14,13,11,0) 48%, rgba(14,13,11,0.86) 100%);'),
  tag: sx('position: absolute; left: 18px; top: 16px; font-size: 13px; line-height: 18px; font-weight: 500; padding: 6px 12px; border-radius: 9999px; background: var(--cream); color: var(--ink);'),
  cap: sx('position: absolute; left: 22px; right: 22px; bottom: 20px; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 10px 20px;'),
  when: sx('display: flex; align-items: flex-end; gap: 14px;'),
  day: sx('font-size: clamp(64px, 6.4vw, 104px); line-height: .8; font-weight: 300; letter-spacing: -0.04em; font-variant-numeric: tabular-nums;'),
  month: sx('display: flex; flex-direction: column; gap: 2px; padding-bottom: 3px;'),
  monthName: sx('font-size: clamp(22px, 2vw, 30px); line-height: 1; letter-spacing: -0.03em;'),
  sub: sx('font-size: 14px; line-height: 1.3; color: rgba(255,255,255,0.78);'),
  venue: sx('font-size: 14px; line-height: 1.4; color: rgba(255,255,255,0.9); text-align: right;'),
  quote: sx('margin: clamp(40px, 6vh, 64px) auto 0; max-width: 760px; text-align: center;'),
  q: sx('margin: 0; font-size: clamp(22px, 2vw, 30px); line-height: 1.3; letter-spacing: -0.02em; text-wrap: balance;'),
  qCap: sx('display: block; margin-top: 12px; font-size: 13px; color: var(--muted);'),
};

// Past courses: the four sold-out 2026 Founders training days, as a record of the launch.
export default function Founders2026() {
  const ref = useRef(null);

  // As the section scrolls in, its ground turns from the ink of the dates above to cream, and the content
  // fades up once the ground is light enough to read on. Reduced motion: cream from the start.
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (innerHeight * 0.9 - r.top) / (innerHeight * 0.8)));
      const eased = t * t * (3 - 2 * t);
      el.style.setProperty('--t', eased.toFixed(3));
      el.style.setProperty('--o', Math.min(1, Math.max(0, (eased - 0.35) / 0.5)).toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} id="founders" className="panel founders-s" style={S.section}>
      <div className="w" style={S.content}>
        <div className="fhead" style={S.head}>
          <h2 className="rv t-h2" style={S.h2}>Past courses.</h2>
          <p className="rv t-body" style={S.lead}>
            Our 2026 Founders programme sold out on every date. Four training days in London studios, where the first UBA
            instructors trained in the method.
          </p>
        </div>

        <ul className="frec rv" style={S.record} aria-label="The 2026 Founders programme in numbers">
          {RECORD.map((r) => (
            <li key={r.l} style={S.recItem}>
              <span style={S.recN}>{r.n}</span>
              <p style={S.recL}>{r.l}</p>
            </li>
          ))}
        </ul>

        <ul className="fdr" style={S.grid} aria-label="Past courses, 2026">
          {FOUNDERS_2026.map((d) => (
            <li key={d.id} className="rv">
              <figure className="zoom" style={S.card}>
                <Picture
                  name={d.photo}
                  alt={d.alt}
                  sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1280px) calc(50vw - 64px), 600px"
                  style={{ ...S.photo, objectPosition: d.pos }}
                />
                <div style={S.scrim} />
                <span style={S.tag}>Sold out</span>
                <figcaption style={S.cap}>
                  <span style={S.when}>
                    {d.day ? <span style={S.day}>{d.day}</span> : null}
                    <span style={S.month}>
                      <span style={S.monthName}>{d.month}</span>
                      <span style={S.sub}>{d.sub}</span>
                    </span>
                  </span>
                  {d.venue ? <span style={S.venue}>{d.venue}</span> : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        {QUOTE ? (
          <figure className="rv" style={S.quote}>
            <blockquote style={S.q}>“{QUOTE.quote}”</blockquote>
            <figcaption style={S.qCap}>{REVIEW_CAPTION}</figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
