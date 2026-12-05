import { motion } from 'framer-motion';
import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/portfolioData';

export default function EducationCertsSection() {
  return (
    <section id="education" className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
          04 / Academic &amp; Verified Credentials
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
          Education &amp; Certifications
        </h2>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Education Cards */}
        <div className="space-y-5 lg:col-span-7">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              className="rounded-3xl border border-white/10 bg-[#0b101c]/80 p-6 backdrop-blur-xl transition-colors hover:border-cyan-400/35"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-400/10 text-indigo-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{edu.degree}</h3>
                    <p className="mt-1 text-sm text-slate-300">{edu.institution}</p>
                    <p className="mt-1 font-mono text-xs text-slate-400">{edu.timeline}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                    edu.status === 'Pursuing'
                      ? 'border border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                      : 'border border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                  }`}
                >
                  {edu.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certification Card */}
        <div className="lg:col-span-5">
          {certifications.map((cert) => (
            <motion.a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              whileHover={{ y: -4 }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/10 via-[#0b101c] to-[#0b101c] p-6 backdrop-blur-xl transition-colors hover:border-emerald-400/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/15 text-emerald-300">
                    <Award className="h-6 w-6" />
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
                </div>
                <span className="mt-5 inline-block font-mono text-[11px] uppercase tracking-widest text-emerald-300">
                  {cert.issuer}
                </span>
                <h3 className="font-display mt-1 text-xl font-bold text-white">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {cert.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 font-mono text-xs text-emerald-300">
                <span>hackerrank.com/profile/mehrapawan070</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
