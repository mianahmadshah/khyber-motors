import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #05050A, #0A0A18)' }}>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(26,86,219,0.08) 0%, transparent 70%)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center relative z-10 px-6"
      >
        <p className="font-orbitron text-8xl font-black gradient-text-blue mb-4">404</p>
        <h1 className="font-montserrat font-black text-3xl text-white mb-4">Page Not Found</h1>
        <p className="font-poppins text-white/40 mb-10">Looks like this road doesn't lead anywhere.</p>
        <Link to="/" className="btn-primary group inline-flex items-center gap-2">
          <span className="relative z-10">Back to Home</span>
          <HiArrowRight className="relative z-10 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </div>
  );
}
