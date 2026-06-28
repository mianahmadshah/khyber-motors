import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useAnimations';
import { STATS } from '../../constants';

function Stat({ stat, i }) {
  const { count, ref } = useCountUp(stat.value);
  return (
    <motion.div
      initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.55, delay:i*0.1 }}
      ref={ref} className="text-center group px-6 py-8"
    >
      <div className="font-orbitron font-black text-5xl text-white mb-1">
        {count.toLocaleString()}<span style={{ color:'#E31837' }}>{stat.suffix}</span>
      </div>
      <div className="font-poppins text-xs text-white/40 uppercase tracking-widest">{stat.label}</div>
      <div className="mt-3 h-0.5 w-8 mx-auto rounded-full transition-all duration-500 group-hover:w-16"
        style={{ background:'#E31837' }}/>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative" style={{ background:'linear-gradient(135deg, #03040A, #08091A, #03040A)' }}>
      <div className="divider-red"/>
      {/* Blue top strip (Suzuki Pakistan style) */}
      <div className="py-1" style={{ background:'#003087' }}>
        <p className="text-center font-orbitron text-[10px] tracking-[0.4em] text-white/60">
          TRUSTED BY THOUSANDS · NATIONWIDE DELIVERY · AUTHORIZED SUZUKI
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0"
          style={{ borderColor:'rgba(255,255,255,0.05)' }}>
          {STATS.map((s, i) => <Stat key={s.label} stat={s} i={i}/>)}
        </div>
      </div>
      <div className="divider-red"/>
    </section>
  );
}
