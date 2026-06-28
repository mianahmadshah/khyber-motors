import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const wheelRef = useRef(null);

  useEffect(() => {
    if (wheelRef.current) {
      gsap.to(wheelRef.current, { rotation: 360, duration: 1.8, ease: 'power1.inOut', repeat: -1 });
    }
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => { setDone(true); setTimeout(onComplete, 500); }, 300);
          return 100;
        }
        return Math.min(p + Math.random() * 14, 100);
      });
    }, 70);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: '#04050A' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Blue glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-96 h-96 rounded-full opacity-20"
              style={{ background: 'radial-gradient(circle, #003087 0%, transparent 70%)' }} />
          </div>

          {/* S logo animated */}
          <div ref={wheelRef} className="w-20 h-20 mb-8">
            <svg viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="35" stroke="#003087" strokeWidth="2" opacity="0.3"/>
              <circle cx="40" cy="40" r="35" stroke="url(#lg)" strokeWidth="2.5"
                strokeDasharray="220" strokeDashoffset="55" strokeLinecap="round"/>
              <circle cx="40" cy="40" r="9" fill="#E31837"/>
              {[0,60,120,180,240,300].map((a,i)=>(
                <line key={i} x1="40" y1="40"
                  x2={40+26*Math.cos((a-90)*Math.PI/180)}
                  y2={40+26*Math.sin((a-90)*Math.PI/180)}
                  stroke="#003087" strokeWidth="1.5" strokeLinecap="round"/>
              ))}
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="80" y2="80">
                  <stop offset="0%" stopColor="#E31837"/>
                  <stop offset="100%" stopColor="#003087"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          <motion.div initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }} className="text-center mb-10">
            <p className="font-orbitron text-[10px] tracking-[0.5em] text-white/30 mb-2">AUTHORIZED SUZUKI DEALERSHIP</p>
            <h1 className="font-montserrat font-black text-2xl tracking-widest text-white">
              KHYBER <span style={{ color:'#E31837' }}>MOTORS</span>
            </h1>
            <p className="font-poppins text-xs text-white/25 mt-1">Charsadda · KPK · Pakistan</p>
          </motion.div>

          {/* Progress */}
          <div className="w-56 h-0.5 rounded-full" style={{ background:'rgba(255,255,255,0.08)' }}>
            <motion.div className="h-full rounded-full"
              style={{ background:'linear-gradient(90deg,#003087,#E31837)', width:`${Math.min(progress,100)}%` }}/>
          </div>
          <p className="font-orbitron text-[10px] text-white/20 mt-3 tracking-widest">{Math.round(Math.min(progress,100))}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
