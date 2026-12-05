import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function ExperienceSection() {
  const containerRef = useRef(null);
  const [expandedId, setExpandedId] = useState('buildnetic');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%']
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
          02 / Career Journey
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
          Professional Experience
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          4+ years shipping scalable Full Stack applications (including 1.5 years of Backend Engineering with Node.js, Express.js &amp; MongoDB) across enterprise OMS, civic platforms, and e-commerce.
        </p>
      </motion.div>

      <div ref={containerRef} className="relative pl-6 sm:pl-10">
        {/* Static Track */}
        <div className="absolute top-2 bottom-2 left-2 w-[2px] rounded-full bg-white/10 sm:left-3.5" />
        {/* Animated Scroll Progress Track */}
        <motion.div
          style={{ scaleY: lineScaleY }}
          className="absolute top-2 bottom-2 left-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-cyan-400 via-indigo-400 to-emerald-400 sm:left-3.5"
        />

        <div className="space-y-8">
          {experiences.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute top-6 -left-[23px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[33px] ${
                    exp.current
                      ? 'border-emerald-400 bg-emerald-400/20 shadow-[0_0_16px_rgba(52,211,153,0.7)]'
                      : 'border-cyan-400 bg-[#06070b]'
                  }`}
                >
                  {exp.current && (
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  )}
                </span>

                <div
                  className={`overflow-hidden rounded-3xl border transition-colors ${
                    isExpanded
                      ? 'border-cyan-400/35 bg-[#0c1220]/90'
                      : 'border-white/10 bg-[#0a0e18]/75 hover:border-white/20'
                  } backdrop-blur-xl`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                    className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 text-xs font-semibold text-cyan-300">
                          {exp.company}
                        </span>
                        {exp.current && (
                          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                            Current
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-center">
                      <span className="font-mono text-xs text-slate-400">
                        {exp.bullets.length} highlights
                      </span>
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-6 pt-5 pb-6">
                          <ul className="space-y-2.5">
                            {exp.bullets.map((bullet, i) => (
                              <motion.li
                                key={bullet}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.04 }}
                                className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                              >
                                <Briefcase className="mt-1 h-3.5 w-3.5 shrink-0 text-cyan-400/80" />
                                <span>{bullet}</span>
                              </motion.li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {exp.tech.map((item) => (
                              <span
                                key={item}
                                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-cyan-200/90"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
