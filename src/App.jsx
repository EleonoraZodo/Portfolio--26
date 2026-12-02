import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Story from './pages/Story';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import University from './pages/University';
import References from './pages/References';
import { useLang } from './i18n';

// Unique, descriptive tab title per page (WCAG 2.4.2 Page Titled)
function pageTitle(pathname, t, c) {
  const base = `${c.profile.name} · ${t('title.portfolio')}`;
  if (pathname === '/story') return `${t('nav.about')} · ${base}`;
  if (pathname === '/projects') return `${t('nav.projects')} · ${base}`;
  if (pathname === '/university') return `${c.masterHci.title} · ${base}`;
  if (pathname === '/references') return `${t('nav.references')} · ${base}`;
  const slug = pathname.match(/^\/projects\/(.+)$/)?.[1];
  const p = slug && c.projects.find((x) => x.slug === slug);
  if (p) return `${p.title} · ${base}`;
  return base;
}

function RouteEffects() {
  const { pathname } = useLocation();
  const { t, c } = useLang();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    document.title = pageTitle(pathname, t, c);
  }, [pathname, t, c]);
  return null;
}

/** First focusable element: jumps keyboard users past the navbar (WCAG 2.4.1). */
function SkipLink() {
  const { t } = useLang();
  return (
    <Box
      component="a"
      href="#main"
      onClick={(e) => {
        // The site uses hash routing, so move focus instead of changing the URL hash
        e.preventDefault();
        const main = document.getElementById('main');
        main?.focus();
        main?.scrollIntoView();
      }}
      sx={{
        position: 'absolute',
        left: 16,
        top: -100,
        zIndex: 2000,
        px: 2,
        py: 1.5,
        borderRadius: 1,
        bgcolor: '#1d1d1f',
        color: '#fff',
        fontWeight: 600,
        textDecoration: 'none',
        '&:focus': { top: 12 },
      }}
    >
      {t('a11y.skip')}
    </Box>
  );
}

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SkipLink />
      <RouteEffects />
      <NavBar />
      <Box component="main" id="main" tabIndex={-1} sx={{ flexGrow: 1, '&:focus': { outline: 'none' } }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/university" element={<University />} />
          <Route path="/references" element={<References />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Box>
      <Footer />
    </Box>
  );
}
