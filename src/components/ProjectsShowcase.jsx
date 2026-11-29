import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import GlassCard from './GlassCard';
import ProjectVisualPreview from './ProjectVisualPreview';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Operations & Supply Chain', '3D & Web Design', 'AI & Automation', 'Data & BI'];

const CATEGORY_SHORT_LABELS = {
  'Operations & Supply Chain': 'Ops & Supply',
};

/**
 * Filterable bento grid of flagship design, AI automation, supply chain, and data projects.
 */
export default function ProjectsShowcase({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <span className="neu-chip text-accent inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em]">
            Selected Works · 2022 — 2026
          </span>
          <h2 className="text-ink mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Flagship <span className="text-prism">Builds &amp; Initiatives</span>
          </h2>
        </div>

        <div className="neu-inset-sm flex flex-wrap items-center gap-1 rounded-full p-1.5">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'btn-accent'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {CATEGORY_SHORT_LABELS[cat] || cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {filtered.map((project, idx) => {
          const isWide = idx === 0 || (filtered.length % 2 === 1 && idx === filtered.length - 1);
          return (
            <motion.div
              key={`${activeCategory}-${project.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={isWide ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <GlassCard
                prismBeam={idx === 0}
                className="group flex h-full cursor-pointer flex-col justify-between p-6"
                onClick={() => onSelectProject(project)}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="neu-chip text-accent rounded-full px-3 py-1 font-mono text-[11px] font-medium">
                      {project.category} · {project.year}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="neu-chip text-ink inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition"
                    >
                      <Maximize2 className="text-accent h-3 w-3" />
                      <span>Inspect</span>
                    </button>
                  </div>

                  {/* Subtle Recessed Blueprint Preview */}
                  <div className="neu-inset mt-4 h-36 overflow-hidden rounded-2xl p-3">
                    <ProjectVisualPreview visualType={project.visualType} />
                  </div>

                  <h3 className="text-ink group-hover:text-accent mt-5 font-display text-xl font-bold transition sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="text-ink-muted mt-1 font-mono text-xs">{project.subtitle}</p>
                  <p className="text-ink-secondary mt-3 text-sm leading-relaxed">{project.summary}</p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {project.metrics.map((m) => (
                      <div key={m.k} className="neu-inset-sm rounded-xl px-3 py-2">
                        <div className="text-ink font-display text-sm font-bold">{m.v}</div>
                        <div className="text-ink-muted font-mono text-[10px]">{m.k}</div>
                      </div>
                    ))}
                  </div>

                  <div className="border-neu-line flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="neu-chip text-ink-secondary rounded-full px-2.5 py-0.5 font-mono text-[10px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-accent inline-flex items-center gap-1 font-mono text-xs font-semibold hover:underline"
                      >
                        <span>Open Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
