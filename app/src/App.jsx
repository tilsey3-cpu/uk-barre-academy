import HomePage from './components/HomePage.jsx';
import PolicyPage from './components/PolicyPage.jsx';
import VideosPage from './components/VideosPage.jsx';
import MasterclassPage from './components/MasterclassPage.jsx';
import BookingConfirmedPage from './components/BookingConfirmedPage.jsx';
import FilmPage from './components/FilmPage.jsx';
import { VIDEOS_SLUG } from './videos.js';

export default function App({ page }) {
  if (page === 'home') return <HomePage />;
  if (page === VIDEOS_SLUG) return <VideosPage />;
  if (page === 'masterclass') return <MasterclassPage />;
  if (page === 'booking-confirmed') return <BookingConfirmedPage />;
  if (page === 'film') return <FilmPage />;
  return <PolicyPage slug={page} />;
}
