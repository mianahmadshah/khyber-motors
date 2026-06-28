import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useAnimations';
import { STATS } from '../constants';

// Internal component to render individual statistic cards safely
function StatBlock({ stat, index }) {
  const blockRef = useScrollAnimation({ y: 20, opacity: 0 });

  return (
    <motion.div
      ref={blockRef}
      className="text-center p-4 glass rounded-xl border border-white/5"
    >
      <h3 className="font-orbitron font-black text-3xl md:text-4xl text-white mb-2">
        {stat.value}
      </h3>
      <p className="font-poppins text-xs md:text-sm text-white/50 uppercase tracking-wider">
        {stat.label}
      </p>
    </motion.div>
  );
}

const TIMELINE = [
  { year: '2004', title: 'Founded',           desc: 'Khyber Motors established as an authorized Suzuki dealership in Charsadda, KPK.' },
  { year: '2008', title: 'Service Expansion',    desc: 'Opened our dedicated service center with Suzuki-certified technicians.' },
  { year: '2015', title: '1,000 Cars Milestone', desc: 'Celebrated selling 1,000 vehicles across KPK and surrounding regions.' },
  { year: '2019', title: 'Nationwide Delivery',  desc: 'Launched nationwide delivery service, making Suzukis accessible across all of Pakistan.' },
  { year: '2023', title: 'Fronx Launch',          desc: 'Became a launch partner for the all-new Suzuki Fronx Smart Hybrid SUV in Pakistan.' },
  { year: '2024', title: '5,000 Happy Customers',desc: 'Milestone of 5,000 satisfied customers trusting Khyber Motors for their Suzuki needs.' },
];

export default function AboutPage() {
  const headRef = useScrollAnimation({ y: 30, opacity: 0 });

  return (
    <>
      <Helmet>
        <title>About Us | Khyber Motors Suzuki</title>
        <meta name="description" content="Learn about Khyber Motors Suzuki — authorized dealership in Charsadda KPK with 20+ years of service excellence." />
      </Helmet>

      {/* Hero */}
      <section className="pt-36 pb-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#05050A,#0A0A18)' }}>
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(rgba(26,86,219,1) 1px, transparent 1px), linear-gradient(90deg, rgba(26,86,219,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={headRef}>
          <span className="section-tag mb-4">Our Story</span>
          <h1 className="font-montserrat font-black text-5xl md:text-7xl text-white mb-6 max-w-2xl">
            Two Decades of <span className="gradient-text">Driving Excellence</span>
          </h1>
          <p className="font-poppins text-white/50 max-w-2xl text-lg">
            Since 2004, Khyber Motors has been the most trusted Suzuki dealership in KPK — built on transparency, genuine relationships, and a genuine love for Suzuki automobiles.
          </p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          {[
            { label: 'Mission', title: 'Making Quality Cars Accessible', text: 'To provide every Pakistani family access to reliable, fuel-efficient Suzuki vehicles through transparent pricing, seamless delivery, and lifelong after-sales partnership.' },
            { label: 'Vision', title: 'The Most Trusted Dealer in Pakistan', text: 'To become Pakistan\'s most recommended automotive dealership — a name synonymous with honesty, expertise, and customer care across all 4 provinces.' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-8 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5"
                style={{ background: 'radial-gradient(circle, #00D4FF, transparent)' }} />
              <span className="section-tag mb-4">{item.label}</span>
              <h2 className="font-montserrat font-black text-2xl text-white mb-4">{item.title}</h2>
              <p className="font-poppins text-white/50 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16" style={{ background: 'rgba(26,86,219,0.04)', borderTop: '1px solid rgba(26,86,219,0.08)', borderBottom: '1px solid rgba(26,86,219,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS && STATS.map((s, i) => <StatBlock key={s.label || i} stat={s} index={i} />)}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-tag mb-4 justify-center">Journey</span>
            <h2 className="font-montserrat font-black text-4xl text-white">Our <span className="gradient-text">Timeline</span></h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(180deg, transparent, #1A56DB 20%, #00D4FF 50%, #1A56DB 80%, transparent)' }} />

            <div className="space-y-8 pl-20">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative glass rounded-xl p-6 group hover:border-suzuki-blue/20 transition-all"
                >
                  {/* Dot */}
                  <div className="absolute -left-[52px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-blue-500 glass flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="font-orbitron font-bold text-xl flex-shrink-0" style={{ color: '#00D4FF' }}>{item.year}</span>
                    <div>
                      <h3 className="font-montserrat font-bold text-base text-white mb-1">{item.title}</h3>
                      <p className="font-poppins text-sm text-white/45">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Showroom photo */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden relative" style={{ height: '400px' }}>
            <img
              src="https://suzukikhybermotors.pk/images/suzuki_khyber_showroom_charsadda.png"
              alt="Khyber Motors Showroom"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(5,5,10,0.8) 0%, transparent 60%)' }} />
            <div className="absolute bottom-8 left-8">
              <p className="font-montserrat font-bold text-xl text-white mb-1">Our Showroom</p>
              <p className="font-poppins text-sm text-white/50">Main Tangi Road, Kosar Abad, Charsadda, KPK</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}