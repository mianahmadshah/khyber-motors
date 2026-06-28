import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaOilCan, FaWrench, FaCar, FaShieldAlt, FaCogs, FaTachometerAlt } from 'react-icons/fa';
import { MdEngineering } from 'react-icons/md';
import { WiThermometer } from 'react-icons/wi';
import { HiArrowRight } from 'react-icons/hi';
import { SERVICES } from '../../constants';

const ICON_MAP = {
  FaOilCan, FaWrench, FaCar, FaShieldAlt, FaCogs, FaTachometerAlt,
  FaMicroscope: MdEngineering,
  FaThermometerHalf: WiThermometer,
};

function ServiceCard({ s, i }) {
  const Icon = ICON_MAP[s.icon] || FaWrench;
  return (
    <motion.div
      initial={{ opacity:0, y:36 }} whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true, margin:'-50px' }} transition={{ duration:0.55, delay:i*0.07, ease:'easeOut' }}
      className="group relative rounded-xl p-5 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
      style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Hover top border */}
      <div className="absolute top-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400"
        style={{ background:'#E31837' }}/>

      {/* Icon */}
      <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
        style={{ background:'rgba(227,24,55,0.12)', border:'1px solid rgba(227,24,55,0.2)' }}>
        <Icon size={18} style={{ color:'#E31837' }}/>
      </div>

      <h3 className="font-montserrat font-bold text-sm text-white mb-1.5 group-hover:text-suzuki-red transition-colors">{s.title}</h3>
      <p className="font-poppins text-xs text-white/40 leading-relaxed">{s.desc}</p>

      {/* Corner glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
        style={{ background:'radial-gradient(circle at 0% 0%, rgba(227,24,55,0.06), transparent 60%)' }}/>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section className="py-24" style={{ background:'#07080F' }} id="services">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.6 }}
          className="grid lg:grid-cols-2 gap-10 items-end mb-14"
        >
          <div>
            <span className="section-tag mb-3">After Sales</span>
            <h2 className="font-montserrat font-black text-white" style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>
              Expert <span style={{ color:'#E31837' }}>Service</span><br/>You Can Trust
            </h2>
          </div>
          <div>
            <p className="font-poppins text-sm text-white/45 leading-relaxed mb-6 max-w-md">
              Suzuki-certified technicians, genuine ECSTAR parts, and full warranty support — your vehicle deserves nothing less.
            </p>
            <Link to="/services" className="btn-outline-red inline-flex items-center gap-2 text-sm py-3">
              All Services <HiArrowRight size={13}/>
            </Link>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((s, i) => <ServiceCard key={s.title} s={s} i={i}/>)}
        </div>
      </div>
    </section>
  );
}
