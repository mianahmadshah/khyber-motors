import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiPhone } from 'react-icons/hi';
import { NAV_LINKS, SITE } from '../../constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      {/* Top utility bar */}
      <div className="fixed top-0 left-0 right-0 z-[1000] hidden lg:flex items-center justify-between px-8 h-9 text-xs font-poppins"
        style={{ background: '#003087', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <span className="text-white/70">Authorized Suzuki Dealer · Charsadda, KPK · Nationwide Delivery</span>
        <a href={`tel:${SITE.phone}`} className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors">
          <HiPhone size={12}/> {SITE.phone}
        </a>
      </div>

      {/* Main navbar */}
      <motion.nav
        className="fixed left-0 right-0 z-[999] transition-all duration-500"
        style={{
          top: scrolled ? 0 : '36px',
          background: scrolled ? 'rgba(4,5,10,0.97)' : 'rgba(4,5,10,0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: scrolled ? '1px solid rgba(227,24,55,0.15)' : '1px solid rgba(255,255,255,0.05)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.6)' : 'none',
        }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-9 h-9 rounded"
              style={{ background: '#E31837' }}>
              <span className="font-montserrat font-black text-white text-lg leading-none">S</span>
            </div>
            <div>
              <div className="font-montserrat font-black text-white text-base tracking-wider leading-tight">
                KHYBER <span style={{ color: '#E31837' }}>MOTORS</span>
              </div>
              <div className="font-orbitron text-[8px] tracking-[0.25em] text-white/35 leading-none">SUZUKI · CHARSADDA</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <NavLink key={link.path} to={link.path}
                className={({ isActive }) =>
                  `relative px-4 py-2 font-poppins text-sm font-medium tracking-wide transition-colors duration-200 group ${
                    isActive ? 'text-white' : 'text-white/55 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span className={`absolute bottom-0 left-4 right-4 h-0.5 transition-all duration-300 origin-left ${
                      isActive ? 'scale-x-100 bg-suzuki-red' : 'scale-x-0 bg-suzuki-red group-hover:scale-x-100'
                    }`}/>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Link to="/contact" className="hidden lg:inline-flex btn-primary text-xs py-2.5 px-5">
              <span className="relative z-10">Book Test Drive</span>
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-white/70 hover:text-white">
              {menuOpen ? <HiX size={22}/> : <HiMenu size={22}/>}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-[998] lg:hidden"
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMenuOpen(false)}/>
            <motion.div className="absolute right-0 top-0 bottom-0 w-72 flex flex-col pt-20 px-8 pb-8"
              style={{ background: '#08090F', borderLeft: '1px solid rgba(227,24,55,0.2)' }}
              initial={{ x:'100%' }} animate={{ x:0 }} exit={{ x:'100%' }}
              transition={{ type:'tween', duration:0.3 }}>
              {/* Red top accent */}
              <div className="absolute top-0 left-0 right-0 h-1" style={{ background:'#E31837' }}/>

              <nav className="flex flex-col gap-1 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div key={link.path} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.06 }}>
                    <NavLink to={link.path}
                      className={({ isActive }) =>
                        `block py-3.5 font-montserrat font-semibold text-base border-b transition-colors ${
                          isActive ? 'text-suzuki-red border-suzuki-red/20' : 'text-white/60 border-white/5 hover:text-white'
                        }`
                      }
                    >{link.label}</NavLink>
                  </motion.div>
                ))}
              </nav>

              <Link to="/contact" className="btn-primary justify-center text-center mt-4">
                <span className="relative z-10">Book Test Drive</span>
              </Link>

              <div className="mt-6 pt-6 border-t border-white/5">
                <a href={`tel:${SITE.phone}`} className="font-poppins text-sm text-white/40 hover:text-white transition-colors">{SITE.phone}</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
