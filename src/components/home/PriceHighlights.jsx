import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { IMGS } from '../../constants';

const HIGHLIGHTS = [
  { model:'Suzuki Alto',  variant:'VXL AGS (Filer)',    retail:'3,343,078', ex:'3,326,446', img:IMGS.alto,  id:'alto',  badge:'Most Affordable' },
  { model:'Suzuki Swift', variant:'GLX CVT (Filer)',    retail:'4,837,683', ex:'4,766,190', img:IMGS.swift, id:'swift', badge:'Most Popular' },
  { model:'Suzuki Fronx', variant:'GLX 6AT Two Tone',   retail:'6,502,499', ex:'6,374,999', img:IMGS.fronx, id:'fronx', badge:'Top Hybrid' },
  { model:'Suzuki Every', variant:'VXR (Filer)',        retail:'2,980,026', ex:'2,965,200', img:IMGS.every, id:'every', badge:'Most Spacious' },
];

export default function PriceHighlights() {
  return (
    <section className="py-24 relative" style={{ background:'#07080F' }}>
      {/* Blue strip */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background:'#003087' }}/>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <span className="section-tag mb-3">2026 Official Rates</span>
            <h2 className="font-montserrat font-black text-white" style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>
              Top Variant <span style={{ color:'#E31837' }}>Prices</span>
            </h2>
            <p className="font-poppins text-sm text-white/40 mt-2">
              Latest ex-factory & filer retail prices. Updated regularly.
            </p>
          </div>
          <Link to="/prices" className="btn-primary inline-flex items-center gap-2 text-sm py-3 px-6 flex-shrink-0">
            <span className="relative z-10">Full Price List</span>
            <HiArrowRight className="relative z-10"/>
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.5, delay:i*0.09 }}
              className="group rounded-xl overflow-hidden relative"
              style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.07)' }}
            >
              {/* Badge */}
              <div className="absolute top-3 left-3 z-10">
                <span className="font-orbitron text-[9px] tracking-wider px-2.5 py-1 rounded text-white"
                  style={{ background:'#003087' }}>
                  {item.badge}
                </span>
              </div>

              {/* Car image */}
              <div className="h-36 flex items-center justify-center relative overflow-hidden"
                style={{ background:'linear-gradient(135deg,#0A0D1A,#0F1528)' }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-40 h-20 rounded-full opacity-15 group-hover:opacity-30 transition-opacity duration-500"
                    style={{ background:'radial-gradient(ellipse, #E31837 0%, transparent 70%)', filter:'blur(14px)' }}/>
                </div>
                <img src={item.img} alt={item.model}
                  className="h-28 w-auto object-contain relative z-10 transition-transform duration-500 group-hover:scale-105 drop-shadow-xl"
                  loading="lazy"/>
              </div>

              {/* Red accent line */}
              <div className="h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background:'#E31837' }}/>

              <div className="p-5">
                <h3 className="font-montserrat font-black text-base text-white mb-0.5">{item.model}</h3>
                <p className="font-poppins text-xs text-white/35 mb-4">{item.variant}</p>

                <div className="space-y-2 mb-5">
                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-xs text-white/30">Ex-Factory</span>
                    <span className="font-poppins text-xs text-white/60">Rs {item.ex}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-xs text-white/30">Retail (Filer)</span>
                    <span className="font-orbitron text-sm font-bold text-white">Rs {item.retail}</span>
                  </div>
                </div>

                <Link to={`/vehicles/${item.id}`}
                  className="flex items-center justify-between w-full font-montserrat text-xs font-bold text-white/40 hover:text-suzuki-red transition-colors">
                  View Details <HiArrowRight size={13}/>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity:0 }} whileInView={{ opacity:1 }}
          viewport={{ once:true }} transition={{ duration:0.6, delay:0.3 }}
          className="font-poppins text-xs text-white/20 text-center mt-8 max-w-2xl mx-auto"
        >
          * Prices are indicative. Please book your order after confirming current prices and delivery periods. Pay order must be made in favor of Pak Suzuki Motor Company.
        </motion.p>
      </div>
    </section>
  );
}
