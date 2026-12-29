import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Orbit, Printer, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { HeroViewport } from '../three/HeroViewport';

export function HeroSection() {
  const [autoOrbit, setAutoOrbit] = useState(true);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-carbon-950 pt-16"
    >
      {/* Full-bleed Interactive 3D UAV Viewport */}
      <HeroViewport autoOrbit={autoOrbit} />

      {/* Subtle vignette so typography stays crisp over bright white CAD wing surfaces */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-carbon-950 via-carbon-950/75 to-transparent lg:w-[66%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-950 via-transparent to-carbon-950/45"
      />

      {/* Foreground Hero Content */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <h1 className="font-display text-6xl font-bold uppercase leading-[0.94] tracking-[0.02em] text-[#f3efe6] sm:text-7xl lg:text-[6.2rem]">
            {PROFILE.name}
          </h1>

          <p className="mt-4 max-w-xl font-sans text-base font-medium text-[#d4b886] sm:text-lg lg:text-xl">
            {PROFILE.roleHeadline}
          </p>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#c2c0b8] sm:text-base">
            Final-year aerospace engineer building flight hardware, composite rotorcraft structures,
            high-lift UAVs, CFD simulations, and predictive maintenance models.
          </p>

          {/* Focus Area Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {PROFILE.focusAreas.map((area) => (
              <span
                key={area}
                className="rounded border border-[#ff5c28]/25 bg-carbon-900/75 px-2.5 py-1 font-mono text-[11px] text-[#e2ddd3] backdrop-blur"
              >
                {area}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#hangar"
              className="inline-flex items-center gap-2 rounded border border-hud-cyan bg-[#ff5c28]/18 px-5 py-3 text-sm font-semibold text-[#fff4ef] shadow-hud-cyan transition hover:bg-[#ff5c28]/28 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
            >
              Explore 3D Hangar
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded border border-[#f3efe6]/20 bg-carbon-900/80 px-5 py-3 text-sm font-medium text-[#f3efe6] backdrop-blur transition hover:border-[#d4b886]/65 hover:text-[#e8d5b3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b886]"
            >
              <ShieldCheck className="h-4 w-4 text-[#d4b886]" />
              HAL Composites
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded border border-[#f3efe6]/14 bg-carbon-950/75 px-4 py-3 font-mono text-xs text-[#c2c0b8] backdrop-blur transition hover:border-[#ff5c28]/55 hover:text-[#f3efe6] focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
            >
              <Printer className="h-3.5 w-3.5" />
              Print CV
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Telemetry Strip + Viewport Controls */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8 lg:pb-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          {/* Telemetry Stats */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {PROFILE.telemetryStats.map((stat) => (
              <div
                key={stat.code}
                className="hud-panel hud-corners rounded px-3.5 py-2.5"
              >
                <span className="block font-sans text-[11px] font-medium uppercase tracking-wider text-[#d4b886]">
                  {stat.code}
                </span>
                <span className="mt-0.5 block font-display text-2xl font-bold tracking-wide text-[#f3efe6] sm:text-3xl">
                  {stat.value}
                </span>
                <span className="block text-[11px] leading-snug text-[#8f959e]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* 3D Viewport Orbit Control */}
          <div className="hud-panel flex flex-wrap items-center gap-2 rounded p-2">
            <span className="px-2 font-sans text-[11px] font-medium text-[#d4b886]">
              Nightfury UAV · Designed by Agnik Ray
            </span>
            <button
              type="button"
              aria-pressed={autoOrbit}
              onClick={() => setAutoOrbit((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b886] ${
                autoOrbit
                  ? 'bg-[#d4b886]/18 text-[#e0c799] ring-1 ring-inset ring-[#d4b886]/50'
                  : 'text-[#c2c0b8] hover:bg-white/5 hover:text-[#f3efe6]'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" />
              Auto-Orbit: {autoOrbit ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
