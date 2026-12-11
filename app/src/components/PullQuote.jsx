import { sx } from '../lib/sx.js';
import { REVIEW_CAPTION, TESTIMONIALS } from '../testimonials.js';

const S = {
  fig: sx('margin: clamp(32px, 5vh, 52px) auto 0; max-width: 720px; text-align: center;'),
  q: sx('margin: 0; font-size: clamp(20px, 1.8vw, 26px); line-height: 1.35; font-weight: 400; letter-spacing: -0.02em; text-wrap: balance;'),
  cap: sx('display: block; margin-top: 12px; font-size: 13px; line-height: 1.4;'),
};

// A trainee testimonial set between sections, quoted exactly as approved (by its title in testimonials.js).
export default function PullQuote({ title, dark = false }) {
  const t = TESTIMONIALS.find((x) => x.title === title);
  if (!t) return null;
  return (
    <figure className="rv" style={S.fig}>
      <blockquote style={S.q}>“{t.quote}”</blockquote>
      <figcaption style={{ ...S.cap, color: dark ? 'var(--quiet)' : 'var(--muted)' }}>{REVIEW_CAPTION}</figcaption>
    </figure>
  );
}
