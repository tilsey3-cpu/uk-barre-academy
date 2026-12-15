import { useEffect } from 'react';
import { sx } from '../lib/sx.js';
import { CAMPAIGN, MASTERCLASS, NEXT_DATE, PRICE, TRAINED } from '../site.js';
import { SiteProvider } from './Site.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Picture from './Picture.jsx';
import PullQuote from './PullQuote.jsx';
import MasterclassSignup from './MasterclassSignup.jsx';
import { Check } from './Icons.jsx';

const LEARN = [
  'The classical ballet foundations behind the UBA Method',
  'How a UBA class is structured, from warm-up to cool-down',
  'Alignment and technique cues you can use straight away',
  'How the instructor training course and certification work',
];

const S = {
  hero: sx('position: relative; overflow: hidden; background: var(--ink); color: var(--paper); min-height: clamp(520px, 72vh, 720px); display: flex; align-items: flex-end;'),
  photo: sx('position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; filter: saturate(0.8) contrast(1.05) sepia(0.08);'),
  shade: sx('position: absolute; inset: 0; background: linear-gradient(0deg, rgba(14,13,11,0.9) 0%, rgba(14,13,11,0.45) 55%, rgba(14,13,11,0.2) 100%);'),
  inner: sx('position: relative; padding-top: 120px; padding-bottom: clamp(40px, 7vh, 72px);'),
  h1: sx('margin: 0; max-width: 820px;'),
  lead: sx('margin: 18px 0 0; max-width: 560px; color: rgba(255,255,255,0.88);'),
  when: sx('margin-top: 26px; display: inline-flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; padding: 14px 18px; border-radius: 14px; background: var(--warm); border: 1px solid rgba(255,255,255,0.14);'),
  whenMain: sx('font-size: 17px; line-height: 1.3; font-weight: 500;'),
  whenSub: sx('font-size: 14px; color: rgba(255,255,255,0.75);'),
  btn: sx('display: inline-flex; align-items: center; min-height: 52px; padding: 0 26px; border-radius: 9999px; background: var(--paper); color: var(--ink); font-size: 15px; font-weight: 500; text-decoration: none;'),
  btns: sx('margin-top: 22px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center;'),
  note: sx('font-size: 13px; color: rgba(255,255,255,0.72);'),
  body: sx('background: var(--cream);'),
  figure: sx('margin: 0; position: sticky; top: 96px; border-radius: 16px; overflow: hidden; background: var(--ink);'),
  maggie: sx('display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 30%; filter: saturate(0.85) contrast(1.04) sepia(0.06);'),
  figcap: sx('padding: 12px 16px; font-size: 13px; color: rgba(255,255,255,0.78);'),
  stack: sx('display: flex; flex-direction: column; gap: 16px; min-width: 0;'),
  grid: sx('display: grid; gap: 16px;'),
  box: sx('border-radius: 16px; background: var(--paper); padding: clamp(22px, 2.6vw, 36px); display: flex; flex-direction: column; gap: 14px;'),
  list: sx('margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px;'),
  li: sx('display: flex; gap: 10px; align-items: flex-start;'),
  tick: sx('flex: 0 0 auto; margin-top: 2px;'),
  muted: sx('margin: 0; color: var(--muted);'),
  dark: sx('border-radius: 16px; background: var(--ink); color: var(--paper); padding: clamp(22px, 2.6vw, 36px); display: flex; flex-direction: column; gap: 14px;'),
  darkMuted: sx('margin: 0; color: rgba(255,255,255,0.78);'),
  darkBtn: sx('align-self: flex-start; display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; border-radius: 9999px; background: var(--paper); color: var(--ink); font-size: 14px; font-weight: 500; text-decoration: none;'),
};

// Registration page for the free January online masterclass. The form (MASTERCLASS.formUrl) also builds the
// mailing list; until it is set, registration goes to the general interest form.
export default function MasterclassPage() {

  useEffect(() => {
    try { history.scrollRestoration = 'manual'; } catch { /* unsupported */ }
    if (!location.hash) scrollTo(0, 0);
  }, []);

  return (
    <SiteProvider home="./">
      <div id="top" className="u site">
        <div className="dk" style={{ position: 'absolute', inset: '0 0 auto', zIndex: 5 }}>
          <Header />
        </div>
        <main id="main">
          <section className="dk" style={S.hero}>
            <Picture name="barre-certification-training-mirror-studio" alt="" sizes="100vw" priority style={S.photo} />
            <div style={S.shade} />
            <div className="w" style={S.inner}>
              <h1 className="t-hero" style={S.h1}>{MASTERCLASS.title}.</h1>
              <p className="t-lead" style={S.lead}>
                An introduction to the UBA Method with founder Maggie Paterson. {CAMPAIGN.lines.join(' ')}
              </p>
              <div style={S.when}>
                <span style={S.whenMain}>{MASTERCLASS.when}</span>
                <span style={S.whenSub}>Online · Free · {MASTERCLASS.detail}</span>
              </div>
              <div style={S.btns}>
                <a className="btn" href="#register" style={S.btn}>Register free →</a>
                <span style={S.note}>Free to join. We’ll email your joining link.</span>
              </div>
            </div>
          </section>
          <section className="panel" style={S.body}>
            <div className="w">
              <div className="mc-grid">
                <figure className="rv zoom" style={S.figure}>
                  <Picture
                    name="maggie-paterson-teaching-barre-instructor-training"
                    alt="Maggie Paterson demonstrating a retiré balance while teaching a UBA training day"
                    sizes="(max-width: 760px) calc(100vw - 40px), 420px"
                    style={S.maggie}
                  />
                  <figcaption style={S.figcap}>Maggie Paterson, founder of UK Barre Academy</figcaption>
                </figure>
                <div style={S.stack}>
                  <MasterclassSignup />
                  <div style={S.box}>
                    <h2 className="t-h3" style={{ margin: 0 }}>What the masterclass covers</h2>
                    <ul style={S.list}>
                      {LEARN.map((l) => (
                        <li key={l} className="t-small" style={S.li}>
                          <Check color="var(--success)" style={S.tick} />
                          {l}
                        </li>
                      ))}
                    </ul>
                    <p className="t-small" style={S.muted}>
                      Suitable for Pilates and yoga teachers, personal trainers, group exercise instructors, dance teachers
                      and qualified fitness professionals. Wear comfortable clothing and have a chair or barre to hand.
                    </p>
                  </div>
                  <div className="dk" style={S.dark}>
                    <h2 className="t-h3" style={{ margin: 0 }}>Then train with us in 2027</h2>
                    <p className="t-small" style={S.darkMuted}>
                      One training day with eight teaching hours, then practice video library access, Zoom support and
                      practical certification. {TRAINED} teachers trained in our 2026 Founders programme.
                    </p>
                    <p className="t-small" style={S.darkMuted}>
                      Next course: {NEXT_DATE.long}, {NEXT_DATE.venue}, {NEXT_DATE.area} · {PRICE.now}
                    </p>
                    <a className="btn" href="./#dates" style={S.darkBtn}>See 2027 dates →</a>
                  </div>
                </div>
              </div>
              <PullQuote title="Exceeded my expectations" />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </SiteProvider>
  );
}
