import { sx } from '../lib/sx.js';
import { asset } from '../asset.js';
import { COURSES, EMAIL, MASTERCLASS, PRICE, ROUTES } from '../site.js';
import { SiteProvider } from './Site.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

// Hidden film page (linked from emails): the full UBA film (1080p, served from /media), the 2027 dates and the
// free Zoom class. Reachable only by its link (/film); noindex and left out of the sitemap.
export const FILM_SRC = 'media/uba-film-2027.mp4';
export const FILM_POSTER = 'media/uba-film-poster.jpg';

const S = {
  section: sx('background: var(--cream); color: var(--ink); padding: clamp(140px, 18vh, 180px) 0 clamp(64px, 9vh, 96px);'),
  inner: sx('max-width: 960px;'),
  lead: sx('margin: 16px 0 0; max-width: 640px; color: var(--muted);'),
  frame: sx('margin-top: 32px; border-radius: 16px; overflow: hidden; background: var(--ink); aspect-ratio: 16 / 9;'),
  video: sx('display: block; width: 100%; height: 100%; object-fit: cover; background: var(--ink);'),
  grid: sx('margin-top: 40px; display: grid; gap: 16px;'),
  card: sx('border-radius: 16px; background: var(--paper); padding: clamp(22px, 2.6vw, 32px);'),
  h: sx('margin: 0 0 14px;'),
  row: sx('display: flex; flex-direction: column; gap: 2px; padding: 12px 0; border-top: 1px solid var(--line);'),
  date: sx('font-weight: 600;'),
  meta: sx('color: var(--muted);'),
  dark: sx('display: inline-flex; align-items: center; min-height: 52px; padding: 0 26px; border-radius: 9999px; background: var(--ink); color: var(--paper); font-size: 15px; font-weight: 500; text-decoration: none;'),
  ghost: sx('display: inline-flex; align-items: center; min-height: 52px; padding: 0 26px; border-radius: 9999px; border: 1px solid var(--ink); color: var(--ink); font-size: 15px; font-weight: 500; text-decoration: none;'),
  btns: sx('margin-top: 20px; display: flex; gap: 12px; flex-wrap: wrap;'),
  foot: sx('margin: 28px 0 0; font-size: 14px; line-height: 1.6; color: var(--muted);'),
  link: sx('color: var(--ink);'),
};

export default function FilmPage() {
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
                <h1 className="t-h2" style={{ margin: 0 }}>Watch the UBA film.</h1>
                <p className="t-body" style={S.lead}>
                  Maggie Paterson on the UBA method, and what training with UK Barre Academy looks like. 3:45, with subtitles.
                </p>
                <div style={S.frame}>
                  <video
                    style={S.video}
                    src={asset(FILM_SRC)}
                    poster={asset(FILM_POSTER)}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label="UK Barre Academy film with Maggie Paterson, with subtitles"
                  />
                </div>
                <div className="fp-grid" style={S.grid}>
                  <div style={S.card}>
                    <h2 className="t-h3" style={S.h}>Train with us in 2027</h2>
                    {COURSES.map((c) => (
                      <div key={c.id} className="t-small" style={S.row}>
                        <span style={S.date}>{c.long}</span>
                        <span style={S.meta}>{c.venue}, {c.area} · {c.time}</span>
                      </div>
                    ))}
                    <div style={S.btns}>
                      <a className="btn" href={`${ROUTES.home}#dates`} style={S.dark}>Book your date · {PRICE.now} →</a>
                    </div>
                  </div>
                  <div style={S.card}>
                    <h2 className="t-h3" style={S.h}>{MASTERCLASS.title}</h2>
                    <p className="t-small" style={{ margin: 0 }}>
                      {MASTERCLASS.when}, {MASTERCLASS.time}. {MASTERCLASS.detail}.
                    </p>
                    <div style={S.btns}>
                      <a className="btn" href={ROUTES.masterclass} style={S.ghost}>Register free →</a>
                    </div>
                  </div>
                </div>
                <p style={S.foot}>
                  Questions? Email <a href={`mailto:${EMAIL}`} style={S.link}>{EMAIL}</a>.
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
