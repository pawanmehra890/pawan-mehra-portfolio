import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  Lock,
  Monitor,
  Sparkles,
  X
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectBlueprint from './ProjectBlueprint';

const filterTabs = [
  { id: 'all', label: 'All Projects' },
  { id: 'enterprise', label: 'Enterprise Platforms' },
  { id: 'live', label: 'Web & UI Builds' },
  { id: 'ai', label: 'AI & Full-Stack' }
];

const LIKES_STORAGE_KEY = 'pawan_portfolio_likes_v1';

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalShotIndex, setModalShotIndex] = useState(0);
  const [cardShotIndices, setCardShotIndices] = useState({});
  const [likedSlugs, setLikedSlugs] = useState(() => {
    try {
      const saved = localStorage.getItem(LIKES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likedSlugs));
    } catch {
      // Ignore storage quota errors
    }
  }, [likedSlugs]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeTab === 'all') return projects;
    return projects.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const toggleLike = (e, projectId) => {
    e.stopPropagation();
    setLikedSlugs((prev) => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  const stepCardSlide = (e, project, delta) => {
    e.stopPropagation();
    if (!project.gallery?.length) return;
    setCardShotIndices((prev) => {
      const current = prev[project.id] ?? 0;
      const next = (current + delta + project.gallery.length) % project.gallery.length;
      return { ...prev, [project.id]: next };
    });
  };

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            03 / Featured Work
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
            Production Platforms &amp; Live Builds
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            End-to-end production platforms, interactive web applications, enterprise OMS/HRMS systems, and AI engineering builds.
          </p>
        </motion.div>

        {/* Animated Filter Tabs */}
        <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#0b101c]/90 p-1.5 backdrop-blur-xl">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Grid */}
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const isLiked = Boolean(likedSlugs[project.id]);
            const hasGallery = Boolean(project.gallery?.length);
            const activeSlideIdx = cardShotIndices[project.id] ?? 0;
            const currentShotSrc = hasGallery
              ? project.gallery[activeSlideIdx]?.src
              : project.screenshot;
            const currentShotLabel = hasGallery
              ? project.gallery[activeSlideIdx]?.label
              : null;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                onClick={() => {
                  setModalShotIndex(activeSlideIdx);
                  setSelectedProject(project);
                }}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b101c]/85 backdrop-blur-xl transition-colors hover:border-cyan-400/40"
              >
                {/* Browser Frame Preview Area */}
                <div className="relative border-b border-white/10 bg-[#060911]">
                  {/* Window Chrome Header */}
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#0d1322] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="max-w-[210px] truncate rounded-md border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                      {project.liveUrl
                        ? project.liveUrl.replace(/^https?:\/\//, '')
                        : project.isInternal
                          ? 'internal.dmrc.enterprise'
                          : 'personal.ai.project'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300">
                      {project.screenshot ? (
                        <>
                          <Monitor className="h-3 w-3" />
                          Live Preview
                        </>
                      ) : project.isInternal ? (
                        <>
                          <Lock className="h-3 w-3" />
                          Internal
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3 w-3" />
                          Blueprint
                        </>
                      )}
                    </span>
                  </div>

                  {/* Screenshot or Bespoke Blueprint */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {currentShotSrc ? (
                      <img
                        src={currentShotSrc}
                        alt={`${project.title}${currentShotLabel ? ` — ${currentShotLabel}` : ''} live website screenshot`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <ProjectBlueprint type={project.blueprintType} />
                    )}

                    {/* Multi-screenshot carousel controls right on the card */}
                    {hasGallery && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous screenshot"
                          onClick={(e) => stepCardSlide(e, project, -1)}
                          className="absolute top-1/2 left-2.5 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-black/90"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next screenshot"
                          onClick={(e) => stepCardSlide(e, project, 1)}
                          className="absolute top-1/2 right-2.5 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-black/90"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                        <div className="absolute top-2.5 right-2.5 z-20 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
                          {activeSlideIdx + 1}/{project.gallery.length} • {currentShotLabel}
                        </div>
                      </>
                    )}

                    {/* Hover Overlay Action */}
                    <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#060911]/90 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                        <Eye className="h-3.5 w-3.5 text-cyan-300" />
                        Inspect Project
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-xl bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                        >
                          Open URL
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-300">
                          {project.badge}
                        </span>
                        <h3 className="font-display mt-2.5 text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                          {project.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-400">{project.subtitle}</p>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        onClick={(e) => toggleLike(e, project.id)}
                        aria-label={`Appreciate ${project.title}`}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${
                          isLiked
                            ? 'border-rose-400/40 bg-rose-400/15 text-rose-400'
                            : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${isLiked ? 'fill-rose-400' : ''}`} />
                      </motion.button>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {(project.liveUrl || project.secondaryUrl || project.isInternal) && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
                          >
                            {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        {project.secondaryUrl && (
                          <a
                            href={project.secondaryUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/25 bg-indigo-400/10 px-2.5 py-1 font-mono text-[11px] text-indigo-200 transition hover:border-indigo-400/60 hover:bg-indigo-400/20"
                          >
                            {project.secondaryUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        {project.isInternal && (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/20 bg-amber-400/10 px-2.5 py-1 font-mono text-[11px] text-amber-200">
                            <Lock className="h-3 w-3" />
                            Internal System (Not Public)
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Modal for Full Screenshot + Highlights */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b101d] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/60 text-slate-200 backdrop-blur-md transition hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>

              {selectedProject.screenshot ? (
                <div className="relative border-b border-white/10 bg-[#060911]">
                  <img
                    src={
                      selectedProject.gallery?.length
                        ? selectedProject.gallery[modalShotIndex]?.src || selectedProject.screenshot
                        : selectedProject.screenshot
                    }
                    alt={`${selectedProject.title} full screenshot`}
                    className="max-h-[420px] w-full object-cover object-top"
                  />
                  {selectedProject.gallery?.length > 1 && (
                    <div className="flex items-center gap-2 overflow-x-auto border-t border-white/10 bg-[#070b14] px-4 py-3">
                      {selectedProject.gallery.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setModalShotIndex(idx)}
                          className={`group/thumb relative flex shrink-0 items-center gap-2 rounded-xl border p-1.5 pr-3 text-left transition ${
                            modalShotIndex === idx
                              ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={item.label}
                            className="h-10 w-16 rounded-lg object-cover object-top"
                          />
                          <span className="font-mono text-[10px] whitespace-nowrap">
                            {idx + 1}. {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-56 border-b border-white/10">
                  <ProjectBlueprint type={selectedProject.blueprintType} />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                      {selectedProject.badge}
                    </span>
                    <h3 className="font-display mt-1 text-2xl font-bold text-white">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-slate-400">{selectedProject.subtitle}</p>
                  </div>

                  {selectedProject.liveUrl && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                      >
                        Visit Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      {selectedProject.secondaryUrl && (
                        <a
                          href={selectedProject.secondaryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                        >
                          Legacy Build
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {selectedProject.summary}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Key Engineering Contributions
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
