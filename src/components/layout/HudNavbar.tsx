import { useEffect, useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'hangar', label: '3D Hangar', href: '#hangar' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Resume / Contact', href: '#contact' },
];

export function HudNavbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#f3efe6]/12 bg-carbon-950/90 backdrop-blur-md'
          : 'border-b border-white/5 bg-carbon-950/55 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded border border-[#ff5c28]/45 bg-[#ff5c28]/10 text-hud-cyan transition-colors group-hover:border-hud-cyan group-hover:bg-[#ff5c28]/18">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M12 2L20 19L12 15.5L4 19L12 2Z" />
              <path d="M12 2V15.5" strokeOpacity="0.6" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-[0.12em] text-[#f3efe6] sm:text-xl">
              {PROFILE.name.toUpperCase()}
            </span>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-[#d4b886]/80">
              AERO-SYS // {PROFILE.graduationYear}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`rounded px-3 py-1.5 font-mono text-xs tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan ${
                  isActive
                    ? 'bg-[#ff5c28]/15 text-hud-cyan ring-1 ring-inset ring-[#ff5c28]/45'
                    : 'text-[#c2c0b8] hover:bg-white/5 hover:text-[#f3efe6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="hidden items-center gap-1.5 rounded border border-[#d4b886]/40 bg-[#d4b886]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#e0c799] transition hover:border-[#d4b886] hover:bg-[#d4b886]/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b886] sm:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" />
            Export CV
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#f3efe6]/14 bg-carbon-900 text-[#e2ddd3] transition hover:border-[#ff5c28]/55 hover:text-[#ff8b66] focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#f3efe6]/12 bg-carbon-950/95 px-4 pb-4 pt-3 backdrop-blur-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded px-3 py-2.5 font-mono text-xs tracking-wide transition-colors ${
                    isActive
                      ? 'bg-[#ff5c28]/15 text-hud-cyan ring-1 ring-inset ring-[#ff5c28]/45'
                      : 'text-[#c2c0b8] hover:bg-white/5 hover:text-[#f3efe6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                window.print();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded border border-[#d4b886]/40 bg-[#d4b886]/10 px-3 py-2.5 font-mono text-xs font-medium text-[#e0c799] transition hover:bg-[#d4b886]/18"
            >
              <Printer className="h-4 w-4" />
              Print / Export ATS CV
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
