import { sx } from '../lib/sx.js';
import { COURSES, LATER_2027, MAX_PLACES, NEXT_DATE, PRICE, ROUTES, TYPEFORM_URL, external } from '../site.js';
import Picture from './Picture.jsx';
import BookLink from './BookLink.jsx';
import { Check } from './Icons.jsx';

const INCLUDES = [
  'Eight hours of practical, in-person training',
  'The eight-module UBA Method',
  'Comprehensive training manual',
  'Online practice resource library',
  'Practical video assessment and UBA certification',
  'Independent CPD accreditation',
];

const GRADE = 'filter: saturate(0.82) contrast(1.05) sepia(0.07);';

const S = {
  section: sx('background: var(--ink); color: var(--paper);'),
  head: sx('margin-bottom: clamp(32px, 5vh, 52px); align-items: flex-end;'),
  intro: sx('margin: 14px 0 0; max-width: 520px; color: rgba(255,255,255,0.78);'),
  headSide: sx('display: flex; flex-direction: column; align-items: flex-start; gap: 12px;'),
  interest: sx('display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.45); color: var(--paper); font-size: 14px; font-weight: 500; text-decoration: none; white-space: nowrap;'),
  interestNote: sx('margin: 0; font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.65); max-width: 260px;'),
  list: sx('margin: 0; padding: 0; list-style: none;'),
  card: sx('position: relative; height: 100%; border-radius: 16px; overflow: hidden; background: var(--warm); display: flex; flex-direction: column;'),
  media: sx('position: relative; aspect-ratio: 4 / 4.6; overflow: hidden;'),
  photo: sx(`position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; ${GRADE}`),
  scrim: sx('position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,13,11,0.55) 0%, rgba(14,13,11,0) 34%, rgba(14,13,11,0) 52%, rgba(14,13,11,0.82) 100%);'),
  top: sx('position: absolute; left: 18px; right: 18px; top: 16px; display: flex; justify-content: space-between; align-items: center; gap: 10px;'),
  pill: sx('display: inline-flex; align-items: center; gap: 7px; padding: 5px 11px; border-radius: 9999px; background: var(--cream); color: var(--ink); font-size: 13px; line-height: 18px; font-weight: 500;'),
  pillDark: sx('padding: 5px 11px; border-radius: 9999px; background: var(--ink); color: var(--paper); font-size: 13px; line-height: 18px; font-weight: 500;'),
  dot: sx('width: 6px; height: 6px; border-radius: 9999px; background: var(--success);'),
  when: sx('position: absolute; left: 20px; right: 20px; bottom: 18px; display: flex; align-items: flex-end; gap: 14px;'),
  day: sx('font-size: clamp(72px, 7.4vw, 112px); line-height: .8; font-weight: 300; letter-spacing: -0.04em; font-variant-numeric: tabular-nums;'),
  month: sx('display: flex; flex-direction: column; gap: 2px; padding-bottom: 4px;'),
  monthName: sx('font-size: clamp(22px, 2vw, 28px); line-height: 1; letter-spacing: -0.03em;'),
  weekday: sx('font-size: 14px; line-height: 1.3; color: rgba(255,255,255,0.78);'),
  body: sx('flex: 1; padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 16px;'),
  venue: sx('margin: 0; font-size: 17px; line-height: 1.3; font-weight: 500; letter-spacing: -0.01em;'),
  area: sx('margin: 3px 0 0; font-size: 14px; line-height: 1.4; color: rgba(255,255,255,0.72);'),
  facts: sx('margin: 0; padding: 12px 0 0; border-top: 1px solid rgba(255,255,255,0.14); display: flex; justify-content: space-between; gap: 12px; font-size: 13px; line-height: 1.4; color: rgba(255,255,255,0.78);'),
  price: sx('color: var(--paper); font-weight: 600;'),
  book: sx('margin-top: auto; display: flex; justify-content: center; align-items: center; min-height: 48px; border-radius: 9999px; background: var(--paper); color: var(--ink); font-size: 14px; font-weight: 500; text-decoration: none;'),
  band: sx('margin-top: 16px; border-radius: 16px; background: var(--cream); color: var(--ink); padding: clamp(22px, 2.6vw, 36px);'),
  bandHead: sx('display: flex; flex-direction: column; gap: 6px;'),
  bandPrice: sx('display: flex; align-items: baseline; gap: 12px;'),
  bandSub: sx('margin: 0; color: var(--muted);'),
  ticks: sx('margin: 0; padding: 0; list-style: none;'),
  li: sx('display: flex; gap: 10px; align-items: flex-start;'),
  tick: sx('flex: 0 0 auto; margin-top: 2px;'),
  bandFoot: sx('margin: clamp(18px, 2vw, 24px) 0 0; padding-top: 16px; border-top: 1px solid var(--line); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 24px; font-size: 13px; line-height: 1.5; color: var(--muted);'),
  link: sx('color: var(--ink);'),
  later: sx('margin-top: 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.18); padding: 18px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px;'),
  laterT: sx('margin: 0; font-size: 17px; line-height: 1.3; font-weight: 500; letter-spacing: -0.01em;'),
  laterD: sx('margin: 3px 0 0; font-size: 14px; line-height: 1.4; color: rgba(255,255,255,0.72);'),
  laterLink: sx('color: var(--paper); font-size: 14px; font-weight: 500; text-underline-offset: 4px; white-space: nowrap;'),
};

const dayOf = (c) => c.dayMonth.split(' ')[0];

// The 2027 season: three equal one-day intensives, each with its own Book button (its own terms step and
// Stripe link), one shared fee band, the autumn date still to be confirmed, and the interest form.
export default function DatesFee() {
  return (
    <section id="dates" className="panel dk" style={S.section}>
      <div className="w">
        <div className="split" style={S.head}>
          <div style={{ maxWidth: 680 }}>
            <h2 className="rv t-h2" style={{ margin: 0 }}>Train with us in 2027.</h2>
            <p className="rv t-body" style={S.intro}>
              Three one-day intensives in London dance studios, {NEXT_DATE.time}. Up to {MAX_PLACES} trainees on each
              date, {PRICE.now}.
            </p>
          </div>
          <div className="rv" style={S.headSide}>
            <a className="btn ghost" href={TYPEFORM_URL} {...external} style={S.interest}>Register your interest</a>
            <p style={S.interestNote}>Not ready to book? Leave your details and we’ll keep you updated.</p>
          </div>
        </div>

        <ol className="season" style={S.list} aria-label="2027 training dates">
          {COURSES.map((c) => (
            <li key={c.id} className="rv">
              <article className="lift" style={S.card} aria-label={`${c.long}, ${c.venue}, ${c.area}`}>
                <div className="zoom" style={S.media}>
                  <Picture
                    name={c.photo}
                    alt={c.alt}
                    sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1080px) calc(50vw - 48px), 400px"
                    style={{ ...S.photo, objectPosition: c.pos }}
                  />
                  <div style={S.scrim} />
                  <div style={S.top}>
                    <span style={S.pill}><span aria-hidden="true" style={S.dot} />Booking now</span>
                    {c.id === NEXT_DATE.id ? <span style={S.pillDark}>Next course</span> : null}
                  </div>
                  <div style={S.when} aria-hidden="true">
                    <span style={S.day}>{dayOf(c)}</span>
                    <span style={S.month}>
                      <span style={S.monthName}>{c.month}</span>
                      <span style={S.weekday}>{c.weekday} 2027</span>
                    </span>
                  </div>
                </div>
                <div style={S.body}>
                  <div>
                    <h3 style={S.venue}>{c.venue}</h3>
                    <p style={S.area}>{c.area}, London</p>
                  </div>
                  <p style={S.facts}>
                    <span>{c.time} · Up to {MAX_PLACES}</span>
                    <span style={S.price}>{PRICE.now}</span>
                  </p>
                  <BookLink course={c.id} style={S.book}>Book {c.dayMonth} →</BookLink>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="rv" style={S.later}>
          <div>
            <p style={S.laterT}>{LATER_2027.title}</p>
            <p style={S.laterD}>{LATER_2027.detail}</p>
          </div>
          <a href={TYPEFORM_URL} {...external} style={S.laterLink}>{LATER_2027.cta} →</a>
        </div>

        <div className="rv fee-band" style={S.band}>
          <div style={S.bandHead}>
            <p className="t-h3" style={{ margin: 0 }}>Every date includes</p>
            <div style={S.bandPrice}>
              <span className="t-stat">{PRICE.now}</span>
            </div>
            <p className="t-small" style={S.bandSub}>Course fee, a one-off enrolment. No compulsory annual membership, licence or per-class fees.</p>
          </div>
          <ul className="fee-ticks" style={S.ticks}>
            {INCLUDES.map((item) => (
              <li key={item} className="t-small" style={S.li}>
                <Check size={17} color="var(--success)" style={S.tick} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="rv" style={{ ...S.bandFoot, borderTop: 0, color: 'rgba(255,255,255,0.65)' }}>
          <span>
            Please read our <a href={ROUTES.terms} style={{ color: 'var(--paper)' }}>Terms &amp; Conditions</a> (including
            cancellations and refunds) before booking.
          </span>
          <span>Full arrival details are shared ahead of your training day.</span>
        </p>
      </div>
    </section>
  );
}
