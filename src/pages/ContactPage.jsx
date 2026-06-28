import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebookF } from 'react-icons/fa';
import { HiArrowRight, HiCheck } from 'react-icons/hi';
import { useScrollAnimation } from '../hooks/useAnimations';
import { SITE, VEHICLES } from '../constants';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const headRef = useScrollAnimation({ y: 30, opacity: 0 });

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    // Simulate submit
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  const contactInfo = [
    { icon: FaPhone,        label: 'Primary',   value: SITE.phone,   href: `tel:${SITE.phone}` },
    { icon: FaPhone,        label: 'Landline',  value: SITE.phone2,  href: `tel:${SITE.phone2}` },
    { icon: FaEnvelope,     label: 'Email',     value: SITE.email,   href: `mailto:${SITE.email}` },
    { icon: FaMapMarkerAlt, label: 'Location',  value: SITE.address, href: 'https://maps.google.com/?q=Charsadda+KPK' },
  ];

  return (
    <>
      <Helmet>
        <title>Contact | Khyber Motors Suzuki</title>
        <meta name="description" content="Contact Khyber Motors Suzuki. Book a test drive, inquire about a vehicle, or schedule service. Nationwide delivery available." />
      </Helmet>

      {/* Hero */}
      <section className="pt-36 pb-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#05050A,#0A0A18)' }}>
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(rgba(26,86,219,1) 1px,transparent 1px),linear-gradient(90deg,rgba(26,86,219,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={headRef}>
          <span className="section-tag mb-4">Get in Touch</span>
          <h1 className="font-montserrat font-black text-5xl md:text-7xl text-white mb-4">
            Let's <span className="gradient-text">Talk</span>
          </h1>
          <p className="font-poppins text-white/50 max-w-xl text-lg">
            Book a test drive, ask about pricing, or arrange nationwide delivery. Our team is ready to help.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-5 gap-12">

          {/* Contact info column */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-montserrat font-bold text-2xl text-white mb-8">Reach Out</h2>

            {contactInfo.map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                target={item.label === 'Location' ? '_blank' : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 glass rounded-xl p-5 hover:border-suzuki-blue/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 glass-blue rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <item.icon size={16} style={{ color: '#00D4FF' }} />
                </div>
                <div>
                  <p className="font-orbitron text-[10px] text-white/25 uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="font-poppins text-sm text-white/75 group-hover:text-white transition-colors break-all">{item.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Working hours */}
            <div className="glass rounded-xl p-5">
              <p className="font-montserrat font-semibold text-sm text-white mb-4">Working Hours</p>
              {[
                { days: 'Mon – Sat', time: '9:00 AM – 7:00 PM' },
                { days: 'Sunday',    time: '10:00 AM – 4:00 PM' },
              ].map((h) => (
                <div key={h.days} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                  <span className="font-poppins text-xs text-white/40">{h.days}</span>
                  <span className="font-poppins text-xs font-medium text-white/70">{h.time}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3">
              <a href={SITE.facebook} target="_blank" rel="noreferrer"
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-suzuki-electric hover:border-suzuki-blue/30 transition-all">
                <FaFacebookF size={14}/>
              </a>
              <a href={`https://wa.me/92${SITE.phone.slice(1)}`} target="_blank" rel="noreferrer"
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-suzuki-electric hover:border-suzuki-blue/30 transition-all">
                <FaWhatsapp size={14}/>
              </a>
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-3">
            <div className="glass rounded-2xl p-8 relative overflow-hidden">
              {/* Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 100% 0%, rgba(26,86,219,0.08), transparent 60%)' }} />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 rounded-full glass-blue flex items-center justify-center mb-6">
                    <HiCheck size={36} style={{ color: '#00D4FF' }} />
                  </div>
                  <h3 className="font-montserrat font-black text-2xl text-white mb-3">Message Received!</h3>
                  <p className="font-poppins text-white/50 mb-8">Our sales team will contact you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline text-sm py-3 px-8">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="font-montserrat font-bold text-xl text-white mb-8">Send a Message</h2>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <FormField
                        label="Full Name"
                        error={errors.name}
                        {...register('name', { required: 'Name is required' })}
                      />
                      <FormField
                        label="Phone Number"
                        type="tel"
                        error={errors.phone}
                        {...register('phone', {
                          required: 'Phone is required',
                          pattern: { value: /^[0-9+\-\s]{10,}$/, message: 'Enter a valid phone number' },
                        })}
                      />
                    </div>

                    <FormField
                      label="Email Address (optional)"
                      type="email"
                      error={errors.email}
                      {...register('email', {
                        pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                      })}
                    />

                    {/* Inquiry type */}
                    <div className="relative">
                      <label className="block font-poppins text-xs text-white/40 mb-2 uppercase tracking-widest">
                        Inquiry Type
                      </label>
                      <select
                        className="w-full glass rounded-xl px-5 py-4 font-poppins text-sm text-white/80 outline-none appearance-none"
                        style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
                        {...register('inquiry')}
                      >
                        <option value="" style={{ background: '#0A0A1A' }}>Select vehicle or service…</option>
                        {VEHICLES.map((v) => (
                          <option key={v.id} value={v.id} style={{ background: '#0A0A1A' }}>
                            Inquiry — {v.name}
                          </option>
                        ))}
                        <option value="service"      style={{ background: '#0A0A1A' }}>After-Sales Service</option>
                        <option value="nationwide"   style={{ background: '#0A0A1A' }}>Nationwide Booking</option>
                        <option value="testdrive"    style={{ background: '#0A0A1A' }}>Test Drive Request</option>
                      </select>
                    </div>

                    {/* City */}
                    <FormField
                      label="Your City"
                      error={errors.city}
                      {...register('city', { required: 'City is required' })}
                    />

                    {/* Message */}
                    <div>
                      <label className="block font-poppins text-xs text-white/40 mb-2 uppercase tracking-widest">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us how we can help…"
                        className="w-full glass rounded-xl px-5 py-4 font-poppins text-sm text-white/80 placeholder-white/20 outline-none resize-none focus:border-suzuki-blue/40 transition-colors"
                        style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
                        {...register('message')}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center group"
                    >
                      {loading ? (
                        <span className="relative z-10 flex items-center gap-2">
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                          </svg>
                          Sending…
                        </span>
                      ) : (
                        <>
                          <span className="relative z-10">Submit Request</span>
                          <HiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="glass rounded-2xl overflow-hidden" style={{ height: '400px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105615.11195610086!2d71.67069098485207!3d34.14856403072235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d946ed71fb8e61%3A0xc39bcffcde954602!2sCharsadda%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%" height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(200deg) saturate(0.8)' }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Khyber Motors Location"
            />
          </div>
          <div className="mt-4 text-center">
            <p className="font-poppins text-sm text-white/35">{SITE.address}</p>
          </div>
        </div>
      </section>
    </>
  );
}

// Reusable form field
function FormField({ label, type = 'text', error, ...props }) {
  return (
    <div>
      <label className="block font-poppins text-xs text-white/40 mb-2 uppercase tracking-widest">
        {label}
      </label>
      <input
        type={type}
        className={`w-full glass rounded-xl px-5 py-4 font-poppins text-sm text-white/80 placeholder-white/20 outline-none transition-colors ${
          error ? 'border-red-500/50' : 'focus:border-suzuki-blue/40'
        }`}
        style={{ border: `1px solid ${error ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.08)'}`, background: 'rgba(255,255,255,0.03)' }}
        placeholder={label}
        {...props}
      />
      {error && (
        <p className="mt-1 font-poppins text-xs text-red-400">{error.message}</p>
      )}
    </div>
  );
}
