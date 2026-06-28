import { motion } from 'framer-motion';
import { FaShieldAlt, FaTruck, FaCertificate, FaHandshake, FaTools, FaHeadset } from 'react-icons/fa';

const REASONS = [
  { icon:FaCertificate, title:'Authorized 7S Dealer',    desc:'Official Pak Suzuki Motor Company dealership with full manufacturer backing, warranty support, and genuine parts.' },
  { icon:FaTruck,       title:'Nationwide Delivery',     desc:'We deliver your new Suzuki to any city in Pakistan — Karachi, Lahore, Islamabad, Peshawar, and beyond.' },
  { icon:FaShieldAlt,   title:'Transparent Pricing',    desc:'No hidden fees or surprise charges. The price we quote is the price you pay — always Ex-Factory rates published clearly.' },
  { icon:FaTools,       title:'Expert Service Center',  desc:'Suzuki-certified technicians with years of experience in Suzuki vehicles, using genuine ECSTAR parts only.' },
  { icon:FaHandshake,   title:'20+ Years of Trust',     desc:'Since 2004, thousands of families across KPK have trusted us for their Suzuki purchases and after-sales needs.' },
  { icon:FaHeadset,     title:'Dedicated Support',      desc:'Our team is available 6 days a week to assist with booking inquiries, test drives, and after-sales questions.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background:'#09090F' }}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{ backgroundImage:'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize:'40px 40px' }}/>

      {/* Red left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background:'linear-gradient(180deg, transparent, #E31837 30%, #E31837 70%, transparent)' }}/>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.6 }}
          className="grid lg:grid-cols-2 gap-10 items-end mb-16"
        >
          <div>
            <span className="section-tag mb-3">Why Us</span>
            <h2 className="font-montserrat font-black text-white" style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>
              Why Choose <span style={{ color:'#E31837' }}>Khyber Motors</span>
            </h2>
          </div>
          <p className="font-poppins text-sm text-white/45 leading-relaxed max-w-md">
            With over two decades of serving customers across Pakistan, Khyber Motors has built a reputation on trust, transparency, and excellence.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity:0, y:36 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, margin:'-50px' }} transition={{ duration:0.55, delay:i*0.08 }}
              className="group rounded-xl p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.07)' }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
                style={{ background:'radial-gradient(circle at 0% 0%, rgba(227,24,55,0.06), transparent 60%)' }}/>
              {/* Top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400"
                style={{ background:'#E31837' }}/>

              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                style={{ background:'rgba(0,48,135,0.2)', border:'1px solid rgba(0,48,135,0.3)' }}>
                <r.icon size={20} style={{ color:'#1A6FD4' }}/>
              </div>

              <h3 className="font-montserrat font-bold text-base text-white mb-2 group-hover:text-suzuki-red transition-colors">
                {r.title}
              </h3>
              <p className="font-poppins text-xs text-white/40 leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
