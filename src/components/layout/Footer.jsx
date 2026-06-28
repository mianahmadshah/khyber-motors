import { Link } from 'react-router-dom';
import { FaFacebookF, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { NAV_LINKS, SITE, VEHICLES } from '../../constants';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background:'#04050A', borderTop:'1px solid rgba(255,255,255,0.05)' }}>

      {/* Blue band at top */}
      <div className="py-3" style={{ background:'#003087' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <p className="font-orbitron text-[10px] tracking-[0.35em] text-white/70">
            AUTHORIZED 7S SUZUKI DEALERSHIP · PAK SUZUKI MOTOR COMPANY LTD
          </p>
          <a href={`tel:${SITE.phone}`} className="font-montserrat text-xs font-bold text-white/80 hover:text-white flex items-center gap-2 transition-colors">
            <FaPhone size={11}/> {SITE.phone} — Nationwide Delivery
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
                style={{ background:'#E31837' }}>
                <span className="font-montserrat font-black text-white text-xl leading-none">S</span>
              </div>
              <div>
                <div className="font-montserrat font-black text-white text-base leading-tight tracking-wider">
                  KHYBER <span style={{ color:'#E31837' }}>MOTORS</span>
                </div>
                <div className="font-orbitron text-[8px] text-white/30 tracking-[0.25em]">SUZUKI · CHARSADDA</div>
              </div>
            </Link>

            <p className="font-poppins text-xs text-white/40 leading-relaxed mb-5">
              Your trusted authorized Suzuki dealership serving customers across Pakistan with the finest cars, genuine parts, and expert maintenance for over two decades.
            </p>

            <div className="flex gap-2">
              <a href={SITE.facebook} target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded flex items-center justify-center transition-colors hover:bg-suzuki-red text-white/40 hover:text-white"
                style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)' }}>
                <FaFacebookF size={13}/>
              </a>
              <a href={`https://wa.me/92${SITE.phone.slice(1)}`} target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded flex items-center justify-center transition-colors hover:bg-suzuki-red text-white/40 hover:text-white"
                style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)' }}>
                <FaWhatsapp size={14}/>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-montserrat font-bold text-xs tracking-widest text-white/60 uppercase mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(l => (
                <li key={l.path}>
                  <Link to={l.path}
                    className="font-poppins text-sm text-white/40 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-3 h-px transition-all duration-300 group-hover:w-5"
                      style={{ background:'#E31837' }}/>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Models */}
          <div>
            <h4 className="font-montserrat font-bold text-xs tracking-widest text-white/60 uppercase mb-5">Our Models</h4>
            <ul className="space-y-2.5">
              {VEHICLES.map(v => (
                <li key={v.id}>
                  <Link to={`/vehicles/${v.id}`}
                    className="font-poppins text-sm text-white/40 hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-3 h-px transition-all duration-300 group-hover:w-5"
                      style={{ background:'#E31837' }}/>
                    {v.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-montserrat font-bold text-xs tracking-widest text-white/60 uppercase mb-5">Showroom Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="flex-shrink-0 mt-0.5" size={13} style={{ color:'#E31837' }}/>
                <span className="font-poppins text-sm text-white/40 leading-relaxed">{SITE.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="flex-shrink-0" size={13} style={{ color:'#E31837' }}/>
                <a href={`tel:${SITE.phone}`} className="font-poppins text-sm text-white/40 hover:text-white transition-colors">{SITE.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="flex-shrink-0" size={13} style={{ color:'#E31837' }}/>
                <a href={`tel:${SITE.phone2}`} className="font-poppins text-sm text-white/40 hover:text-white transition-colors">{SITE.phone2}</a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="flex-shrink-0" size={13} style={{ color:'#E31837' }}/>
                <a href={`mailto:${SITE.email}`} className="font-poppins text-sm text-white/40 hover:text-white transition-colors break-all">{SITE.email}</a>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t" style={{ borderColor:'rgba(255,255,255,0.06)' }}>
              <p className="font-orbitron text-[9px] text-white/20 mb-1">WORKING HOURS</p>
              <p className="font-poppins text-xs text-white/35">Mon–Sat: 9AM–7PM</p>
              <p className="font-poppins text-xs text-white/35">Sunday: 10AM–4PM</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderColor:'rgba(255,255,255,0.05)' }}>
          <p className="font-poppins text-xs text-white/20">
            © {year} Suzuki Khyber Motors. All rights reserved. Authorized Dealer — Pak Suzuki Motor Company Ltd.
          </p>
          <Link to="/prices" className="font-orbitron text-[10px] tracking-widest text-white/20 hover:text-white/50 transition-colors">
            VIEW FULL PRICE LIST →
          </Link>
        </div>
      </div>
    </footer>
  );
}
