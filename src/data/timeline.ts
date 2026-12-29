export type TimelineKind =
  | 'milestone'
  | 'award'
  | 'internship'
  | 'project'
  | 'publication'
  | 'certification'
  | 'career';

export interface TimelineEvent {
  id: string;
  date: string;
  year: string;
  kind: TimelineKind;
  title: string;
  organization: string;
  accent: 'cyan' | 'amber' | 'emerald';
  /** Optional certificate image or PDF link (added once certificates are uploaded) */
  certificateUrl?: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  // ── 2023 ────────────────────────────────────────────────────────────────────
  {
    id: 'tl-2023-start',
    date: '2023',
    year: '2023',
    kind: 'milestone',
    title: 'Started B.Tech in Aerospace Engineering',
    organization: 'Lovely Professional University (LPU), Phagwara',
    accent: 'cyan',
  },

  // ── 2024 ────────────────────────────────────────────────────────────────────
  {
    id: 'tl-2024-bubble-start',
    date: '2024',
    year: '2024',
    kind: 'project',
    title: 'Initiated BUBBLE Autonomous Catamaran',
    organization: 'Lead Designer · Fusion 360',
    accent: 'cyan',
  },
  {
    id: 'tl-2024-idw',
    date: '2024',
    year: '2024',
    kind: 'award',
    title: 'India Design Week',
    organization: 'Participant',
    accent: 'amber',
  },
  {
    id: 'tl-2024-aditya',
    date: '2024',
    year: '2024',
    kind: 'certification',
    title: 'IIRS Aditya-L1 e-Learning',
    organization: 'ISRO / IIRS Outreach',
    accent: 'emerald',
  },
  {
    id: 'tl-2024-apna-chandrayaan',
    date: '2024',
    year: '2024',
    kind: 'certification',
    title: 'NCERT Apna Chandrayaan',
    organization: 'NCERT',
    accent: 'emerald',
  },
  {
    id: 'tl-2024-chandrayaan-quiz',
    date: '2024',
    year: '2024',
    kind: 'certification',
    title: 'Chandrayaan-3 Mahaquiz',
    organization: 'NCERT / MyGov',
    accent: 'emerald',
  },

  // ── 2025 ────────────────────────────────────────────────────────────────────
  {
    id: 'tl-2025-beluga',
    date: 'Mar 2025',
    year: '2025',
    kind: 'award',
    title: 'Beluga UAV — Boeing National Aeromodelling Competition',
    organization: 'IIT Kanpur · 1st Entry',
    accent: 'amber',
  },
  {
    id: 'tl-2025-cadvergence',
    date: '2025',
    year: '2025',
    kind: 'award',
    title: '1st Prize — CADvergence',
    organization: 'IIT Ropar',
    accent: 'amber',
  },
  {
    id: 'tl-2025-cadventure',
    date: '2025',
    year: '2025',
    kind: 'award',
    title: '1st Runner-Up (2nd Place) — CADVENTURE / PECfest',
    organization: 'PEC Chandigarh',
    accent: 'amber',
  },
  {
    id: 'tl-2025-aakruti',
    date: '2025',
    year: '2025',
    kind: 'award',
    title: 'Podium Finish — AAKRUTI Innovation Competition',
    organization: 'AAKRUTI',
    accent: 'amber',
  },
  {
    id: 'tl-2025-kshitij',
    date: '2025',
    year: '2025',
    kind: 'award',
    title: 'Kshitij 2025',
    organization: 'IIT Kharagpur',
    accent: 'amber',
  },
  {
    id: 'tl-2025-nptel',
    date: '2025',
    year: '2025',
    kind: 'certification',
    title: 'NPTEL Aircraft Design',
    organization: 'NPTEL',
    accent: 'emerald',
  },
  {
    id: 'tl-2025-hal',
    date: 'Jun – Jul 2025',
    year: '2025',
    kind: 'internship',
    title: 'Composites Manufacturing & Research Intern',
    organization: 'Hindustan Aeronautics Limited (HAL), Aircraft Division',
    accent: 'amber',
  },
  {
    id: 'tl-2025-cfd',
    date: 'Oct 2025',
    year: '2025',
    kind: 'project',
    title: 'NACA 4412 Leading-Edge Bluntness CFD Study',
    organization: 'ANSYS Fluent · OpenVSP',
    accent: 'cyan',
  },

  // ── 2026 ────────────────────────────────────────────────────────────────────
  {
    id: 'tl-2026-nightfury',
    date: 'Feb – Mar 2026',
    year: '2026',
    kind: 'award',
    title: 'Nightfury UAV — Boeing National Aeromodelling Competition',
    organization: 'Techkriti, IIT Kanpur · 2nd Entry',
    accent: 'amber',
  },
  {
    id: 'tl-2026-bubble-done',
    date: 'Apr 2026',
    year: '2026',
    kind: 'project',
    title: 'BUBBLE Autonomous Catamaran Completed',
    organization: 'Autodesk Fusion 360',
    accent: 'cyan',
  },
  {
    id: 'tl-2026-engine-ai',
    date: 'May 2026',
    year: '2026',
    kind: 'project',
    title: 'Aircraft Engine Predictive Maintenance (LSTM)',
    organization: 'NASA C-MAPSS Dataset',
    accent: 'cyan',
  },
  {
    id: 'tl-2026-embedded',
    date: 'Jun 2026',
    year: '2026',
    kind: 'project',
    title: 'Embedded Hardware Prototypes (3 Builds)',
    organization: 'ESP32 · Arduino · Sensors',
    accent: 'cyan',
  },
  {
    id: 'tl-2026-pwa',
    date: 'Aug 2026',
    year: '2026',
    kind: 'project',
    title: 'Nutrition Tracker Progressive Web App',
    organization: 'GitHub Pages',
    accent: 'cyan',
  },
  {
    id: 'tl-2026-book',
    date: '2026',
    year: '2026',
    kind: 'publication',
    title: 'Book Chapter: Green Initiatives in Aerospace Industry',
    organization: 'Published',
    accent: 'emerald',
  },
  {
    id: 'tl-2026-coursera-fusion',
    date: '2026',
    year: '2026',
    kind: 'certification',
    title: 'Autodesk Fusion 360 3D Model Creation',
    organization: 'Coursera',
    accent: 'emerald',
  },
  {
    id: 'tl-2026-coursera-comm',
    date: '2026',
    year: '2026',
    kind: 'certification',
    title: 'Communication in the 21st Century Workplace',
    organization: 'Coursera / UC Irvine',
    accent: 'emerald',
  },
  {
    id: 'tl-2026-switchon',
    date: 'Nov 2026',
    year: '2026',
    kind: 'certification',
    title: 'ON Changemakers Masterclass',
    organization: 'SwitchON Foundation, Kolkata',
    accent: 'emerald',
  },
  {
    id: 'tl-2026-capstone',
    date: 'Sep – Dec 2026',
    year: '2026',
    kind: 'milestone',
    title: 'Span-Morphing UAV Wing Capstone',
    organization: 'Lovely Professional University (LPU)',
    accent: 'amber',
  },
  {
    id: 'tl-2026-esp32-quad',
    date: 'Dec 2026',
    year: '2026',
    kind: 'project',
    title: 'Flight-Controller-Less ESP32 Quadcopter',
    organization: 'Custom Hardware Build',
    accent: 'cyan',
  },
];
