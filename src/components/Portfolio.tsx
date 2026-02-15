import { motion } from "framer-motion";
import { projects } from "../data/mockData";
import { cn } from "../utils/cn";

export const Portfolio = () => {
  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              className="text-4xl font-bold mb-4 tracking-tight"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Our Work
            </motion.h2>
            <motion.p 
              className="text-slate-400 max-w-lg"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Selected productions showcasing the intersection of artificial intelligence and human creativity.
            </motion.p>
          </div>
          
          <div className="flex gap-4">
            <button className="px-4 py-2 border border-white/10 rounded hover:bg-white/5 transition-colors">All Projects</button>
            <button className="px-4 py-2 text-slate-400 hover:text-white transition-colors">AI Gen</button>
            <button className="px-4 py-2 text-slate-400 hover:text-white transition-colors">VFX</button>
          </div>
        </div>

        <div className="masonry-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={cn(
                "group relative overflow-hidden rounded-xl bg-background-dark/50",
                project.layout === "wide" && "item-wide",
                project.layout === "tall" && "item-tall"
              )}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-primary text-xs font-bold uppercase mb-2">
                  {project.category} {project.duration && `• ${project.duration}`}
                </span>
                <h3 className="text-2xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
