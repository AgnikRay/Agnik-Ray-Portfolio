export interface SkillDomain {
  id: string;
  code: string;
  title: string;
  accent: 'cyan' | 'amber';
  items: string[];
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'cad',
    code: 'SYS-CAD',
    title: 'CAD & Generative Design',
    accent: 'cyan',
    items: [
      'Autodesk Fusion 360',
      'CATIA V5',
      'SolidWorks',
      'Creo',
      'AutoCAD',
      'OpenVSP',
      'CHITUBOX Pro',
    ],
  },
  {
    id: 'cae',
    code: 'SYS-CAE',
    title: 'CAE & Simulation',
    accent: 'amber',
    items: [
      'ANSYS Fluent (k-omega SST)',
      'ANSYS Mechanical',
      'ANSYS DesignModeler',
      'OpenFOAM',
      'ParaView',
      'COMSOL Multiphysics',
    ],
  },
  {
    id: 'code',
    code: 'SYS-DEV',
    title: 'Programming & AI',
    accent: 'cyan',
    items: [
      'Python (pandas, scikit-learn, TensorFlow/Keras)',
      'C/C++',
      'MATLAB',
      'Simulink',
      'SQL',
      'HTML/CSS/JavaScript',
    ],
  },
  {
    id: 'hw',
    code: 'SYS-HW',
    title: 'Hardware & Prototyping',
    accent: 'amber',
    items: [
      'ESP32',
      'Arduino',
      'NVIDIA Jetson Xavier NX',
      'MPU6050 IMU',
      'RTK-GNSS/GPS',
      'ExpressLRS (ELRS)',
      'EdgeTX',
      'FDM & Resin 3D Printing (ELEGOO Saturn 4 Ultra 12K)',
    ],
  },
];

export const AWARDS_LIST = [
  '1st Prize — CADvergence (45-minute CAD Speed-Modeling), IIT Ropar (2025)',
  '1st Runner-Up (2nd Place) — CADVENTURE / PECfest, PEC Chandigarh (2025)',
  'Podium Finish — AAKRUTI Innovation Competition (2025)',
  '2× Qualifier / Participant — Boeing National Aeromodelling Competition, IIT Kanpur (2025: Beluga · 2026: Nightfury)',
  'Participant — Kshitij 2025 (IIT Kharagpur) & India Design Week (2024)',
];

export const CERTIFICATIONS_LIST = [
  'Book Chapter: Green Initiatives in Aerospace Industry (2026)',
  'NPTEL Aircraft Design (2025)',
  'Autodesk Fusion 360 3D Model Creation (Coursera, 2026)',
  'Communication in the 21st Century Workplace (Coursera / UC Irvine, 2026)',
  'IIRS Aditya-L1 e-Learning',
  'NCERT Apna Chandrayaan & Chandrayaan-3 Mahaquiz (2024)',
  'ON Changemakers Masterclass: How to Build a Social Venture — SwitchON Foundation, Kolkata (Nov 2026)',
];
