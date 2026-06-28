import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaOilCan, FaWrench, FaCar, FaShieldAlt, FaCogs, FaTachometerAlt } from 'react-icons/fa';
import { MdEngineering } from 'react-icons/md';
import { WiThermometer } from 'react-icons/wi';
import { HiArrowRight } from 'react-icons/hi';
import { SERVICES, STATS } from '../constants';
import { useScrollAnimation, useCountUp } from '../hooks/useAnimations';

const ICON_MAP = {
  FaOilCan, FaWrench, FaCar, FaShieldAlt, FaCogs, FaTachometerAlt,
  FaMicroscope: MdEngineering,
  FaThermometerHalf: WiThermometer,
};

function StatBlock({ stat, index }) {
  const { count, ref } = useCountUp(stat.value);
  return (
    <div ref={ref} className="text-center">
      <div className="font-orbitron font-black text-4xl gradient-text-blue mb-1">
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div className="font-poppins text-xs text-white/35 uppercase tracking-widest">{stat.label}</div>
    </div>
  );
}

export default function ServicesPage() {
  const headRef = useScrollAnimation({ y: 30, opacity: 0 });

  return (
    <>
      <Helmet>
        <title>Services | Khyber Motors Suzuki</title>
        <meta name="description" content="Expert Suzuki service and maintenance at Khyber Motors. Genuine parts, certified technicians, warranty support." />
      </Helmet>

      {/* Hero */}
      <section className="pt-36 pb-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#05050A,#0A0A18)' }}>
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(rgba(26,86,219,1) 1px, transparent 1px), linear-gradient(90deg, rgba(26,86,219,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={headRef}>
          <span className="section-tag mb-4">After Sales</span>
          <h1 className="font-montserrat font-black text-5xl md:text-7xl text-white mb-6">
            Expert <span className="gradient-text">Service</span><br />You Can Trust
          </h1>
          <p className="font-poppins text-white/50 max-w-2xl text-lg mb-10">
            Our authorized service center is staffed by Suzuki-certified technicians using only genuine parts — keeping your vehicle in peak condition throughout its lifecycle.
          </p>
          <Link to="/contact" className="btn-primary group inline-flex items-center gap-2">
            <span className="relative z-10">Book a Service</span>
            <HiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16" style={{ background: 'rgba(26,86,219,0.05)', borderTop: '1px solid rgba(26,86,219,0.1)', borderBottom: '1px solid rgba(26,86,219,0.1)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s, i) => <StatBlock key={s.label} stat={s} index={i} />)}
        </div>
      </section>

      {/* Service cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-tag mb-4 justify-center">Services</span>
            <h2 className="font-montserrat font-black text-4xl md:text-5xl text-white">
              What We <span className="gradient-text">Offer</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => {
              const Icon = ICON_MAP[s.icon] || FaWrench;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass group rounded-xl p-6 hover:border-suzuki-blue/30 transition-all duration-400 relative overflow-hidden"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: 'radial-gradient(circle at 50% 0%, rgba(26,86,219,0.1) 0%, transparent 70%)' }} />
                  <div className="w-12 h-12 rounded-xl glass-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={20} style={{ color: '#00D4FF' }} />
                  </div>
                  <h3 className="font-montserrat font-bold text-base text-white mb-2 group-hover:text-suzuki-electric transition-colors">
                    {s.title}
                  </h3>
                  <p className="font-poppins text-sm text-white/40 leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(26,86,219,0.08), transparent)' }}>
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(26,86,219,0.4), transparent)' }} />
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-montserrat font-black text-4xl text-white mb-4">
            Ready to Book <span className="gradient-text">Service?</span>
          </h2>
          <p className="font-poppins text-white/50 mb-8">
            Contact us to schedule your service appointment. We'll get your Suzuki back to peak condition.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-primary group inline-flex items-center gap-2">
              <span className="relative z-10">Schedule Service</span>
              <HiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="tel:03033030733" className="btn-outline inline-flex items-center gap-2">
              Call 03033030733
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
