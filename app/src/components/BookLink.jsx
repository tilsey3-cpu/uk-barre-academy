import { TYPEFORM_URL, courseById, external } from '../site.js';
import { useSite } from './Site.jsx';

// With a `course` (a COURSES id), opens the "Before you book" terms step for that date; the href is the
// no-JavaScript fallback (that date's Stripe link, or the interest form while it is not set).
// Without one, it is a general Book button: it goes to the 2027 dates so people choose their date.
export default function BookLink({ course, className = 'btn', style, children }) {
  const { openBook, home, setMenuOpen } = useSite();
  if (!course) {
    return (
      <a className={className} href={`${home}#dates`} onClick={() => setMenuOpen(false)} style={style}>
        {children}
      </a>
    );
  }
  const c = courseById(course);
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
