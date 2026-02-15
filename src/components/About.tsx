import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const About = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section 
      ref={containerRef}
      id="about" 
      className="py-32 px-6 overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -mr-48 -mt-48" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Redefining the production pipeline.</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Traditional studios take months. We take weeks. By leveraging our proprietary AI engine integrated with traditional VFX mastery, we deliver cinematic quality at the speed of thought.
            </p>
            
            <div className="grid grid-cols-2 gap-10">
              <div>
                <motion.div 
                  className="text-4xl font-bold text-primary mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  120+
                </motion.div>
                <div className="text-sm uppercase tracking-widest text-slate-500 font-bold">Projects Delivered</div>
              </div>
              <div>
                <motion.div 
                  className="text-4xl font-bold text-primary mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring" }}
                >
                  4x
                </motion.div>
                <div className="text-sm uppercase tracking-widest text-slate-500 font-bold">Faster Pipeline</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="relative"
            style={{ y }}
          >
            <div className="aspect-video glass rounded-2xl overflow-hidden border border-white/10 group cursor-pointer relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWrvEsVELwdOG4PacEVP31Pw3z8pxfqk32eHhQe_1eSIrjBOT8KA4wLaj7NjaJquLFyZqJYU9IEMPSnl-XP61aqOwvR6Uzz2LWAAipVa2x-FdLORRWZtvAA_0USMr6dhIpBnCgwxvU6YiJ6XZB_S4ztXmzq1UvpXH9I5nFAbrIzOdbCyDUnaamdo3K_frZUdSoypJugCFCBBZKXdOPoJgsBAzSfyqWu6d5ejKc6ziDSrRGX2hBFT-9Fa1NRMCkjrBRcPz-V7JRLj8" 
                alt="Our Process" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
              />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                  <span className="material-icons text-white text-4xl">play_circle_outline</span>
                </div>
              </div>
            </div>
            
            <motion.div 
              className="absolute -bottom-6 -left-6 p-6 glass rounded-xl border border-white/10 hidden md:block max-w-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-sm font-medium italic">"The future isn't just AI, it's AI-augmented talent."</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
