import { motion } from 'framer-motion';
import { Boxes, Code2, Database, Gauge, Layers, Network, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  languages: Code2,
  frameworks: Layers,
  architecture: Boxes,
  performance: Gauge,
  integration: Network,
  tools: Wrench,
  backend: Database
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
          01 / Technical Arsenal
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
          Engineering Stack &amp; Core Capabilities
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Production-tested across enterprise OMS platforms, high-traffic e-commerce storefronts, and AI-enabled web applications.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {skillCategories.map((cat) => {
          const Icon = iconMap[cat.id] || Code2;
          return (
            <motion.div
              key={cat.id}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b101c]/80 p-6 backdrop-blur-xl transition-colors hover:border-cyan-400/35 ${
                cat.fullWidth ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              {/* Top hover glow bar */}
              <div
                className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${cat.accent} opacity-50 transition-opacity group-hover:opacity-100`}
              />

              <div className="mb-5 flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.accent} p-[1px]`}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#0b101c]">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
