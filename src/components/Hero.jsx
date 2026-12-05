import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Code2
} from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedField, setCopiedField] = useState('');

  // 3D tilt tracking for the telemetry card
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const smoothRotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20
  });
  const smoothRotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.heroRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cardX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  const handleCopy = (label, value) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(''), 1800);
  };

  return (
    <section
      id="hero"
      className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 pt-28 pb-16 sm:px-6"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Kinetic Headline & Summary */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-mono tracking-wider uppercase">{profile.roleTag}</span>
            <span className="text-cyan-400/60">•</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3 w-3 text-cyan-400" />
              {profile.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]"
          >
            Hi, I&apos;m{' '}
            <span className="animate-gradient-text bg-gradient-to-r from-cyan-300 via-indigo-400 to-emerald-300 bg-clip-text text-transparent">
              Pawan Mehra
            </span>
          </motion.h1>

          {/* Animated Role Ticker */}
          <div className="mt-4 flex h-11 items-center gap-2.5 overflow-hidden">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              &gt;_
            </span>
            <AnimatePresence mode="wait">
              <motion.p
                key={profile.heroRoles[roleIndex]}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-lg leading-none font-medium text-slate-200 sm:text-2xl"
              >
                {profile.heroRoles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-cyan-500/25 transition"
            >
              Explore Live Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-cyan-300" />
              Get in Touch
            </motion.a>

            <div className="flex items-center gap-2">
              <motion.a
                whileHover={{ y: -2 }}
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
              >
                <Github className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href={profile.hackerrank}
                target="_blank"
                rel="noreferrer"
                aria-label="HackerRank Profile"
                title="HackerRank Certified Profile"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-emerald-400/40 hover:text-emerald-300"
              >
                <Award className="h-5 w-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Contact Copy Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-7 flex flex-wrap items-center gap-3 text-xs text-slate-400"
          >
            <button
              type="button"
              onClick={() => handleCopy('email', profile.email)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono transition hover:border-cyan-400/35 hover:text-slate-200"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-400" />
              {profile.email}
              {copiedField === 'email' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3 opacity-60" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy('phone', profile.phone)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono transition hover:border-cyan-400/35 hover:text-slate-200"
            >
              <Phone className="h-3.5 w-3.5 text-indigo-400" />
              {profile.phone}
              {copiedField === 'phone' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3 opacity-60" />
              )}
            </button>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Tilt Engineering Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
          style={{ perspective: 1000 }}
        >
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: 'preserve-3d' }}
            className="relative rounded-3xl border border-white/12 bg-gradient-to-br from-[#0e1422]/95 to-[#080b12]/95 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl"
          >
            {/* Subtle neon edge glow */}
            <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-cyan-400/20 via-transparent to-indigo-500/20 opacity-70" />

            <div className="relative">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Code2 className="h-3.5 w-3.5 text-cyan-400" />
                  engineer.config.ts
                </span>
              </div>

              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-300">
                <code>
                  <span className="text-indigo-400">export const</span>{' '}
                  <span className="text-cyan-300">pawanMehra</span> = {'{\n'}
                  {'  '}role: <span className="text-emerald-300">&apos;Full Stack Engineer&apos;</span>,{'\n'}
                  {'  '}backendExp: <span className="text-emerald-300">&apos;1.5 Years&apos;</span>,{'\n'}
                  {'  '}currentCompany: <span className="text-emerald-300">&apos;Buildnetic (SG)&apos;</span>,{'\n'}
                  {'  '}domain: <span className="text-emerald-300">&apos;IBM Sterling OMS&apos;</span>,{'\n'}
                  {'  '}stack: [<span className="text-amber-300">&apos;React.js&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;Next.js&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;TypeScript&apos;</span>],{'\n'}
                  {'  '}state: [<span className="text-amber-300">&apos;Redux Toolkit&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;Zustand&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;React Query&apos;</span>],{'\n'}
                  {'  '}backend: [<span className="text-amber-300">&apos;Node.js&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;Express.js&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;MongoDB&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;FastAPI&apos;</span>],{'\n'}
                  {'  '}aiStack: [<span className="text-amber-300">&apos;Gen AI&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;RAG&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;LLMs&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;Vector DB&apos;</span>,{' '}
                  <span className="text-amber-300">&apos;LangChain&apos;</span>],{'\n'}
                  {'  '}degree: <span className="text-emerald-300">&apos;BCA (IGNOU, 2026)&apos;</span>,{'\n'}
                  {'  '}location: <span className="text-cyan-300">&apos;Noida, India&apos;</span>{'\n'}
                  {'}'};
                </code>
              </pre>

              {/* 4 Metric Tiles */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {profile.quickMetrics.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 + idx * 0.05 }}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 transition hover:border-cyan-400/30"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {metric.label}
                    </p>
                    <p className="font-display mt-1 text-base font-bold text-white">
                      {metric.value}
                    </p>
                    <p className="text-[11px] text-cyan-300/80">{metric.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
