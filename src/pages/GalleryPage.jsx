import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { useScrollAnimation } from '../hooks/useAnimations';
import { GALLERY } from '../constants';

const ALL_GALLERY = [
  ...GALLERY,
  { src: 'https://suzukikhybermotors.pk/images/white_minivan_parked_outside.webp', alt: 'Suzuki Every' },
  { src: 'https://suzukikhybermotors.pk/images/fronx.webp', alt: 'Fronx Hybrid' },
];

export default function GalleryPage() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const headRef = useScrollAnimation({ y: 30, opacity: 0 });

  const prev = () => setLightboxIdx((i) => (i - 1 + ALL_GALLERY.length) % ALL_GALLERY.length);
  const next = () => setLightboxIdx((i) => (i + 1) % ALL_GALLERY.length);

  return (
    <>
      <Helmet>
        <title>Gallery | Khyber Motors Suzuki</title>
        <meta name="description" content="Photo gallery of Khyber Motors Suzuki showroom, vehicles, and service center in Charsadda KPK." />
      </Helmet>

      {/* Hero */}
      <section className="pt-36 pb-16 relative" style={{ background: 'linear-gradient(135deg,#05050A,#0A0A18)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={headRef}>
          <span className="section-tag mb-4">Visual Showcase</span>
          <h1 className="font-montserrat font-black text-5xl md:text-7xl text-white">
            Our <span className="gradient-text">Gallery</span>
          </h1>
        </div>
      </section>

      {/* Masonry grid */}
      <section className="py-8 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {ALL_GALLERY.map((item, i) => (
              <motion.div
                key={i}
                className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}
                onClick={() => setLightboxIdx(i)}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  style={{ minHeight: i % 3 === 0 ? '280px' : '200px', background: '#0A0A15' }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-suzuki-dark/0 group-hover:bg-suzuki-dark/50 transition-all duration-400 flex items-end p-4">
                  <p className="font-montserrat text-sm font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400">
                    {item.alt}
                  </p>
                </div>
                {/* Blue tint */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-400"
                  style={{ background: 'rgba(26,86,219,0.3)' }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className="fixed inset-0 z-[9000] flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            {/* Close */}
            <button
              className="absolute top-6 right-6 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:text-suzuki-electric transition-colors z-10"
              onClick={() => setLightboxIdx(null)}
            >
              <HiX size={20} />
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:text-suzuki-electric transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <HiChevronLeft size={24} />
            </button>

            {/* Image */}
            <motion.img
              key={lightboxIdx}
              src={ALL_GALLERY[lightboxIdx].src}
              alt={ALL_GALLERY[lightboxIdx].alt}
              className="max-w-4xl max-h-[85vh] w-full object-contain rounded-xl px-20"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next */}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:text-suzuki-electric transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <HiChevronRight size={24} />
            </button>

            {/* Counter */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
              <p className="font-orbitron text-xs text-white/30 tracking-widest">
                {lightboxIdx + 1} / {ALL_GALLERY.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
