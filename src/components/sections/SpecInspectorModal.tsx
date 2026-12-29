import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Wrench, X } from 'lucide-react';
import { availableModels } from 'virtual:available-models';
import type { ProjectRecord } from '../../data/projects';
import { ProjectCanvas } from '../three/ProjectCanvas';

interface SpecInspectorModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function SpecInspectorModal({
  project,
  onClose,
  onNavigate,
}: SpecInspectorModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="spec-inspector-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 backdrop-blur-sm sm:p-5"
          onClick={onClose}
        >
          <motion.div
            key="spec-inspector-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="spec-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="hud-panel hud-corners relative flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-lg border border-[#ff5c28]/40 shadow-2xl lg:grid lg:h-[82vh] lg:grid-cols-12"
          >
            {/* Left Pane: Interactive 3D Viewport */}
            <div className="relative h-[300px] w-full shrink-0 border-b border-[#f3efe6]/12 bg-[#0a0c0e] sm:h-[360px] lg:col-span-7 lg:h-full lg:border-b-0 lg:border-r">
              <ProjectCanvas key={project.id} project={project} />

              {/* Top Viewport HUD Header */}
              <div className="pointer-events-none absolute left-3 right-14 top-3 flex flex-wrap items-center gap-2 lg:right-3">
                <span className="rounded border border-[#ff5c28]/40 bg-carbon-950/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#ff8b66] backdrop-blur">
                  {project.code} // {project.category.toUpperCase()}
                </span>
                <span className="hidden rounded border border-[#f3efe6]/14 bg-carbon-950/80 px-2.5 py-1 font-mono text-[11px] text-[#c2c0b8] backdrop-blur sm:inline-block">
                  {project.viewportHint}
                </span>
              </div>

              {/* Mobile Close Button positioned over viewport corner */}
              <button
                type="button"
                aria-label="Close specification inspector"
                onClick={onClose}
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded border border-[#f3efe6]/20 bg-carbon-950/85 text-[#e2ddd3] backdrop-blur transition hover:border-hud-cyan hover:text-hud-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan lg:hidden"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Right Pane: Exact Engineering Specs & Takeaways */}
            <div className="flex min-h-0 flex-1 flex-col bg-carbon-900/95 lg:col-span-5">
              {/* Pane Header */}
              <div className="flex items-start justify-between gap-3 border-b border-[#f3efe6]/10 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                        project.accent === 'amber'
                          ? 'border-[#d4b886]/40 bg-[#d4b886]/10 text-[#e0c799]'
                          : 'border-[#ff5c28]/45 bg-[#ff5c28]/10 text-[#ff8b66]'
                      }`}
                    >
                      {project.statusTag}
                    </span>
                    <span className="font-mono text-[11px] text-[#8f959e]">{project.date}</span>
                    {project.modelPath && availableModels.includes(project.modelPath) && (
                      <span className="rounded border border-[#d4b886]/45 bg-[#d4b886]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-[#e8d5b3]">
                        CAD designed by Agnik Ray
                      </span>
                    )}
                    {project.role && (
                      <span className="font-mono text-[11px] text-[#6e7580]">· {project.role}</span>
                    )}
                  </div>
                  <h2
                    id="spec-modal-title"
                    className="mt-2 text-xl font-bold leading-tight text-[#f3efe6] sm:text-2xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#d4b886] sm:text-sm">
                    {project.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close specification inspector"
                  onClick={onClose}
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded border border-[#f3efe6]/14 bg-carbon-950 text-[#c2c0b8] transition hover:border-hud-cyan hover:text-hud-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan lg:inline-flex"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Specification Body */}
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
                <p className="text-sm leading-relaxed text-[#e2ddd3]">{project.summary}</p>

                {/* Exact Specs Table */}
                <div>
                  <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-hud-cyan">
                    TECHNICAL SPECIFICATIONS
                  </h3>
                  <div className="mt-2.5 divide-y divide-[#f3efe6]/10 rounded border border-[#f3efe6]/10 bg-carbon-950/75">
                    {project.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex flex-col gap-0.5 px-3.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <span className="font-mono text-[11px] text-[#8f959e]">{spec.label}</span>
                        <span className="font-mono text-xs font-medium text-[#f3efe6] sm:text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Optional CFD / Build Evidence Gallery */}
                {project.gallery && project.gallery.length > 0 && (
                  <div>
                    <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-hud-cyan">
                      {project.id === 'airfoil-bluntness-cfd'
                        ? 'SIMULATION & BLUNTNESS PLATES'
                        : 'FLIGHT-TEST BUILD PHOTOS'}
                    </h3>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5">
                      {project.gallery.map((item) => (
                        <a
                          key={item.src}
                          href={item.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3 overflow-hidden rounded border border-[#f3efe6]/10 bg-carbon-950/75 p-2 transition hover:border-[#ff5c28]/50"
                        >
                          <img
                            src={item.src}
                            alt={item.title}
                            className="h-14 w-28 shrink-0 rounded-sm bg-white object-cover"
                          />
                          <div className="min-w-0">
                            <span className="block font-mono text-[10px] tracking-wider text-[#d4b886]">
                              {item.tag}
                            </span>
                            <span className="block truncate text-xs font-semibold text-[#f3efe6] group-hover:text-[#ff8b66]">
                              {item.title}
                            </span>
                            <span className="block truncate font-mono text-[10px] text-[#8f959e]">
                              {item.metric}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Engineering Takeaways */}
                <div>
                  <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-hud-cyan">
                    KEY ENGINEERING TAKEAWAYS
                  </h3>
                  <ul className="mt-2.5 space-y-2.5">
                    {project.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#c2c0b8]">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            project.accent === 'amber' ? 'bg-[#d4b886]' : 'bg-[#ff5c28]'
                          }`}
                        />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools & Stack */}
                <div>
                  <h3 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-hud-cyan">
                    <Wrench className="h-3.5 w-3.5" />
                    TOOLCHAIN &amp; HARDWARE
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-[#f3efe6]/14 bg-carbon-800 px-2.5 py-1 font-mono text-xs text-[#e2ddd3]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Bay Switcher */}
              <div className="flex items-center justify-between gap-2 border-t border-[#f3efe6]/10 bg-carbon-950/70 px-5 py-3 sm:px-6">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('prev')}
                    className="inline-flex items-center gap-1 rounded border border-[#f3efe6]/14 bg-carbon-900 px-3 py-1.5 font-mono text-xs text-[#e2ddd3] transition hover:border-hud-cyan hover:text-hud-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev Bay
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('next')}
                    className="inline-flex items-center gap-1 rounded border border-[#f3efe6]/14 bg-carbon-900 px-3 py-1.5 font-mono text-xs text-[#e2ddd3] transition hover:border-hud-cyan hover:text-hud-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
                  >
                    Next Bay
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded border border-[#ff5c28]/45 bg-[#ff5c28]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#ffad92] transition hover:bg-[#ff5c28]/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
