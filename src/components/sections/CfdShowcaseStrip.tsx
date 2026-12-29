import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import type { ProjectGalleryItem, ProjectRecord } from '../../data/projects';

interface CfdShowcaseStripProps {
  project: ProjectRecord;
  onInspectProject: (project: ProjectRecord) => void;
}

export function CfdShowcaseStrip({ project, onInspectProject }: CfdShowcaseStripProps) {
  const [zoomed, setZoomed] = useState<ProjectGalleryItem | null>(null);
  const items = project.gallery ?? [];

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  if (!items.length) return null;

  return (
    <div className="hud-panel hud-corners mt-10 rounded-lg p-5 sm:p-7">
      {/* Header Row */}
      <div className="flex flex-col gap-4 border-b border-[#f3efe6]/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#d4b886]">
            CFD EVIDENCE // PRJ-08 · NACA 4412 VELOCITY CONTOURS
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-[0.02em] text-[#f3efe6] sm:text-3xl">
            Leading-Edge Bluntness Comparison (r/c = 0.02 → 0.06)
          </h3>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#c2c0b8] sm:text-sm">
            2D RANS ANSYS Fluent contours (<code className="font-mono text-[#ff8b66]">k-omega SST + Gamma Re Theta</code>)
            contrasting sharp vs. rounded leading-edge curvature, suction-peak intensity, and stall delay.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onInspectProject(project)}
          className="inline-flex w-fit items-center gap-1.5 rounded border border-[#ff5c28]/45 bg-[#ff5c28]/14 px-3.5 py-2 font-mono text-xs text-[#ffad92] transition hover:border-[#ff5c28] hover:bg-[#ff5c28]/24 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
        >
          Open PRJ-08 3D Inspector
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 3-Plate Side-by-Side Comparison Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {items.map((item, idx) => (
          <motion.button
            key={item.src}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
            onClick={() => setZoomed(item)}
            className="group flex flex-col overflow-hidden rounded border border-[#f3efe6]/12 bg-carbon-950/85 text-left transition hover:border-[#ff5c28]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
          >
            <div className="relative overflow-hidden bg-white">
              <img
                src={item.src}
                alt={`${item.tag} — ${item.title}`}
                loading="lazy"
                className="aspect-[16/7.2] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded border border-black/20 bg-black/65 text-[#f3efe6] opacity-85 backdrop-blur transition group-hover:bg-[#ff5c28] group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <span
                className={`font-mono text-[10px] font-semibold tracking-[0.16em] ${
                  idx === 2 ? 'text-[#8ad0b2]' : idx === 1 ? 'text-[#d4b886]' : 'text-[#ff8b66]'
                }`}
              >
                {item.tag}
              </span>
              <h4 className="mt-1 font-display text-xl font-bold text-[#f3efe6]">{item.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#989fa8]">{item.caption}</p>
              <div className="mt-auto pt-3 font-mono text-[11px] font-medium text-[#e2ddd3]">
                {item.metric}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            key="cfd-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(null)}
            className="no-print fixed inset-0 z-[60] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={zoomed.title}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="hud-panel hud-corners relative w-full max-w-5xl overflow-hidden rounded-lg border border-[#ff5c28]/45 p-4 sm:p-6"
            >
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#d4b886]">
                    {zoomed.tag}
                  </span>
                  <h4 className="font-display text-2xl font-bold text-[#f3efe6]">{zoomed.title}</h4>
                </div>
                <button
                  type="button"
                  aria-label="Close zoomed CFD figure"
                  onClick={() => setZoomed(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#f3efe6]/20 bg-carbon-950 text-[#e2ddd3] transition hover:border-[#ff5c28] hover:text-[#ff5c28]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="overflow-hidden rounded border border-[#f3efe6]/12 bg-white">
                <img src={zoomed.src} alt={zoomed.title} className="w-full object-contain" />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#c2c0b8]">
                <span>{zoomed.caption}</span>
                <span className="font-mono font-medium text-[#ffad92]">{zoomed.metric}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
