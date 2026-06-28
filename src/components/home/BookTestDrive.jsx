import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import { SITE } from '../../constants';

export default function BookTestDrive() {
  return (
    <section className="relative overflow-hidden py-24"
      style={{ background:'linear-gradient(135deg, #001A4D 0%, #003087 50%, #001A4D 100%)' }}>

      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage:'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize:'32px 32px' }}/>

      {/* Red diagonal accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -right-20 top-0 bottom-0 w-80 opacity-10"
          style={{ background:'linear-gradient(135deg, transparent 40%, #E31837 100%)', transform:'skewX(-8deg)' }}/>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.7 }}>
            <span className="inline-flex items-center gap-2 font-orbitron text-[10px] tracking-[0.3em] text-white/50 mb-4">
              <span className="w-5 h-0.5 bg-white/30"/>TEST DRIVE
            </span>
            <h2 className="font-montserrat font-black text-white mb-4"
              style={{ fontSize:'clamp(2rem,4vw,3.5rem)', lineHeight:1.1 }}>
              Experience It<br/><span style={{ color:'#E31837' }}>Before You Buy</span>
            </h2>
            <p className="font-poppins text-white/60 text-base mb-8 max-w-md">
              Book a free test drive today. Our team will bring the car to your location — or visit our showroom in Charsadda. Nationwide delivery available across all of Pakistan.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mb-8">
              {['Free Test Drive','No Booking Fee','Nationwide Delivery','Genuine Suzuki'].map(t => (
                <div key={t} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background:'rgba(255,255,255,0.15)' }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-white"/>
                  </div>
                  <span className="font-poppins text-xs text-white/50">{t}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary group inline-flex items-center gap-2">
                <span className="relative z-10">Book Now</span>
                <HiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1"/>
              </Link>
              <a href={`https://wa.me/92${SITE.phone.slice(1)}?text=Hello, I'd like to book a test drive`}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded font-montserrat font-bold text-sm tracking-widest uppercase text-white transition-all hover:bg-white/10"
                style={{ border:'1.5px solid rgba(255,255,255,0.25)' }}>
                <FaWhatsapp size={16}/> WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right — contact quick panel */}
          <motion.div
            initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.7, delay:0.15 }}>
            <div className="rounded-xl p-8" style={{ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)' }}>
              <h3 className="font-montserrat font-bold text-lg text-white mb-6">Reach Us Directly</h3>

              {[
                { icon:FaPhone,    label:'Call for Booking',     val:SITE.phone,  href:`tel:${SITE.phone}` },
                { icon:FaPhone,    label:'Landline',              val:SITE.phone2, href:`tel:${SITE.phone2}` },
                { icon:FaWhatsapp, label:'WhatsApp',              val:SITE.phone,  href:`https://wa.me/92${SITE.phone.slice(1)}` },
              ].map((item, i) => (
                <a key={i} href={item.href} target={item.label==='WhatsApp'?'_blank':undefined} rel="noreferrer"
                  className="flex items-center gap-4 py-4 border-b hover:text-white transition-colors group"
                  style={{ borderColor:'rgba(255,255,255,0.08)' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-suzuki-red"
                    style={{ background:'rgba(227,24,55,0.2)' }}>
                    <item.icon size={15} style={{ color:'#E31837' }} className="group-hover:text-white"/>
                  </div>
                  <div>
                    <p className="font-orbitron text-[10px] text-white/30 mb-0.5">{item.label}</p>
                    <p className="font-montserrat font-bold text-sm text-white">{item.val}</p>
                  </div>
                </a>
              ))}

              <div className="mt-6 pt-4">
                <p className="font-orbitron text-[10px] text-white/25 mb-1">SHOWROOM</p>
                <p className="font-poppins text-sm text-white/55">{SITE.address}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
