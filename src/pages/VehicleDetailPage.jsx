import { useState, useRef, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { HiArrowRight, HiArrowLeft } from 'react-icons/hi';
import { FaCheck, FaWhatsapp, FaPhone } from 'react-icons/fa';
import { VEHICLES, SITE } from '../constants';

const TABS = ['Overview','Specs','Variants','Features'];

export default function VehicleDetailPage() {
  const { id }       = useParams();
  const v            = VEHICLES.find(x => x.id === id);
  const [colorIdx, setColorIdx] = useState(0);
  const [tab, setTab]           = useState('Overview');
  const carRef = useRef(null);

  if (!v) return <Navigate to="/vehicles" replace />;

  const related = VEHICLES.filter(x => x.id !== id).slice(0,3);

  useEffect(() => {
    if (!carRef.current) return;
    const t = gsap.to(carRef.current, { y:-14, duration:3.5, ease:'sine.inOut', yoyo:true, repeat:-1 });
    return () => t.kill();
  }, [id]);

  return (
    <>
      <Helmet>
        <title>{v.name} | Khyber Motors Suzuki</title>
        <meta name="description" content={v.description}/>
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-0"
        style={{ background:'linear-gradient(145deg,#04050A,#07091A,#04050A)' }}>
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background:'#003087' }}/>
        <div className="absolute inset-0 opacity-[0.018] pointer-events-none"
          style={{ backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'48px 48px' }}/>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 pt-10 mb-10">
            <Link to="/vehicles" className="font-poppins text-sm text-white/30 hover:text-white/60 flex items-center gap-1.5 transition-colors">
              <HiArrowLeft size={14}/> Vehicles
            </Link>
            <span className="text-white/15">/</span>
            <span className="font-poppins text-sm text-white/60">{v.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center pb-16">

            {/* ── Car image ── */}
            <div className="relative order-2 lg:order-1">
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-80 h-40 rounded-full opacity-25 transition-all duration-700"
                  style={{ background:`radial-gradient(ellipse,${v.colors[colorIdx]==='#1a1a1a'?'#003087':v.colors[colorIdx]} 0%,transparent 70%)`, filter:'blur(32px)' }}/>
              </div>
              {/* Dashed ring */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-72 h-72 rounded-full border opacity-10 animate-spin-slow"
                  style={{ borderColor:'#E31837', borderStyle:'dashed' }}/>
              </div>

              <div ref={carRef} className="relative z-10">
                <img src={v.img} alt={v.name}
                  className="w-full drop-shadow-2xl"
                  style={{ filter:'drop-shadow(0 20px 60px rgba(0,0,0,0.7))' }}/>
              </div>

              {/* Color selector */}
              <div className="flex items-center gap-3 justify-center mt-6">
                <span className="font-orbitron text-[10px] tracking-widest text-white/25">COLOR</span>
                {v.colors.map((c,i) => (
                  <button key={i} onClick={() => setColorIdx(i)}
                    className={`w-7 h-7 rounded-full transition-all duration-250 ${colorIdx===i?'ring-2 ring-offset-2 ring-suzuki-red scale-115':''}`}
                    style={{ background:c, ringOffsetColor:'transparent', border:c==='#fff'?'1px solid rgba(255,255,255,0.3)':undefined }}/>
                ))}
              </div>
            </div>

            {/* ── Info ── */}
            <div className="order-1 lg:order-2">
              <motion.div initial={{ opacity:0, x:24 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.7 }}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-orbitron text-[10px] tracking-widest px-3 py-1 rounded"
                    style={{ background:`${v.badgeColor}20`, color:v.badgeColor, border:`1px solid ${v.badgeColor}40` }}>
                    {v.badge}
                  </span>
                  <span className="font-orbitron text-[10px] tracking-widest text-white/30">{v.category}</span>
                </div>

                <h1 className="font-montserrat font-black text-white mb-1"
                  style={{ fontSize:'clamp(2.5rem,5vw,4rem)', lineHeight:1.1 }}>
                  {v.name.split(' ')[0]}
                </h1>
                <h1 className="font-montserrat font-black mb-5"
                  style={{ fontSize:'clamp(2.5rem,5vw,4rem)', lineHeight:1.1, color:'#E31837' }}>
                  {v.name.split(' ').slice(1).join(' ')}
                </h1>

                <p className="font-poppins text-sm text-white/50 leading-relaxed mb-6">{v.description}</p>

                {/* Quick specs 2×2 */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { l:'Engine',       val:v.engine },
                    { l:'Transmission', val:v.transmission },
                    { l:'Power',        val:v.power },
                    { l:'Top Speed',    val:v.topSpeed },
                  ].map(s => (
                    <div key={s.l} className="rounded-lg p-3.5"
                      style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)' }}>
                      <p className="font-orbitron text-[9px] text-white/25 mb-1">{s.l}</p>
                      <p className="font-poppins text-sm font-semibold text-white/85">{s.val}</p>
                    </div>
                  ))}
                </div>

                {/* Price box */}
                <div className="rounded-xl p-5 mb-6"
                  style={{ background:'rgba(0,48,135,0.12)', border:'1px solid rgba(0,48,135,0.25)' }}>
                  <p className="font-poppins text-xs text-white/35 mb-1">Starting Retail Price (Filer)</p>
                  <p className="font-orbitron font-black text-3xl text-white mb-1">
                    Rs {v.variants[0].retail}
                  </p>
                  <p className="font-poppins text-xs text-white/25">Ex-Factory: Rs {v.variants[0].ex}</p>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary group flex-1 justify-center">
                    <span className="relative z-10">Book This Car</span>
                    <HiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1"/>
                  </Link>
                  <a href={`https://wa.me/92${SITE.phone.slice(1)}?text=Hello, I'm interested in the ${v.name}. Please share booking details.`}
                    target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-2 flex-1 py-4 rounded font-montserrat font-bold text-sm tracking-wide text-white transition-all hover:bg-white/5"
                    style={{ border:'1.5px solid rgba(255,255,255,0.2)' }}>
                    <FaWhatsapp size={15}/> WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section style={{ background:'#09090F' }}>
        {/* Tab bar */}
        <div className="sticky top-16 lg:top-[62px] z-40"
          style={{ background:'rgba(9,9,15,0.97)', backdropFilter:'blur(20px)', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex gap-1">
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`relative px-6 py-4 font-montserrat text-sm font-semibold transition-colors duration-200 ${
                  tab===t ? 'text-white' : 'text-white/35 hover:text-white/60'
                }`}>
                {t}
                {tab===t && (
                  <motion.div layoutId="tab-line"
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ background:'#E31837' }}/>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <AnimatePresence mode="wait">
            <motion.div key={tab}
              initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
              transition={{ duration:0.35 }}>

              {tab==='Overview' && (
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h2 className="font-montserrat font-black text-2xl text-white mb-4">About the {v.name}</h2>
                    <p className="font-poppins text-sm text-white/55 leading-relaxed mb-6">{v.description}</p>
                    <img src={v.img2||v.img} alt={v.name} className="rounded-xl w-full object-contain h-48" style={{ background:'#0D1120' }}/>
                  </div>
                  <div className="grid grid-cols-2 gap-3 content-start">
                    {[
                      ['Engine',       v.engine],
                      ['Transmission', v.transmission],
                      ['Power',        v.power],
                      ['Torque',       v.torque],
                      ['Fuel Type',    v.fuel],
                      ['Seating',      `${v.seats} seats`],
                    ].map(([l,val]) => (
                      <div key={l} className="rounded-lg p-4"
                        style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)' }}>
                        <p className="font-orbitron text-[9px] text-white/20 mb-1">{l}</p>
                        <p className="font-poppins text-sm font-semibold text-white/80">{val}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab==='Specs' && (
                <div className="max-w-2xl">
                  {[
                    ['Engine',       v.engine],
                    ['Transmission', v.transmission],
                    ['Max Power',    v.power],
                    ['Max Torque',   v.torque],
                    ['Fuel Type',    v.fuel],
                    ['Seating Cap.', `${v.seats} passengers`],
                    ['Top Speed',    v.topSpeed],
                    ['Category',     v.category],
                  ].map(([l,val], i) => (
                    <div key={l} className={`flex items-center justify-between py-4 ${i>0?'border-t':''}`}
                      style={{ borderColor:'rgba(255,255,255,0.05)' }}>
                      <span className="font-poppins text-sm text-white/40">{l}</span>
                      <span className="font-poppins text-sm font-semibold text-white/85">{val}</span>
                    </div>
                  ))}
                </div>
              )}

              {tab==='Variants' && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {v.variants.map((variant, i) => (
                    <div key={i} className="rounded-xl p-5"
                      style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.07)' }}>
                      <h3 className="font-montserrat font-bold text-base text-white mb-4">{v.name} {variant.name}</h3>
                      {[
                        ['Ex-Factory',     `Rs ${variant.ex}`],
                        ['Filer Tax',      `Rs ${variant.tax||variant.filerTax}`],
                        ['Retail (Filer)', `Rs ${variant.retail||variant.filerRetail}`],
                        ['Non-Filer',      `Rs ${variant.nfRetail}`],
                      ].map(([l,val]) => (
                        <div key={l} className="flex justify-between py-2 border-b last:border-0"
                          style={{ borderColor:'rgba(255,255,255,0.05)' }}>
                          <span className="font-poppins text-xs text-white/30">{l}</span>
                          <span className={`font-poppins text-xs font-semibold ${l.includes('Retail (Filer)')?'text-white':'text-white/60'}`}>{val}</span>
                        </div>
                      ))}
                      <Link to="/contact"
                        className="mt-4 flex items-center gap-1 font-poppins text-xs text-white/25 hover:text-suzuki-red transition-colors">
                        Book this variant <HiArrowRight size={11}/>
                      </Link>
                    </div>
                  ))}
                </div>
              )}

              {tab==='Features' && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {v.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg p-4 group hover:border-suzuki-red/20 transition-all"
                      style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.06)' }}>
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background:'rgba(227,24,55,0.12)' }}>
                        <FaCheck size={10} style={{ color:'#E31837' }}/>
                      </div>
                      <span className="font-poppins text-sm text-white/65">{feat}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Related */}
      <section className="pb-20" style={{ background:'#09090F' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="divider-red mb-10"/>
          <h2 className="font-montserrat font-black text-2xl text-white mb-6">Also Consider</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map(rv => (
              <Link key={rv.id} to={`/vehicles/${rv.id}`}
                className="vehicle-card group rounded-xl overflow-hidden flex items-center gap-4 p-4"
                style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.07)' }}>
                <div className="w-24 h-16 flex-shrink-0 flex items-center justify-center rounded-lg"
                  style={{ background:'#0A0D1A' }}>
                  <img src={rv.img} alt={rv.name}
                    className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-400 drop-shadow-lg"/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-montserrat font-bold text-sm text-white truncate">{rv.name}</p>
                  <p className="font-orbitron text-xs mt-1 text-white/40">{rv.tagline}</p>
                  <p className="font-orbitron text-xs mt-1 text-white font-bold">Rs {rv.variants[0].retail}</p>
                </div>
                <HiArrowRight className="text-white/20 group-hover:text-suzuki-red transition-colors flex-shrink-0"/>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
