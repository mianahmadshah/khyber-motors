import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { VEHICLES } from '../../constants';

function VehicleCard({ v, i }) {
  return (
    <motion.div
      initial={{ opacity:0, y:40 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true, margin:'-60px' }}
      transition={{ duration:0.55, delay: i * 0.1, ease:'easeOut' }}
      className="vehicle-card group relative rounded-xl overflow-hidden flex flex-col"
      style={{ background:'linear-gradient(160deg, #111827 0%, #0C0F1A 100%)', border:'1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="font-orbitron text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 rounded"
          style={{ background:`${v.badgeColor}20`, color:v.badgeColor, border:`1px solid ${v.badgeColor}40` }}>
          {v.badge}
        </span>
      </div>

      {/* Image */}
      <div className="relative h-48 flex items-center justify-center overflow-hidden"
        style={{ background:'linear-gradient(135deg,#0A0D1A,#0F1528)' }}>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-48 h-24 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500"
            style={{ background:`radial-gradient(ellipse, ${v.badgeColor} 0%, transparent 70%)`, filter:'blur(18px)' }}/>
        </div>
        <img src={v.image} alt={v.name}
          className="relative z-10 h-40 w-auto object-contain transition-transform duration-600 group-hover:scale-110 drop-shadow-2xl"
          loading="lazy"/>
      </div>

      {/* Red bottom accent bar */}
      <div className="h-0.5 w-0 group-hover:w-full transition-all duration-600"
        style={{ background:'linear-gradient(90deg,#E31837,#FF6B6B)' }}/>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <h3 className="font-montserrat font-black text-lg text-white leading-tight">{v.name}</h3>
          <p className="font-poppins text-xs text-white/40 mt-0.5">{v.tagline}</p>
        </div>

        {/* 3-col specs */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { l:'Engine', v: v.engine.split(' ').slice(0,2).join(' ') },
            { l:'Power',  v: v.power },
            { l:'Trans',  v: v.transmission.split('/')[0].trim().replace('-Speed','') + ' Auto' },
          ].map(s => (
            <div key={s.l} className="rounded-lg py-2 text-center"
              style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.05)' }}>
              <p className="font-orbitron text-[8px] text-white/25 mb-0.5">{s.l}</p>
              <p className="font-poppins text-[10px] font-semibold text-white/75 leading-tight">{s.v}</p>
            </div>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-poppins text-[10px] text-white/30">Starting Price</p>
            <p className="font-orbitron font-bold text-base text-white">{v.variants[0].price}</p>
          </div>
          {/* Color dots */}
          <div className="flex gap-1.5">
            {v.colors.slice(0,4).map((c,ci) => (
              <div key={ci} className="w-3.5 h-3.5 rounded-full"
                style={{ background:c, border: c==='#fff' ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(0,0,0,0.3)' }}/>
            ))}
          </div>
        </div>

        {/* CTA row */}
        <div className="mt-auto flex gap-2">
          <Link to={`/vehicles/${v.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded font-montserrat text-xs font-bold tracking-wide transition-all duration-250 group/btn"
            style={{ background:'#E31837', color:'#fff' }}>
            Details <HiArrowRight className="transition-transform group-hover/btn:translate-x-0.5" size={12}/>
          </Link>
          <Link to="/contact"
            className="flex-1 flex items-center justify-center py-2.5 rounded font-montserrat text-xs font-bold tracking-wide text-white/60 hover:text-white transition-colors"
            style={{ border:'1px solid rgba(255,255,255,0.1)' }}>
            Book Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedVehicles() {
  return (
    <section className="py-24" style={{ background:'#07080F' }} id="vehicles">
      {/* Top edge */}
      <div className="divider-red mb-0"/>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16">
        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <span className="section-tag mb-3">Vehicle Lineup</span>
            <h2 className="font-montserrat font-black text-white" style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>
              Explore Our <span style={{ color:'#E31837' }}>Top Models</span>
            </h2>
            <p className="font-poppins text-sm text-white/45 mt-2 max-w-md">
              From the fuel-efficient Alto to the smart hybrid Fronx — find the perfect Suzuki for your lifestyle.
            </p>
          </div>
          <Link to="/vehicles" className="btn-outline-red inline-flex items-center gap-2 text-sm py-3 flex-shrink-0">
            All Vehicles <HiArrowRight size={14}/>
          </Link>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VEHICLES.map((v, i) => <VehicleCard key={v.id} v={v} i={i}/>)}
        </div>
      </div>
    </section>
  );
}
