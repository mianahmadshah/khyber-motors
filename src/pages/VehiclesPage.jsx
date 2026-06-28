import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { FaSearch } from 'react-icons/fa';
import { VEHICLES } from '../constants';

const CATS = ['All','SUV','Hatchback','Van'];

export default function VehiclesPage() {
  const [cat,    setCat]    = useState('All');
  const [search, setSearch] = useState('');

  const filtered = VEHICLES.filter(v =>
    (cat === 'All' || v.category === cat) &&
    v.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Suzuki Vehicles | Khyber Motors</title>
        <meta name="description" content="Explore all Suzuki vehicles at Khyber Motors. Alto, Swift, Fronx Hybrid, Cultus, Every. Official 2026 prices." />
      </Helmet>

      {/* Hero */}
      <section className="pt-36 pb-14 relative overflow-hidden"
        style={{ background:'linear-gradient(135deg,#04050A,#07091A)' }}>
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background:'#003087' }}/>
        <div className="absolute inset-0 opacity-[0.018] pointer-events-none"
          style={{ backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'48px 48px' }}/>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity:0,y:24 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.6 }}>
            <span className="section-tag mb-4">Vehicle Lineup</span>
            <h1 className="font-montserrat font-black text-white mb-3"
              style={{ fontSize:'clamp(2.5rem,6vw,5rem)' }}>
              Our <span style={{ color:'#E31837' }}>Fleet</span>
            </h1>
            <p className="font-poppins text-white/45 max-w-xl">
              Explore every Suzuki model available through Khyber Motors with full specs, variants, and official pricing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-16 lg:top-[62px] z-50"
        style={{ background:'rgba(4,5,10,0.97)', backdropFilter:'blur(20px)', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-5 py-2 rounded font-poppins text-sm font-medium transition-all duration-250 ${
                  cat === c
                    ? 'text-white font-bold'
                    : 'text-white/45 hover:text-white'
                }`}
                style={{
                  background: cat === c ? '#E31837' : 'rgba(255,255,255,0.05)',
                  border: cat === c ? '1px solid #E31837' : '1px solid rgba(255,255,255,0.07)',
                }}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded px-4 py-2 w-full sm:w-60"
            style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }}>
            <FaSearch size={12} className="text-white/25 flex-shrink-0"/>
            <input type="text" placeholder="Search vehicles…" value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent font-poppins text-sm text-white/80 placeholder-white/25 outline-none w-full"/>
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-14" style={{ background:'#07080F' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div key={cat+search}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              transition={{ duration:0.3 }}>
              {filtered.length > 0 ? filtered.map((v, i) => (
                <motion.div key={v.id}
                  initial={{ opacity:0, y:28 }} animate={{ opacity:1, y:0 }}
                  transition={{ delay:i*0.09, duration:0.5 }}
                  className="vehicle-card group rounded-xl overflow-hidden"
                  style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.07)' }}>

                  {/* Image */}
                  <div className="relative h-52 overflow-hidden"
                    style={{ background:'linear-gradient(135deg,#0A0D1A,#0F1528)' }}>
                    <div className="absolute top-3 left-3 z-10">
                      <span className="font-orbitron text-[9px] tracking-wider uppercase px-2.5 py-1 rounded"
                        style={{ background:`${v.badgeColor}20`, color:v.badgeColor, border:`1px solid ${v.badgeColor}40` }}>
                        {v.badge}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-56 h-28 rounded-full opacity-15 group-hover:opacity-35 transition-opacity duration-500"
                        style={{ background:`radial-gradient(ellipse,${v.badgeColor} 0%,transparent 70%)`, filter:'blur(16px)' }}/>
                    </div>
                    <img src={v.img} alt={v.name}
                      className="absolute inset-0 w-full h-full object-contain p-6 transition-transform duration-600 group-hover:scale-108 drop-shadow-2xl"
                      loading="lazy"/>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                      style={{ background:'#E31837' }}/>
                  </div>

                  <div className="p-5">
                    <h3 className="font-montserrat font-black text-lg text-white mb-0.5">{v.name}</h3>
                    <p className="font-poppins text-xs text-white/35 mb-4">{v.tagline}</p>

                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[
                        { l:'Engine', val:v.engine.split(' ').slice(0,2).join(' ') },
                        { l:'Power',  val:v.power },
                        { l:'Seats',  val:`${v.seats} seats` },
                      ].map(s => (
                        <div key={s.l} className="text-center py-2 rounded"
                          style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.05)' }}>
                          <p className="font-orbitron text-[8px] text-white/20">{s.l}</p>
                          <p className="font-poppins text-[10px] font-semibold text-white/75">{s.val}</p>
                        </div>
                      ))}
                    </div>

                    {/* Price & colors */}
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <p className="font-poppins text-[10px] text-white/25">Starting Price</p>
                        <p className="font-orbitron font-bold text-base text-white">
                          Rs {v.variants[0].retail}
                        </p>
                      </div>
                      <div className="flex gap-1.5">
                        {v.colors.slice(0,4).map((c,ci) => (
                          <div key={ci} className="w-3.5 h-3.5 rounded-full"
                            style={{ background:c, border:c==='#fff'?'1px solid rgba(255,255,255,0.3)':'1px solid rgba(0,0,0,0.4)' }}/>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link to={`/vehicles/${v.id}`}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded font-montserrat text-xs font-bold text-white transition-all"
                        style={{ background:'#E31837' }}>
                        Details <HiArrowRight size={12}/>
                      </Link>
                      <Link to="/contact"
                        className="flex-1 flex items-center justify-center py-2.5 rounded font-montserrat text-xs font-bold text-white/50 hover:text-white transition-colors"
                        style={{ border:'1px solid rgba(255,255,255,0.1)' }}>
                        Book Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-3 py-24 text-center">
                  <p className="font-poppins text-white/25 text-lg">No vehicles found.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
