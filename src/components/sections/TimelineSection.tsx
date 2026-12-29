import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  Compass,
  Cpu,
  ExternalLink,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import { TIMELINE_EVENTS, type TimelineKind } from '../../data/timeline';

const YEARS = ['All', '2023', '2024', '2025', '2026'] as const;

interface MicroParticle {
  /** Local offset relative to the teardrop head center */
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  bright: boolean;
}

function getKindIcon(kind: TimelineKind) {
  switch (kind) {
    case 'award':
      return Trophy;
    case 'internship':
      return Briefcase;
    case 'project':
      return Cpu;
    case 'publication':
      return BookOpen;
    case 'certification':
      return Award;
    case 'career':
      return Compass;
    case 'milestone':
    default:
      return GraduationCap;
  }
}

/**
 * Traces a smooth, geometrically true water-drop silhouette centered near (cx, headY).
 * `dir = +1` points the round belly downward (scrolling down) tapering upward;
 * `dir = -1` flips the round belly upward (scrolling up) tapering downward.
 */
function traceTeardrop(
  ctx: CanvasRenderingContext2D,
  cx: number,
  headY: number,
  dir: number,
  radius: number,
  tailLen: number,
) {
  const bellyY = headY;
  const tailY = headY - dir * tailLen;

  ctx.beginPath();
  if (dir >= 0) {
    // Round circular belly on the bottom (0 -> PI), curving smoothly up to top tip
    ctx.arc(cx, bellyY, radius, 0, Math.PI, false);
    ctx.bezierCurveTo(
      cx - radius,
      bellyY - radius * 1.15,
      cx - radius * 0.22,
      tailY + tailLen * 0.28,
      cx,
      tailY,
    );
    ctx.bezierCurveTo(
      cx + radius * 0.22,
      tailY + tailLen * 0.28,
      cx + radius,
      bellyY - radius * 1.15,
      cx + radius,
      bellyY,
    );
  } else {
    // Flipped water drop: round circular belly on top (PI -> 2*PI), tapering down to tip
    ctx.arc(cx, bellyY, radius, Math.PI, 0, false);
    ctx.bezierCurveTo(
      cx + radius,
      bellyY + radius * 1.15,
      cx + radius * 0.22,
      tailY - tailLen * 0.28,
      cx,
      tailY,
    );
    ctx.bezierCurveTo(
      cx - radius * 0.22,
      tailY - tailLen * 0.28,
      cx - radius,
      bellyY + radius * 1.15,
      cx - radius,
      bellyY,
    );
  }
  ctx.closePath();
}

export function TimelineSection() {
  const [selectedYear, setSelectedYear] = useState<(typeof YEARS)[number]>('All');
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [reachedIndices, setReachedIndices] = useState<Set<number>>(() => new Set());
  const [railBounds, setRailBounds] = useState({ top: 0, height: 0 });

  const spineRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressRef = useRef(0);
  const railBoundsRef = useRef({ top: 0, height: 0 });
  const dirRef = useRef<1 | -1>(1);
  const lastScrollYRef = useRef(0);
  const particlesRef = useRef<MicroParticle[]>([]);
  const reducedMotionRef = useRef(false);

  const visibleEvents = useMemo(() => {
    if (selectedYear === 'All') return TIMELINE_EVENTS;
    return TIMELINE_EVENTS.filter((e) => e.year === selectedYear);
  }, [selectedYear]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMq = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMq);

    const spawnInsideDrop = (scrollDir: 1 | -1, speed: number) => {
      if (reducedMotionRef.current) return;
      const trailDir = -scrollDir;
      const count = Math.min(4, Math.max(1, Math.round(speed * 0.06)));

      for (let i = 0; i < count; i++) {
        if (particlesRef.current.length > 28) particlesRef.current.shift();
        particlesRef.current.push({
          ox: (Math.random() - 0.5) * 14,
          oy: (Math.random() - 0.5) * 10 + scrollDir * 4,
          vx: (Math.random() - 0.5) * 10,
          vy: trailDir * (26 + Math.random() * 44),
          life: 0,
          maxLife: 0.24 + Math.random() * 0.22,
          size: 0.7 + Math.random() * 0.75,
          bright: Math.random() > 0.55,
        });
      }
    };

    lastScrollYRef.current = window.scrollY;
    let rafScrollId = 0;

    const updateScroll = () => {
      const spine = spineRef.current;
      if (!spine) return;

      const curScrollY = window.scrollY;
      const delta = curScrollY - lastScrollYRef.current;
      lastScrollYRef.current = curScrollY;

      const viewportCenter = window.innerHeight * 0.5;
      const spineRect = spine.getBoundingClientRect();

      // Anchor the rail strictly from the center of the first node to the center of the last node
      const firstNode = nodeRefs.current[0];
      const lastNode = nodeRefs.current[visibleEvents.length - 1];
      let railTop = 0;
      let railHeight = spineRect.height;
      if (firstNode && lastNode) {
        const fRect = firstNode.getBoundingClientRect();
        const lRect = lastNode.getBoundingClientRect();
        railTop = fRect.top + fRect.height * 0.5 - spineRect.top;
        const railEnd = lRect.top + lRect.height * 0.5 - spineRect.top;
        railHeight = Math.max(0, railEnd - railTop);
      }

      if (
        Math.abs(railBoundsRef.current.top - railTop) > 0.5 ||
        Math.abs(railBoundsRef.current.height - railHeight) > 0.5
      ) {
        railBoundsRef.current = { top: railTop, height: railHeight };
        setRailBounds({ top: railTop, height: railHeight });
      }

      const raw =
        railHeight > 0 ? (viewportCenter - (spineRect.top + railTop)) / railHeight : 0;
      const clamped = Math.min(1, Math.max(0, raw));
      progressRef.current = clamped;
      setProgress(clamped);

      if (Math.abs(delta) > 1.2) {
        const nextDir: 1 | -1 = delta > 0 ? 1 : -1;
        dirRef.current = nextDir;
        if (raw > 0.005 && raw < 0.995) {
          spawnInsideDrop(nextDir, Math.abs(delta));
        }
      }

      let closestIdx = -1;
      let closestDist = Infinity;
      const nextReached = new Set<number>();

      nodeRefs.current.forEach((node, idx) => {
        if (!node || idx >= visibleEvents.length) return;
        const r = node.getBoundingClientRect();
        const nodeCenter = r.top + r.height * 0.5;
        if (nodeCenter <= viewportCenter + 12) {
          nextReached.add(idx);
        }
        const dist = Math.abs(nodeCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setReachedIndices(nextReached);
      setActiveIdx(raw > -0.05 && raw < 1.05 && closestDist < 220 ? closestIdx : -1);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafScrollId);
      rafScrollId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Subtle teardrop glow head + micro-particle canvas (strictly behind circular nodes)
    let animId = 0;
    let lastTime = performance.now();

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const spine = spineRef.current;
      if (!canvas || !spine) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = 96;
      const height = Math.max(1, spine.offsetHeight);
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Seed a handful of subtle stationary shimmer micro-particles inside the drop
    let ambientTimer = 0;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const canvas = canvasRef.current;
      const spine = spineRef.current;
      if (canvas && spine) {
        resizeCanvas();
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = canvas.width / dpr;
          const h = canvas.height / dpr;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          const pVal = progressRef.current;
          const dir = dirRef.current;
          const cx = w * 0.5;
          const bounds = railBoundsRef.current;
          const headY = bounds.top + pVal * bounds.height;

          // Keep a tiny calm shimmer inside the teardrop while actively traversing the rail
          ambientTimer += dt;
          if (!reducedMotionRef.current && pVal > 0.005 && pVal < 0.992 && ambientTimer > 0.14) {
            ambientTimer = 0;
            if (particlesRef.current.length < 10) {
              particlesRef.current.push({
                ox: (Math.random() - 0.5) * 11,
                oy: (Math.random() - 0.5) * 8 + dir * 2,
                vx: (Math.random() - 0.5) * 4,
                vy: -dir * (10 + Math.random() * 14),
                life: 0,
                maxLife: 0.32 + Math.random() * 0.18,
                size: 0.65 + Math.random() * 0.55,
                bright: Math.random() > 0.45,
              });
            }
          }

          if (pVal > 0.004 && pVal < 0.995 && bounds.height > 0) {
            // 1. Soft outer water-drop halo glow (no solid dot)
            ctx.save();
            ctx.filter = 'blur(8px)';
            traceTeardrop(ctx, cx, headY, dir, 14, 42);
            const outerGrad = ctx.createLinearGradient(
              cx,
              headY + dir * 14,
              cx,
              headY - dir * 42,
            );
            outerGrad.addColorStop(0, 'rgba(255, 118, 62, 0.50)');
            outerGrad.addColorStop(0.45, 'rgba(255, 92, 40, 0.22)');
            outerGrad.addColorStop(1, 'rgba(255, 92, 40, 0)');
            ctx.fillStyle = outerGrad;
            ctx.fill();
            ctx.restore();

            // 2. Crisp translucent water-drop body containing tiny micro-particles
            ctx.save();
            traceTeardrop(ctx, cx, headY, dir, 11.5, 36);
            const bodyGrad = ctx.createLinearGradient(
              cx,
              headY + dir * 12,
              cx,
              headY - dir * 36,
            );
            bodyGrad.addColorStop(0, 'rgba(255, 166, 118, 0.36)');
            bodyGrad.addColorStop(0.4, 'rgba(255, 102, 50, 0.18)');
            bodyGrad.addColorStop(1, 'rgba(255, 92, 40, 0)');
            ctx.fillStyle = bodyGrad;
            ctx.fill();

            // Clip tiny interior particles strictly inside the teardrop shape
            ctx.clip();
            ctx.globalCompositeOperation = 'lighter';
            const list = particlesRef.current;
            for (let i = list.length - 1; i >= 0; i--) {
              const p = list[i];
              p.life += dt;
              if (p.life >= p.maxLife) {
                list.splice(i, 1);
                continue;
              }
              p.ox += p.vx * dt;
              p.oy += p.vy * dt;
              p.vx *= 0.94;
              p.vy *= 0.96;

              const fade = 1 - p.life / p.maxLife;
              const alpha = fade * fade * 0.9;
              ctx.fillStyle = p.bright
                ? `rgba(255, 228, 198, ${alpha})`
                : `rgba(255, 124, 72, ${alpha})`;
              ctx.beginPath();
              ctx.arc(cx + p.ox, headY + p.oy, p.size, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();

            // 3. Very short, subtle whisper of trailing micro-particles just past the drop tip
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const list2 = particlesRef.current;
            for (let i = 0; i < list2.length; i++) {
              const p = list2[i];
              const distBehind = (headY - (headY + p.oy)) * dir;
              if (distBehind > 34 && distBehind < 58 && Math.abs(p.ox) < 7) {
                const fade = (1 - p.life / p.maxLife) * (1 - (distBehind - 34) / 24);
                ctx.fillStyle = `rgba(255, 146, 98, ${Math.max(0, fade * 0.55)})`;
                ctx.beginPath();
                ctx.arc(cx + p.ox * 0.65, headY + p.oy, Math.max(0.5, p.size * 0.72), 0, Math.PI * 2);
                ctx.fill();
              }
            }
            ctx.restore();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      mq.removeEventListener('change', onMq);
      cancelAnimationFrame(rafScrollId);
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [visibleEvents.length]);

  const beamHeightPx = `${(progress * railBounds.height).toFixed(2)}px`;
  const railTopPx = `${railBounds.top.toFixed(2)}px`;
  const railHeightPx = `${railBounds.height.toFixed(2)}px`;

  return (
    <section
      id="timeline"
      className="blueprint-grid relative border-t border-[#f3efe6]/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-hud-cyan">
              SEC-03 // CHRONOLOGY 2023 – 2026
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.02em] text-[#f3efe6] sm:text-5xl">
              Engineering Flight Log
            </h2>
          </div>

          {/* Year Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter timeline by year">
            {YEARS.map((year) => {
              const active = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedYear(year)}
                  className={`rounded border px-3 py-1.5 font-mono text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan ${
                    active
                      ? 'border-hud-cyan bg-[#ff5c28]/18 text-[#fff4ef]'
                      : 'border-[#f3efe6]/14 bg-carbon-900/75 text-[#c2c0b8] hover:border-[#ff5c28]/45 hover:text-[#f3efe6]'
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Timeline Spine */}
        <div ref={spineRef} className="relative mt-14">
          {/* Base muted root rail (starts at first node center, ends cleanly at last node center) */}
          {railBounds.height > 0 && (
            <div
              aria-hidden="true"
              style={{
                top: railTopPx,
                height: railHeightPx,
                backgroundColor: 'rgba(243, 239, 230, 0.16)',
              }}
              className="pointer-events-none absolute left-5 z-0 w-[2px] -translate-x-1/2 rounded-full md:left-1/2"
            />
          )}

          {/* Scroll-driven glowing root beam ending smoothly at the last milestone node */}
          {railBounds.height > 0 && (
            <div
              aria-hidden="true"
              style={{
                top: railTopPx,
                height: beamHeightPx,
                background:
                  progress >= 0.995
                    ? 'linear-gradient(180deg, #ff5c28 0%, #ff8b66 85%, #ffd7a6 100%)'
                    : 'linear-gradient(180deg, #ff5c28 0%, #ff8b66 86%, rgba(255, 166, 118, 0.18) 98%, rgba(255, 166, 118, 0) 100%)',
                boxShadow:
                  '0 0 10px rgba(255, 92, 40, 0.68), 0 0 22px rgba(255, 92, 40, 0.34)',
              }}
              className="pointer-events-none absolute left-5 z-0 w-[2.5px] -translate-x-1/2 rounded-full md:left-1/2"
            />
          )}

          {/* Teardrop glow head & contained micro-particles (strictly behind circular milestones, z-[1]) */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-0 z-[1] -translate-x-1/2 md:left-1/2"
          />

          <div className="relative z-10 space-y-5 md:space-y-6">
            {visibleEvents.map((event, idx) => {
              const Icon = getKindIcon(event.kind);
              const isLeft = idx % 2 === 0;
              const isReached = reachedIndices.has(idx);
              const isCentered = idx === activeIdx;
              const accentBorder =
                event.accent === 'amber'
                  ? 'border-[#d4b886]/60 text-[#e0c799]'
                  : event.accent === 'emerald'
                    ? 'border-[#68b896]/60 text-[#8ad0b2]'
                    : 'border-[#ff5c28]/65 text-[#ff8b66]';
              const accentBg =
                event.accent === 'amber'
                  ? 'bg-[#d4b886]/14'
                  : event.accent === 'emerald'
                    ? 'bg-[#68b896]/14'
                    : 'bg-[#ff5c28]/15';

              return (
                <div
                  key={event.id}
                  className={`relative flex items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Circular Milestone Node (solid dark core sits cleanly ABOVE teardrop glow & particles) */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    style={{
                      backgroundColor: isCentered ? '#2b140c' : '#0a0c0e',
                      boxShadow: isCentered
                        ? '0 0 18px rgba(255, 92, 40, 0.78), 0 0 34px rgba(255, 139, 102, 0.35)'
                        : isReached
                          ? '0 0 10px rgba(255, 92, 40, 0.38)'
                          : undefined,
                    }}
                    className={`absolute left-5 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border transition-all duration-200 md:left-1/2 ${accentBorder} ${
                      isCentered
                        ? 'scale-[1.14] border-[#ff8b66] text-[#fff4ef]'
                        : ''
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Heading-first Milestone Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.28 }}
                    className={`ml-14 w-full md:ml-0 md:w-[calc(50%-2.75rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div
                      style={
                        isCentered
                          ? {
                              borderColor: 'rgba(255, 92, 40, 0.85)',
                              boxShadow: '0 0 22px rgba(255, 92, 40, 0.22)',
                            }
                          : undefined
                      }
                      className={`hud-panel rounded-lg px-5 py-4 transition-all duration-200 sm:px-6 sm:py-5 ${
                        isReached
                          ? 'border-[#f3efe6]/20 opacity-100'
                          : 'opacity-80 hover:border-[#f3efe6]/20 hover:opacity-100'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#ffad92]">
                          {event.date}
                        </span>
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${accentBorder} ${accentBg}`}
                        >
                          {event.kind}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-[1.08] tracking-[0.02em] text-[#f3efe6] sm:text-[1.8rem]">
                        {event.title}
                      </h3>

                      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[11px] text-[#d4b886]/90">
                          {event.organization}
                        </p>
                        {event.certificateUrl && (
                          <a
                            href={event.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-[#68b896]/40 bg-[#68b896]/12 px-2 py-0.5 font-mono text-[10px] text-[#8ad0b2] transition hover:bg-[#68b896]/22"
                          >
                            Certificate
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
