import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { HiArrowRight, HiChevronRight } from 'react-icons/hi';
import { FiChevronDown } from 'react-icons/fi';

const SLIDES = [
  {
    id: 'fronx',
    badge: 'NEW · SMART HYBRID',
    headline1: 'Suzuki',
    headline2: 'Fronx',
    sub: 'The future of compact SUVs arrives in Pakistan',
    specs: [{ l:'Engine', v:'1.5L Hybrid' }, { l:'Trans', v:'6-Speed AT' }, { l:'Power', v:'101 hp' }],
    price: 'From Rs 6.23M',
    img: 'https://suzukikhybermotors.pk/images/suzuki-fronx.webp',
    accent: '#E31837',
  },
  {
    id: 'swift',
    badge: 'SPORTY · PREMIUM',
    headline1: 'Suzuki',
    headline2: 'Swift GLX',
    sub: 'Redefining the spirit of the open road',
    specs: [{ l:'Engine', v:'1.2L DualJet' }, { l:'Trans', v:'CVT / 5MT' }, { l:'Power', v:'82 hp' }],
    price: 'From Rs 4.45M',
    img: 'https://suzukikhybermotors.pk/images/suzuki-swift-glx.webp',
    accent: '#003087',
  },
  {
    id: 'alto',
    badge: 'BEST SELLER · EFFICIENT',
    headline1: 'Suzuki',
    headline2: 'Alto VXL',
    sub: "Pakistan's most fuel-efficient car, reimagined",
    specs: [{ l:'Engine', v:'660cc F8D' }, { l:'Trans', v:'AGS / MT' }, { l:'Seats', v:'5 person' }],
    price: 'From Rs 2.74M',
    img: 'https://suzukikhybermotors.pk/images/suzuki-alto-vxl.png',
    accent: '#E31837',
  },
  {
    id: 'every',
    badge: 'SPACIOUS · FAMILY',
    headline1: 'Suzuki',
    headline2: 'Every',
    sub: 'Maximum space, maximum freedom for the whole family',
    specs: [{ l:'Engine', v:'660cc K6A' }, { l:'Seating', v:'8 persons' }, { l:'Doors', v:'Dual Slide' }],
    price: 'From Rs 2.97M',
    img: 'https://suzukikhybermotors.pk/images/suzuki-every.webp',
    accent: '#003087',
  },
];

export default function Hero() {
  const [idx, setIdx]       = useState(0);
  const [prev, setPrev]     = useState(null);
  const carRef   = useRef(null);
  const heroRef  = useRef(null);
  const floatRef = useRef(null);

  const slide = SLIDES[idx];

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => {
      setPrev(idx);
      setIdx(i => (i + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(id);
  }, [idx]);

  // Float animation on the car
  useEffect(() => {
    if (!carRef.current) return;
    floatRef.current = gsap.to(carRef.current, {
      y: -16, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1,
    });
    return () => floatRef.current?.kill();
  }, [idx]);

  // Mouse parallax
  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      gsap.to('.hero-car-wrap', { x, y: y*0.5, duration:1.2, ease:'power2.out' });
      gsap.to('.hero-bg-glow',  { x: x*0.3,    duration:2,   ease:'power2.out' });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const goTo = (i) => { setPrev(idx); setIdx(i); };

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #04050A 0%, #07091A 50%, #0A0508 100%)' }}>

      {/* Animated gradient bg */}
      <div className="hero-bg-glow absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{ background:`radial-gradient(circle, ${slide.accent}18 0%, transparent 65%)`, filter:'blur(80px)', transition:'background 1s ease' }}/>
      </div>

      {/* Diagonal stripe accent (Suzuki Pakistan style) */}
      <div className="absolute inset-y-0 right-0 w-1/2 pointer-events-none hidden lg:block"
        style={{ background:'linear-gradient(150deg, transparent 40%, rgba(0,48,135,0.06) 100%)' }}/>

      {/* Red vertical accent bar */}
      <div className="absolute left-0 top-20 bottom-20 w-1 hidden lg:block"
        style={{ background:'linear-gradient(180deg, transparent, #E31837, transparent)' }}/>

      {/* Grid dots */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.018]"
        style={{ backgroundImage:'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize:'48px 48px' }}/>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-36 pb-16 lg:pt-28">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-center min-h-[82vh]">

          {/* ── Left text column ── */}
          <div className="order-2 lg:order-1">

            {/* Badge */}
            <AnimatePresence mode="wait">
              <motion.div key={`badge-${idx}`}
                initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0 }}
                transition={{ duration:0.4 }}
                className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded"
                style={{ background:'rgba(227,24,55,0.12)', border:'1px solid rgba(227,24,55,0.3)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-suzuki-red animate-pulse"/>
                <span className="font-orbitron text-[10px] tracking-[0.2em] text-suzuki-red">{slide.badge}</span>
              </motion.div>
            </AnimatePresence>

            {/* Main headline */}
            <div className="overflow-hidden mb-1">
              <AnimatePresence mode="wait">
                <motion.h1 key={`h1-${idx}`}
                  initial={{ y:70, opacity:0 }} animate={{ y:0, opacity:1 }} exit={{ y:-40, opacity:0 }}
                  transition={{ duration:0.65, ease:[0.16,1,0.3,1] }}
                  className="font-montserrat font-black leading-none text-white"
                  style={{ fontSize:'clamp(3rem,7vw,5.5rem)' }}>
                  {slide.headline1}
                </motion.h1>
              </AnimatePresence>
            </div>
            <div className="overflow-hidden mb-6">
              <AnimatePresence mode="wait">
                <motion.h1 key={`h2-${idx}`}
                  initial={{ y:70, opacity:0 }} animate={{ y:0, opacity:1 }} exit={{ y:-40, opacity:0 }}
                  transition={{ duration:0.65, delay:0.06, ease:[0.16,1,0.3,1] }}
                  className="font-montserrat font-black leading-none"
                  style={{ fontSize:'clamp(3rem,7vw,5.5rem)', color:'#E31837' }}>
                  {slide.headline2}
                </motion.h1>
              </AnimatePresence>
            </div>

            {/* Sub */}
            <AnimatePresence mode="wait">
              <motion.p key={`sub-${idx}`}
                initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                transition={{ duration:0.5, delay:0.15 }}
                className="font-poppins text-base text-white/55 mb-6 max-w-md">
                {slide.sub}
              </motion.p>
            </AnimatePresence>

            {/* Spec pills */}
            <AnimatePresence mode="wait">
              <motion.div key={`specs-${idx}`}
                initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                transition={{ duration:0.5, delay:0.2 }}
                className="flex flex-wrap gap-3 mb-6">
                {slide.specs.map(s => (
                  <div key={s.l} className="px-4 py-2 rounded glass">
                    <p className="font-orbitron text-[9px] text-white/30 leading-none mb-1">{s.l}</p>
                    <p className="font-poppins text-xs font-semibold text-white/85">{s.v}</p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Price */}
            <AnimatePresence mode="wait">
              <motion.p key={`price-${idx}`}
                initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                transition={{ duration:0.4, delay:0.25 }}
                className="font-orbitron font-bold text-2xl mb-8 text-white">
                {slide.price}
                <span className="font-poppins font-normal text-xs text-white/30 ml-2">Ex-Showroom</span>
              </motion.p>
            </AnimatePresence>

            {/* Buttons */}
            <AnimatePresence mode="wait">
              <motion.div key={`btns-${idx}`}
                initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                transition={{ duration:0.5, delay:0.3 }}
                className="flex flex-wrap gap-3 mb-12">
                <Link to={`/vehicles/${slide.id}`} className="btn-primary group">
                  <span className="relative z-10">Explore {slide.headline2.split(' ')[0]}</span>
                  <HiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1"/>
                </Link>
                <Link to="/contact" className="btn-outline">Book Test Drive</Link>
              </motion.div>
            </AnimatePresence>

            {/* Slide indicator */}
            <div className="flex items-center gap-4">
              {SLIDES.map((s, i) => (
                <button key={i} onClick={() => goTo(i)} className="flex items-center gap-2 group">
                  <motion.span className="block h-0.5 rounded-full transition-all duration-500"
                    animate={{ width: i === idx ? 32 : 12, background: i === idx ? '#E31837' : 'rgba(255,255,255,0.2)' }}/>
                  <span className={`font-orbitron text-[10px] transition-colors ${i === idx ? 'text-white' : 'text-white/20'}`}>
                    {String(i+1).padStart(2,'0')}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Right car column ── */}
          <div className="relative order-1 lg:order-2 flex items-center justify-center">
            {/* Shadow ellipse */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-6 rounded-full blur-2xl"
              style={{ background:'rgba(227,24,55,0.2)' }}/>

            {/* Glow ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-72 h-72 rounded-full border opacity-10 animate-spin-slow"
                style={{ borderColor:'#E31837', borderStyle:'dashed' }}/>
            </div>

            <div ref={carRef} className="hero-car-wrap relative w-full max-w-lg">
              <AnimatePresence mode="wait">
                <motion.img key={`car-${idx}`}
                  src={slide.img}
                  alt={`${slide.headline1} ${slide.headline2}`}
                  className="w-full relative z-10 drop-shadow-2xl"
                  style={{ filter:'drop-shadow(0 16px 48px rgba(0,0,0,0.6))' }}
                  initial={{ opacity:0, scale:0.9, x:60 }}
                  animate={{ opacity:1, scale:1, x:0 }}
                  exit={{ opacity:0, scale:0.95, x:-30 }}
                  transition={{ duration:0.7, ease:[0.16,1,0.3,1] }}
                />
              </AnimatePresence>

              {/* Floating price badge */}
              <AnimatePresence mode="wait">
                <motion.div key={`badge2-${idx}`}
                  initial={{ opacity:0, y:12, scale:0.9 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0 }}
                  transition={{ delay:0.45 }}
                  className="absolute top-4 right-2 glass px-4 py-2.5 rounded-xl">
                  <p className="font-orbitron text-[10px] text-white/40">Starting Price</p>
                  <p className="font-montserrat font-black text-sm text-white">{slide.price.replace('From ','')}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        animate={{ y:[0,7,0] }} transition={{ duration:2.2, repeat:Infinity, ease:'easeInOut' }}>
        <span className="font-orbitron text-[9px] tracking-[0.35em] text-white/20">SCROLL</span>
        <FiChevronDown className="text-white/20" size={14}/>
      </motion.div>
    </section>
  );
}
