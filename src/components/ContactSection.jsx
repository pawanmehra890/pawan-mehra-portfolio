import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send
} from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Full Stack Engineer Opportunity',
    message: ''
  });
  const [copied, setCopied] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const copyValue = (key, value) => {
    navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(''), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${form.subject || 'Portfolio Inquiry'} — from ${form.name || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `Hi Pawan,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4500);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-4 pt-24 pb-28 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
          05 / Let&apos;s Collaborate
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
          Ready to Join Your Engineering Team
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Open to Full Stack Engineer (React.js, Next.js, Node.js, Express.js, MongoDB) opportunities (Remote or NCR / Hybrid). Reach out directly via email, phone, or the quick message composer below.
        </p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Cards */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 lg:col-span-5"
        >
          <div className="rounded-3xl border border-white/10 bg-[#0b101c]/85 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-semibold text-white hover:text-cyan-300"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('email', profile.email)}
                aria-label="Copy email address"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:text-white"
              >
                {copied === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0b101c]/85 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-400/10 text-indigo-300">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Phone / WhatsApp
                  </p>
                  <a
                    href="tel:+917303262582"
                    className="text-sm font-semibold text-white hover:text-indigo-300"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('phone', profile.phone)}
                aria-label="Copy phone number"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:text-white"
              >
                {copied === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0b101c]/85 p-5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Location &amp; Mode
                </p>
                <p className="text-sm font-semibold text-white">
                  {profile.location} • <span className="text-cyan-300">Remote &amp; Hybrid</span>
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
            <motion.a
              whileHover={{ y: -3 }}
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b101c]/85 p-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-cyan-400" />
                LinkedIn
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3 }}
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b101c]/85 p-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4 text-indigo-400" />
                GitHub
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3 }}
              href={profile.hackerrank}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b101c]/85 p-4 text-sm font-semibold text-slate-200 transition hover:border-emerald-400/40 hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-400" />
                HackerRank
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </motion.a>
          </div>
        </motion.div>

        {/* Right: Interactive Mail Composer */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-white/10 bg-[#0b101c]/85 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="font-mono text-xs text-slate-400">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Jane Doe"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="font-mono text-xs text-slate-400">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="jane@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-subject" className="font-mono text-xs text-slate-400">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="font-mono text-xs text-slate-400">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Tell me about the role, team, or project..."
              className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              Send via Email Client
            </motion.button>

            <AnimatePresence>
              {sentNotice && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-xs text-emerald-300"
                >
                  ✓ Opening your mail composer to {profile.email}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
