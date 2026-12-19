import { Route, Routes } from 'react-router-dom';
import ScrollThread from './components/ScrollThread';
import SiteNav from './components/SiteNav';
import ConesPage from './pages/ConesPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollThread />
      <SiteNav />
      <main id="main" className="shell main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cones" element={<ConesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="shell site-footer__inner">
          <p className="site-footer__mark">Weight, fire, record.</p>
          <p className="site-footer__note">
            Glazewright Cone Chart — a glaze-room reference for studio potters. Recipes, cone values
            and test tiles ship with the page; nothing is fetched at runtime.
          </p>
        </div>
      </footer>
    </>
  );
}
