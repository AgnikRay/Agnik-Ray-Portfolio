import { motion } from 'framer-motion';
import { Award, Code2, Cpu, Rocket, Trophy } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { AWARDS_LIST, CERTIFICATIONS_LIST, SKILL_DOMAINS } from '../../data/skills';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#f3efe6]/10 bg-carbon-900/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs tracking-[0.22em] text-hud-cyan">
          SEC-04 // TECHNICAL MATRIX &amp; CREDENTIALS
        </span>
        <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-[0.02em] text-[#f3efe6] sm:text-5xl">
          Skills, Awards &amp; Engineering Dossier
        </h2>

        {/* 2x2 Skills Matrix */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_DOMAINS.map((domain, idx) => {
            const isAmber = domain.accent === 'amber';
            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="hud-panel hud-corners rounded-lg p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-semibold tracking-[0.18em] ${
                      isAmber ? 'text-[#d4b886]' : 'text-[#ff6f40]'
                    }`}
                  >
                    {domain.code}
                  </span>
                  {domain.id === 'code' ? (
                    <Code2 className="h-4 w-4 text-[#8f959e]" />
                  ) : (
                    <Cpu className="h-4 w-4 text-[#8f959e]" />
                  )}
                </div>
                <h3 className="mt-1.5 text-xl font-bold text-[#f3efe6]">{domain.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {domain.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded border px-2.5 py-1 font-mono text-xs ${
                        isAmber
                          ? 'border-[#d4b886]/25 bg-[#d4b886]/10 text-[#f3ead8]'
                          : 'border-[#ff5c28]/25 bg-[#ff5c28]/10 text-[#fff4ef]'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Awards & Certifications Row */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="hud-panel rounded-lg p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#f3efe6]">
              <Trophy className="h-5 w-5 text-[#d4b886]" />
              Awards &amp; Competitions
            </h3>
            <ul className="mt-4 space-y-2.5">
              {AWARDS_LIST.map((award) => (
                <li key={award} className="flex items-start gap-2.5 text-sm text-[#c2c0b8]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4b886]" />
                  <span className="leading-relaxed">{award}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hud-panel rounded-lg p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#f3efe6]">
              <Award className="h-5 w-5 text-[#68b896]" />
              Publications &amp; Certifications
            </h3>
            <ul className="mt-4 space-y-2.5">
              {CERTIFICATIONS_LIST.map((cert) => (
                <li key={cert} className="flex items-start gap-2.5 text-sm text-[#c2c0b8]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#68b896]" />
                  <span className="leading-relaxed">{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Side Projects & Outreach */}
        <div className="mt-6">
          <div className="hud-panel rounded-lg p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#f3efe6]">
              <Rocket className="h-4 w-4 text-hud-cyan" />
              Side Projects &amp; Outreach
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {PROFILE.sideProjects.map((sp) => (
                <div key={sp.title} className="rounded border border-[#f3efe6]/10 bg-carbon-950/65 p-4">
                  <p className="text-sm font-semibold text-[#f3efe6]">{sp.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#8f959e]">{sp.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
