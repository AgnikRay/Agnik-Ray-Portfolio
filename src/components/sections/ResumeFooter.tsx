import { useState } from 'react';
import { ArrowUp, Check, Copy, ExternalLink, FolderOpen, Mail, MapPin, Printer } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function ResumeFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="no-print relative border-t border-[#f3efe6]/12 bg-carbon-950 pb-10 pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hud-panel hud-corners rounded-lg p-6 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="font-mono text-xs tracking-[0.22em] text-hud-cyan">
                SEC-05 // RESUME &amp; COMMUNICATIONS
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.02em] text-[#f3efe6] sm:text-5xl">
                Ready for Aerospace Roles &amp; Collaborations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#c2c0b8] sm:text-base">
                {PROFILE.degree}, {PROFILE.university}. Open to roles and research across CAD/CAE,
                aerodynamics, composites manufacturing, UAV systems, and embedded hardware.
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[#8f959e]">
                <MapPin className="h-3.5 w-3.5 text-hud-cyan" />
                {PROFILE.location}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded border border-hud-cyan bg-[#ff5c28]/18 px-4 py-3 font-mono text-xs font-medium text-[#fff4ef] transition hover:bg-[#ff5c28]/28 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan sm:flex-initial"
                >
                  <Mail className="h-4 w-4" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={handleCopyEmail}
                  className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded border border-[#f3efe6]/14 bg-carbon-900 text-[#c2c0b8] transition hover:border-hud-cyan hover:text-hud-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#68b896]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border border-[#f3efe6]/20 bg-carbon-900 px-4 py-3 font-mono text-xs text-[#e2ddd3] transition hover:border-[#ff5c28]/70 hover:text-[#f3efe6] focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
              >
                LinkedIn Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.certificatesDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded border border-[#68b896]/45 bg-[#68b896]/12 px-4 py-3 font-mono text-xs font-medium text-[#9ad9bd] transition hover:bg-[#68b896]/22 hover:text-[#d8f5e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68b896]"
              >
                <FolderOpen className="h-4 w-4" />
                View All Certificates (Google Drive)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 rounded border border-[#d4b886]/45 bg-[#d4b886]/14 px-4 py-3 font-mono text-xs font-medium text-[#e8d5b3] transition hover:bg-[#d4b886]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b886]"
              >
                <Printer className="h-4 w-4" />
                Print / Export ATS-Friendly CV
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#f3efe6]/10 pt-6 font-mono text-[11px] text-[#6e7580] sm:flex-row">
          <span>
            {PROFILE.name} · Interactive 3D Aerospace Engineering Portfolio
          </span>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-[#8f959e] transition hover:text-hud-cyan"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
