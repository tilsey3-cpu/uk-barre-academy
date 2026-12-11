import { NEXT_DATE, TYPEFORM_URL, courseById, external } from '../site.js';
import { useSite } from './Site.jsx';

// Every Book button opens the "Before you book" terms step for its date (`course` is a COURSES id; default:
// the focus date). The href is the no-JavaScript fallback: that date's Stripe link, or the interest form
// while the link is not yet set.
export default function BookLink({ course, className = 'btn', style, children }) {
  const { openBook } = useSite();
  const c = course ? courseById(course) : NEXT_DATE;
  return (
    <a
      className={className}
      href={c.stripe || TYPEFORM_URL}
      {...external}
      aria-haspopup="dialog"
      onClick={(e) => openBook(e, c.id)}
      style={style}
    >
      {children}
    </a>
  );
}
