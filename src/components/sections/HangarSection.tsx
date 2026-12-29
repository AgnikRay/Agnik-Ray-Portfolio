import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Box, Maximize2 } from 'lucide-react';
import { availableModels } from 'virtual:available-models';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectRecord,
} from '../../data/projects';
import { CfdShowcaseStrip } from './CfdShowcaseStrip';

interface HangarSectionProps {
  onSelectProject: (project: ProjectRecord) => void;
}

export function HangarSection({ onSelectProject }: HangarSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const cfdProject = useMemo(
    () => PROJECTS.find((p) => p.id === 'airfoil-bluntness-cfd'),
    [],
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="hangar"
      className="blueprint-grid relative border-t border-[#f3efe6]/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs tracking-[0.22em] text-hud-cyan">
              SEC-01 // INTERACTIVE 3D HANGAR
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.02em] text-[#f3efe6] sm:text-5xl">
              Engineered Systems &amp; Prototypes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#c2c0b8] sm:text-base">
              <span className="font-medium text-[#e8d5b3]">CAD models designed by me</span> appear
              first, followed by interactive 3D project concepts. Click any project to orbit the
              model and inspect technical specs.
            </p>
          </div>

          <div className="font-mono text-xs text-[#8f959e]">
            Showing <span className="text-hud-cyan">{filteredProjects.length}</span> of{' '}
            {PROJECTS.length} bays
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering domain"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded border px-3.5 py-2 font-mono text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan ${
                  isActive
                    ? 'border-hud-cyan bg-[#ff5c28]/18 text-[#fff4ef] shadow-hud-cyan'
                    : 'border-[#f3efe6]/14 bg-carbon-900/75 text-[#c2c0b8] hover:border-[#ff5c28]/45 hover:text-[#f3efe6]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] ${
                    isActive ? 'bg-[#ff5c28]/25 text-[#ffad92]' : 'bg-carbon-800 text-[#8f959e]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div
          key={activeCategory}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {filteredProjects.map((project, index) => {
            const isAmber = project.accent === 'amber';
            const hasGlb = Boolean(
              project.modelPath && availableModels.includes(project.modelPath),
            );

            return (
              <motion.button
                key={project.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(index * 0.03, 0.2) }}
                onClick={() => onSelectProject(project)}
                className="hud-panel hud-corners group flex h-full flex-col overflow-hidden rounded text-left transition duration-200 hover:-translate-y-1 hover:border-[#ff5c28]/55 hover:shadow-hud-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
              >
                {/* Live Model Peek Thumbnail */}
                {project.previewImage && (
                  <div className="relative aspect-[16/9.5] w-full overflow-hidden border-b border-[#f3efe6]/10 bg-[#0a0c0e]">
                    <img
                      src={project.previewImage}
                      alt={`${project.title} 3D model preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#101318] to-transparent" />
                    <span
                      className="absolute left-2.5 top-2.5 rounded border border-[#f3efe6]/15 bg-carbon-950/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#c2c0b8] backdrop-blur"
                    >
                      {project.code}
                    </span>
                    <span
                      title={
                        hasGlb
                          ? 'Original CAD model designed by Agnik Ray'
                          : 'Interactive 3D concept preview'
                      }
                      className={`absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur ${
                        hasGlb
                          ? 'border-[#d4b886]/50 bg-carbon-950/85 text-[#e8d5b3]'
                          : 'border-[#f3efe6]/15 bg-carbon-950/85 text-[#989fa8]'
                      }`}
                    >
                      <Box className="h-3 w-3 text-hud-cyan" />
                      {hasGlb ? 'CAD BY ME' : 'CONCEPT 3D'}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  {/* Status Tag & Date */}
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider ${
                        isAmber
                          ? 'border-[#d4b886]/40 bg-[#d4b886]/10 text-[#e0c799]'
                          : 'border-[#ff5c28]/45 bg-[#ff5c28]/10 text-[#ff8b66]'
                      }`}
                    >
                      {project.statusTag}
                    </span>
                    <span className="truncate font-mono text-[10px] text-[#8f959e]">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Date */}
                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#f3efe6] transition-colors group-hover:text-[#ffad92]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[#8f959e]">{project.date}</p>

                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#c2c0b8]">
                    {project.summary}
                  </p>

                  {/* Key Spec Preview */}
                  <div className="mt-3.5 space-y-1.5 border-t border-[#f3efe6]/10 pt-3">
                    {project.specs.slice(0, 2).map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-3 text-[11px]"
                      >
                        <span className="truncate font-mono text-[#6e7580]">{spec.label}</span>
                        <span className="truncate text-right font-mono font-medium text-[#e2ddd3]">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tool Chips */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 2).map((tool) => (
                      <span
                        key={tool}
                        className="rounded bg-carbon-800/90 px-2 py-0.5 font-mono text-[10px] text-[#c2c0b8]"
                      >
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 2 && (
                      <span className="rounded bg-carbon-800/60 px-2 py-0.5 font-mono text-[10px] text-[#8f959e]">
                        +{project.tools.length - 2}
                      </span>
                    )}
                  </div>

                  {/* Bottom Action */}
                  <div className="mt-auto flex w-full items-center justify-between pt-4 font-mono text-xs text-hud-cyan">
                    <span className="tracking-wide group-hover:underline">Inspect 3D Model</span>
                    <Maximize2 className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Highlighted CFD Velocity Contour Evidence Strip */}
        {cfdProject && (
          <CfdShowcaseStrip project={cfdProject} onInspectProject={onSelectProject} />
        )}
      </div>
    </section>
  );
}
