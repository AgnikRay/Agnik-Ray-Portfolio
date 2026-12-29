import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Factory, Layers, Maximize2, ShieldCheck, X } from 'lucide-react';
import { HAL_EXPERIENCE, type HalResearchItem } from '../../data/experience';

export function HalSpotlight() {
  const [zoomed, setZoomed] = useState<HalResearchItem | null>(null);
  const { researchStudy } = HAL_EXPERIENCE;

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  return (
    <section
      id="experience"
      className="relative border-t border-[#f3efe6]/10 bg-carbon-900/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <span className="font-mono text-xs tracking-[0.22em] text-[#d4b886]">
          SEC-02 // INDUSTRIAL INTERNSHIP SPOTLIGHT
        </span>
        <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-4xl font-bold uppercase tracking-[0.02em] text-[#f3efe6] sm:text-5xl">
              {HAL_EXPERIENCE.organization}
            </h2>
            <p className="mt-1.5 font-mono text-sm text-[#ff8b66]">
              {HAL_EXPERIENCE.role} · {HAL_EXPERIENCE.division}
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded border border-[#d4b886]/40 bg-[#d4b886]/10 px-3.5 py-1.5 font-mono text-xs text-[#e8d5b3]">
            <Factory className="h-3.5 w-3.5" />
            {HAL_EXPERIENCE.period}
          </div>
        </div>

        {/* Main Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="hud-panel hud-corners mt-8 rounded-lg p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Overview & Highlights */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded border border-[#ff5c28]/40 bg-[#ff5c28]/10 px-2.5 py-1 font-mono text-[11px] text-[#ffad92]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {HAL_EXPERIENCE.platform}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded border border-[#d4b886]/35 bg-[#d4b886]/10 px-2.5 py-1 font-mono text-[11px] text-[#e8d5b3]">
                  <Layers className="h-3.5 w-3.5" />
                  {HAL_EXPERIENCE.materialSystem}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#e2ddd3] sm:text-base">
                {HAL_EXPERIENCE.summary}
              </p>

              <ul className="mt-5 space-y-3">
                {HAL_EXPERIENCE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#c2c0b8]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4b886]" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ALH Composite Components Grid */}
            <div className="lg:col-span-6">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-hud-cyan">
                ALH ROTORCRAFT COMPOSITE STRUCTURES
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {HAL_EXPERIENCE.components.map((comp) => (
                  <div
                    key={comp.code}
                    className="rounded border border-[#f3efe6]/10 bg-carbon-950/75 p-4 transition-colors hover:border-[#d4b886]/40"
                  >
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#d4b886]">
                      {comp.code}
                    </span>
                    <h4 className="mt-1 text-base font-semibold text-[#f3efe6]">{comp.name}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8f959e]">{comp.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Step Research & NDT Pipeline */}
          <div className="mt-8 border-t border-[#f3efe6]/10 pt-7">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-hud-cyan">
              COMPOSITES &amp; RESEARCH WORKFLOW
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HAL_EXPERIENCE.workflow.map((stage) => (
                <div
                  key={stage.step}
                  className="relative rounded border border-[#f3efe6]/12 bg-carbon-950/70 p-4"
                >
                  <span className="font-mono text-2xl font-bold text-[#ff5c28]/55">
                    {stage.step}
                  </span>
                  <h4 className="mt-1 text-sm font-semibold text-[#f3efe6]">{stage.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8f959e]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experimental Ply-Drop Research Gallery */}
          <div className="mt-8 border-t border-[#f3efe6]/10 pt-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#d4b886]">
                  RESEARCH EVIDENCE // {researchStudy.title.toUpperCase()}
                </span>
                <p className="mt-1 font-mono text-[11px] text-[#8f959e]">
                  {researchStudy.meta}
                </p>
              </div>
              <span className="font-mono text-[10px] tracking-wider text-[#6e7580]">
                Click any photo or chart to enlarge
              </span>
            </div>

            {/* 4-Column Specimen & Autoclave Setup Photos */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {researchStudy.specimens.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setZoomed(item)}
                  className="group flex flex-col overflow-hidden rounded border border-[#f3efe6]/12 bg-carbon-950/80 text-left transition hover:border-[#ff5c28]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
                >
                  <div className="relative overflow-hidden bg-[#1a2029]">
                    <img
                      src={item.src}
                      alt={`${item.tag} — ${item.title}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded border border-black/20 bg-black/65 text-[#f3efe6] opacity-85 backdrop-blur transition group-hover:bg-[#ff5c28] group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#d4b886]">
                      {item.tag}
                    </span>
                    <h4 className="mt-1 font-display text-lg font-bold leading-snug text-[#f3efe6]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#989fa8]">{item.caption}</p>
                    <span className="mt-auto pt-2.5 font-mono text-[10px] font-medium text-[#e2ddd3]">
                      {item.metric}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* 2-Column Quantitative Test Result Charts */}
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {researchStudy.charts.map((chart) => (
                <button
                  key={chart.src}
                  type="button"
                  onClick={() => setZoomed(chart)}
                  className="group flex flex-col overflow-hidden rounded border border-[#f3efe6]/12 bg-carbon-950/80 text-left transition hover:border-[#d4b886]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan sm:flex-row"
                >
                  <div className="relative flex shrink-0 items-center justify-center overflow-hidden bg-white p-2 sm:w-[54%]">
                    <img
                      src={chart.src}
                      alt={chart.title}
                      loading="lazy"
                      className="h-44 w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded border border-black/15 bg-black/65 text-[#f3efe6] opacity-80 backdrop-blur transition group-hover:bg-[#ff5c28] group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-4">
                    <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#8ad0b2]">
                      {chart.tag}
                    </span>
                    <h4 className="mt-1 font-display text-xl font-bold leading-tight text-[#f3efe6]">
                      {chart.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#989fa8]">{chart.caption}</p>
                    <span className="mt-3 font-mono text-[10px] font-medium text-[#ffad92]">
                      {chart.metric}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            key="hal-lightbox"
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
              className="hud-panel hud-corners relative w-full max-w-4xl overflow-hidden rounded-lg border border-[#ff5c28]/45 p-4 sm:p-6"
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
                  aria-label="Close zoomed research figure"
                  onClick={() => setZoomed(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#f3efe6]/20 bg-carbon-950 text-[#e2ddd3] transition hover:border-[#ff5c28] hover:text-[#ff5c28]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div
                className={`overflow-hidden rounded border border-[#f3efe6]/12 ${
                  zoomed.isChart ? 'bg-white p-3' : 'bg-[#0a0c0e]'
                }`}
              >
                <img
                  src={zoomed.src}
                  alt={zoomed.title}
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#c2c0b8]">
                <span>{zoomed.caption}</span>
                <span className="font-mono font-medium text-[#ffad92]">{zoomed.metric}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
