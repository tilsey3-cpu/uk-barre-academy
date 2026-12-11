import { sx } from '../lib/sx.js';
import { FOUNDERS_2026, TRAINED } from '../site.js';
import Picture from './Picture.jsx';

const GRADE = 'filter: saturate(0.85) contrast(1.04) sepia(0.06);';

const S = {
  section: sx('background: var(--cream); color: var(--ink);'),
  intro: sx('margin: 0; max-width: 460px; color: var(--muted);'),
  stats: sx('margin: clamp(28px, 4vh, 40px) 0 clamp(28px, 4vh, 40px); display: flex; flex-wrap: wrap; gap: 12px 48px;'),
  stat: sx('display: flex; align-items: baseline; gap: 12px;'),
  statL: sx('margin: 0; color: var(--muted);'),
  card: sx('margin: 0; border-radius: 16px; overflow: hidden; background: var(--paper); display: flex; flex-direction: column;'),
  photoWrap: sx('position: relative; overflow: hidden;'),
  photo: sx(`display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; ${GRADE}`),
  tag: sx('position: absolute; left: 12px; top: 12px; font-size: 13px; line-height: 18px; font-weight: 500; padding: 6px 12px; border-radius: 9999px; background: var(--ink); color: var(--paper); box-shadow: 0 0 0 1px rgba(255,255,255,0.35);'),
  body: sx('padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 4px;'),
  date: sx('font-size: 16px; line-height: 1.3; font-weight: 500; letter-spacing: -0.01em;'),
  venue: sx('font-size: 14px; line-height: 1.4; color: var(--muted);'),
};

// The four completed 2026 Founders training days: proof of the launch, ahead of the 2027 dates.
export default function Founders2026() {
  return (
    <section id="founders" className="panel" style={S.section}>
      <div className="w">
        <div className="split">
          <div style={{ maxWidth: 640 }}>
            <h2 className="rv t-h2" style={{ margin: 0 }}>Past courses.</h2>
          </div>
          <p className="rv t-body" style={S.intro}>
            Our 2026 Founders programme: four sold-out training days across London, training qualified movement
            professionals in the UBA Method.
          </p>
        </div>
        <div className="rv" style={S.stats}>
          <div style={S.stat}><span className="t-stat">{TRAINED}</span><p className="t-small" style={S.statL}>teachers trained</p></div>
          <div style={S.stat}><span className="t-stat">{FOUNDERS_2026.length}</span><p className="t-small" style={S.statL}>sold-out training days</p></div>
        </div>
        <ul className="fdr" style={{ margin: 0, padding: 0, listStyle: 'none' }} aria-label="Past courses, 2026">
          {FOUNDERS_2026.map((d) => (
            <li key={d.date} className="rv">
              <figure style={S.card}>
                <div className="zoom" style={S.photoWrap}>
                  <Picture
                    name={d.photo}
                    alt={d.alt}
                    sizes="(max-width: 520px) calc(100vw - 40px), (max-width: 1080px) calc(50vw - 48px), 300px"
                    style={{ ...S.photo, objectPosition: d.pos }}
                  />
                  <span style={S.tag}>Sold out</span>
                </div>
                <figcaption style={S.body}>
                  <span style={S.date}>{d.date}</span>
                  <span style={S.venue}>{d.venue}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
