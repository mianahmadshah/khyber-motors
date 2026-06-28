import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Layout from './components/layout/Layout';
import LoadingScreen from './components/ui/LoadingScreen';
import CustomCursor from './components/ui/CustomCursor';

import HomePage         from './pages/HomePage';
import VehiclesPage     from './pages/VehiclesPage';
import VehicleDetailPage from './pages/VehicleDetailPage';
import ServicesPage     from './pages/ServicesPage';
import GalleryPage      from './pages/GalleryPage';
import AboutPage        from './pages/AboutPage';
import ContactPage      from './pages/ContactPage';
import PricesPage       from './pages/PricesPage';
import NotFoundPage     from './pages/NotFoundPage';

gsap.registerPlugin(ScrollTrigger);

function PageWrap({ children }) {
  return (
    <motion.div
      initial={{ opacity:0, y:12 }}
      animate={{ opacity:1, y:0 }}
      exit={{ opacity:0, y:-12 }}
      transition={{ duration:0.35, ease:[0.22,1,0.36,1] }}
    >
      {children}
    </motion.div>
  );
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top:0, behavior:'instant' });
    setTimeout(() => ScrollTrigger.refresh(), 100);
  }, [pathname]);
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  return (
    <HelmetProvider>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {!loading && (
        <>
          <CustomCursor />
          <ScrollTop />
          <Layout>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/"            element={<PageWrap><HomePage /></PageWrap>} />
                <Route path="/vehicles"    element={<PageWrap><VehiclesPage /></PageWrap>} />
                <Route path="/vehicles/:id" element={<PageWrap><VehicleDetailPage /></PageWrap>} />
                <Route path="/services"    element={<PageWrap><ServicesPage /></PageWrap>} />
                <Route path="/gallery"     element={<PageWrap><GalleryPage /></PageWrap>} />
                <Route path="/about"       element={<PageWrap><AboutPage /></PageWrap>} />
                <Route path="/contact"     element={<PageWrap><ContactPage /></PageWrap>} />
                <Route path="/prices"      element={<PageWrap><PricesPage /></PageWrap>} />
                <Route path="*"            element={<PageWrap><NotFoundPage /></PageWrap>} />
              </Routes>
            </AnimatePresence>
          </Layout>
        </>
      )}
    </HelmetProvider>
  );
}
