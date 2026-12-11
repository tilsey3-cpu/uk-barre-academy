import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import MobileMenu from './MobileMenu.jsx';
import BookDialog from './BookDialog.jsx';
import { NEXT_DATE } from '../site.js';

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

// Owns the mobile menu and the "Before you book" dialog for a page. `home` is the
// prefix for links back to homepage sections: '' on the homepage, './' elsewhere.
export function SiteProvider({ home, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [courseId, setCourseId] = useState(NEXT_DATE.id);
  const opener = useRef(null);

  const openBook = useCallback((e, id) => {
    e.preventDefault();
    if (id) setCourseId(id);
    opener.current = e.currentTarget;
    setMenuOpen(false);
    setBookOpen(true);
  }, []);

  const value = useMemo(() => ({ home, menuOpen, setMenuOpen, openBook }), [home, menuOpen, openBook]);

  return (
    <SiteContext.Provider value={value}>
      {children}
      <MobileMenu />
      <BookDialog open={bookOpen} onOpenChange={setBookOpen} opener={opener} courseId={courseId} />
    </SiteContext.Provider>
  );
}
