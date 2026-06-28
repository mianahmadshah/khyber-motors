import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowRight, HiX, HiZoomIn } from 'react-icons/hi';
import { GALLERY } from '../../constants';

export default function GalleryPreview() {
  const [lightbox, setLightbox] = useState(null);
  const preview = GALLERY.slice(0, 6);

  return (
    <section className="py-24" style={{ background:'#0A0B14' }} id="gallery">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <span className="section-tag mb-3">Gallery</span>
            <h2 className="font-montserrat font-black text-white" style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>
              Visual <span style={{ color:'#E31837' }}>Showcase</span>
            </h2>
          </div>
          <Link to="/gallery" className="btn-outline-red inline-flex items-center gap-2 text-sm py-3">
            Full Gallery <HiArrowRight size={13}/>
          </Link>
        </motion.div>

        {/* Grid layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {preview.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity:0, scale:0.96 }} whileInView={{ opacity:1, scale:1 }}
              viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.5, delay:i*0.07 }}
              className={`group relative overflow-hidden rounded-xl cursor-pointer ${i===0?'col-span-2 md:col-span-1 row-span-2':''}`}
              onClick={() => setLightbox(item)}
            >
              <div className={`${i===0?'h-72 md:h-full min-h-[280px]':'h-44'} w-full`}
                style={{ background:'#0A0D1A' }}>
                <img src={item.src} alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-108"
                  loading="lazy"/>
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex flex-col items-center justify-center gap-2"
                style={{ background:'rgba(4,5,10,0.65)' }}>
                <HiZoomIn size={28} className="text-white/80"/>
                <p className="font-montserrat text-sm font-semibold text-white">{item.alt}</p>
              </div>
              {/* Red corner accent */}
              <div className="absolute top-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-400"
                style={{ background:'#E31837' }}/>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[9000] flex items-center justify-center p-6"
            style={{ background:'rgba(0,0,0,0.92)', backdropFilter:'blur(20px)' }}
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-5 right-5 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-suzuki-red transition-colors"
              onClick={() => setLightbox(null)}>
              <HiX size={20}/>
            </button>
            <motion.img src={lightbox.src} alt={lightbox.alt}
              className="max-w-4xl max-h-[88vh] w-full object-contain rounded-xl"
              initial={{ scale:0.88, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0.9, opacity:0 }}
              transition={{ duration:0.3 }}
              onClick={e => e.stopPropagation()}/>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
