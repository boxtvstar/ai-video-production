import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll({ target: containerRef });
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-dark/50 to-background-dark z-10" />
        <motion.div 
          className="w-full h-full"
          style={{ y }}
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf2FPt6PmalUaJ8d4I2DuMo3Z-wWO3z59Xpr_k2pnVTTPXgGhNKMABQRMer0QvbkGoF_x3GBMy-6bPNEgrF_-8SMZ_CQp5YKIWreN3XFw92L3xhE4PxBd4Twy9s2FPQd2pGaqJiruFnN_z-n0NkKth5ed_IVO5xZXbdj1nGYo9cFEQ2737NeOpozj5uihYpJXHXT4TRTvExVmXWZ9x2c53c1DY94xbs6umntZWOJ0VOnTVW9s4vgAzag8euQVhZ7Y13XtqgATO3qM"
            alt="Hero background"
            className="w-full h-full object-cover opacity-40 scale-105"
            draggable={false}
          />
        </motion.div>
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Now Powered by Sora 2.0</span>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-none text-gradient"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          FUTURE OF VIDEO
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Elevating cinematic narratives through advanced AI generation and high-end visual effects. From prompt to production in cinematic 8K.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#work"
            className="group flex items-center gap-3 px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(43,108,238,0.4)] transition-all"
          >
            View Showreel
            <span className="material-icons text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </a>
          <a
            href="#contact"
            className="px-8 py-4 glass text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
          >
            Start a Project
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <span className="material-icons text-white">keyboard_arrow_down</span>
      </div>
    </section>
  );
};
