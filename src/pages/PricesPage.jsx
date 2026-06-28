import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { PRICE_TABLE, SITE } from '../constants';

export default function PricesPage() {
  const [activeModel, setActiveModel] = useState(null);

  return (
    <>
      <Helmet>
        <title>Price List 2026 | Suzuki Khyber Motors</title>
        <meta name="description" content="Official 2026 Suzuki price list Pakistan. Alto, Swift, Fronx, Cultus, Every — Filer and Non-Filer retail prices from authorized dealer." />
      </Helmet>

      {/* Hero */}
      <section className="pt-36 pb-16 relative overflow-hidden"
        style={{ background:'linear-gradient(135deg, #04050A, #07091A)' }}>
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{ backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'48px 48px' }}/>
        {/* Blue top strip */}
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background:'#003087' }}/>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity:0,y:28 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.6 }}>
            <span className="section-tag mb-4">2026 Official Rates</span>
            <h1 className="font-montserrat font-black text-white mb-4"
              style={{ fontSize:'clamp(2.5rem,6vw,5rem)' }}>
              Vehicle <span style={{ color:'#E31837' }}>Price List</span>
            </h1>
            <p className="font-poppins text-white/50 text-base max-w-2xl mb-2">
              Authorized 7S Dealership of Pak Suzuki Motor Company Ltd.
            </p>
            <p className="font-poppins text-xs text-white/30 max-w-2xl">
              * Prices are indicative. Please confirm current prices before booking. Pay order in favor of Pak Suzuki Motor Company.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Price tables */}
      <section className="py-16" style={{ background:'#07080F' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          {PRICE_TABLE.map((model, mi) => (
            <motion.div
              key={model.model}
              initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, margin:'-40px' }} transition={{ duration:0.55, delay:mi*0.08 }}
              className="rounded-2xl overflow-hidden"
              style={{ background:'#0D1120', border:'1px solid rgba(255,255,255,0.07)' }}
            >
              {/* Model header */}
              <div className="flex items-center gap-5 p-6 border-b" style={{ borderColor:'rgba(255,255,255,0.07)', background:'rgba(0,48,135,0.08)' }}>
                <img src={model.img} alt={model.model}
                  className="h-16 w-32 object-contain drop-shadow-lg" loading="lazy"/>
                <div className="flex-1">
                  <h2 className="font-montserrat font-black text-xl text-white">{model.model}</h2>
                  <p className="font-poppins text-xs text-white/35 mt-0.5">{model.variants.length} variants available</p>
                </div>
                <Link to={`/vehicles/${PRICE_TABLE.indexOf(model)===0?'alto':PRICE_TABLE.indexOf(model)===1?'cultus':PRICE_TABLE.indexOf(model)===2?'swift':PRICE_TABLE.indexOf(model)===3?'every':'fronx'}`}
                  className="hidden sm:flex items-center gap-1.5 font-montserrat text-xs font-bold text-white/40 hover:text-suzuki-red transition-colors">
                  View Details <HiArrowRight size={12}/>
                </Link>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background:'rgba(0,0,0,0.3)', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
                      <th className="text-left px-6 py-3 font-orbitron text-[10px] tracking-wider text-white/30">VARIANT</th>
                      <th className="text-right px-4 py-3 font-orbitron text-[10px] tracking-wider text-white/30">EX-FACTORY</th>
                      <th className="text-right px-4 py-3 font-orbitron text-[10px] tracking-wider text-white/30 hidden sm:table-cell">FILER TAX</th>
                      <th className="text-right px-4 py-3 font-orbitron text-[10px] tracking-wider" style={{ color:'#1A6FD4' }}>RETAIL (FILER)</th>
                      <th className="text-right px-6 py-3 font-orbitron text-[10px] tracking-wider text-white/20 hidden lg:table-cell">RETAIL (NON-FILER)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {model.variants.map((v, vi) => (
                      <tr key={vi}
                        className="border-t hover:bg-white/[0.02] transition-colors"
                        style={{ borderColor:'rgba(255,255,255,0.04)' }}>
                        <td className="px-6 py-4">
                          <span className="font-poppins text-sm font-medium text-white/80">{v.name}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="font-poppins text-sm text-white/50">Rs {v.ex}</span>
                        </td>
                        <td className="px-4 py-4 text-right hidden sm:table-cell">
                          <span className="font-poppins text-sm text-white/35">Rs {v.filerTax}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="font-orbitron font-bold text-sm text-white">Rs {v.filerRetail}</span>
                        </td>
                        <td className="px-6 py-4 text-right hidden lg:table-cell">
                          <span className="font-poppins text-sm text-white/30">Rs {v.nfRetail}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Book CTA */}
              <div className="px-6 py-4 flex items-center justify-between"
                style={{ borderTop:'1px solid rgba(255,255,255,0.05)', background:'rgba(227,24,55,0.04)' }}>
                <p className="font-poppins text-xs text-white/25">
                  Prices include applicable taxes for filer category
                </p>
                <Link to="/contact"
                  className="font-montserrat text-xs font-bold px-4 py-2 rounded transition-all hover:opacity-90"
                  style={{ background:'#E31837', color:'#fff' }}>
                  Book This Model
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-10">
          <div className="rounded-xl p-6" style={{ background:'rgba(0,48,135,0.1)', border:'1px solid rgba(0,48,135,0.2)' }}>
            <h3 className="font-montserrat font-bold text-sm text-white mb-2">Important Note</h3>
            <p className="font-poppins text-xs text-white/45 leading-relaxed">
              All prices listed are Ex-Factory (before taxes) and Retail (Filer) rates as per official Pak Suzuki Motor Company pricing. Non-filer rates may vary. 
              Prices are subject to change without prior notice. Please contact Khyber Motors at <a href={`tel:${SITE.phone}`} className="text-suzuki-red hover:underline">{SITE.phone}</a> to confirm current prices and delivery timelines before placing your order.
              Pay orders must be made in favor of <strong className="text-white/70">Pak Suzuki Motor Company Limited</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background:'#09090F' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-montserrat font-black text-3xl text-white mb-4">
            Ready to <span style={{ color:'#E31837' }}>Book?</span>
          </h2>
          <p className="font-poppins text-white/45 mb-8">
            Contact us to place your order. We accept nationwide bookings with home delivery across Pakistan.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact" className="btn-primary group inline-flex items-center gap-2">
              <span className="relative z-10">Place Your Order</span>
              <HiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1"/>
            </Link>
            <a href={`tel:${SITE.phone}`} className="btn-outline inline-flex items-center gap-2">
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
