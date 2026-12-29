import { HAL_EXPERIENCE } from '../../data/experience';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { AWARDS_LIST, CERTIFICATIONS_LIST, SKILL_DOMAINS } from '../../data/skills';

/**
 * Single-column ATS-friendly CV rendered exclusively under `@media print`.
 */
export function PrintCv() {
  return (
    <article className="print-only bg-white text-[10pt] leading-[1.38] text-slate-900">
      {/* Header */}
      <header className="border-b-2 border-slate-900 pb-3">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">{PROFILE.name}</h1>
        <p className="mt-0.5 text-[10.5pt] font-medium text-slate-700">{PROFILE.roleHeadline}</p>
        <p className="mt-1 text-[9pt] text-slate-700">
          {PROFILE.location} | {PROFILE.email} | {PROFILE.linkedin}
        </p>
      </header>

      {/* Education */}
      <section className="mt-3.5">
        <h2 className="border-b border-slate-400 pb-0.5 text-[9.5pt] font-bold uppercase tracking-wider text-slate-900">
          Education
        </h2>
        <div className="mt-1.5 flex items-baseline justify-between gap-4">
          <p className="font-semibold text-slate-950">
            {PROFILE.university} — {PROFILE.degree}
          </p>
          <span className="shrink-0 text-[9pt] text-slate-700">
            2023 – {PROFILE.graduationYear}
          </span>
        </div>
        <p className="mt-0.5 text-[9pt] text-slate-700">
          Focus Areas: {PROFILE.focusAreas.join(' · ')}
        </p>
      </section>

      {/* Experience */}
      <section className="mt-3.5">
        <h2 className="border-b border-slate-400 pb-0.5 text-[9.5pt] font-bold uppercase tracking-wider text-slate-900">
          Experience
        </h2>
        <div className="mt-1.5">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-semibold text-slate-950">
              {HAL_EXPERIENCE.role} — {HAL_EXPERIENCE.organization}, {HAL_EXPERIENCE.division}
            </p>
            <span className="shrink-0 text-[9pt] text-slate-700">{HAL_EXPERIENCE.period}</span>
          </div>
          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9pt] text-slate-800">
            {HAL_EXPERIENCE.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="mt-3.5">
        <h2 className="border-b border-slate-400 pb-0.5 text-[9.5pt] font-bold uppercase tracking-wider text-slate-900">
          Selected Engineering Projects
        </h2>
        <div className="mt-1.5 space-y-2">
          {PROJECTS.map((project) => (
            <div key={project.id}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-semibold text-slate-950">
                  {project.title}
                  {project.role ? ` (${project.role})` : ''}
                </p>
                <span className="shrink-0 text-[8.5pt] text-slate-700">{project.date}</span>
              </div>
              <p className="text-[8.8pt] text-slate-800">
                {project.summary} Tools: {project.tools.join(', ')}.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mt-3.5">
        <h2 className="border-b border-slate-400 pb-0.5 text-[9.5pt] font-bold uppercase tracking-wider text-slate-900">
          Technical Skills
        </h2>
        <div className="mt-1.5 space-y-0.5 text-[9pt] text-slate-800">
          {SKILL_DOMAINS.map((domain) => (
            <p key={domain.id}>
              <span className="font-semibold text-slate-950">{domain.title}:</span>{' '}
              {domain.items.join(', ')}
            </p>
          ))}
        </div>
      </section>

      {/* Awards & Competitions */}
      <section className="mt-3.5">
        <h2 className="border-b border-slate-400 pb-0.5 text-[9.5pt] font-bold uppercase tracking-wider text-slate-900">
          Awards &amp; Competitions
        </h2>
        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[8.8pt] text-slate-800">
          {AWARDS_LIST.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </section>

      {/* Publications & Certifications */}
      <section className="mt-3.5">
        <h2 className="border-b border-slate-400 pb-0.5 text-[9.5pt] font-bold uppercase tracking-wider text-slate-900">
          Publications &amp; Certifications
        </h2>
        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[8.8pt] text-slate-800">
          {CERTIFICATIONS_LIST.map((cert) => (
            <li key={cert}>{cert}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
