export interface ProfileInfo {
  name: string;
  roleHeadline: string;
  degree: string;
  university: string;
  location: string;
  graduationYear: string;
  email: string;
  linkedin: string;
  certificatesDriveUrl: string;
  focusAreas: string[];
  telemetryStats: { label: string; value: string; code: string }[];
  sideProjects: { title: string; detail: string }[];
}

export const PROFILE: ProfileInfo = {
  name: 'Agnik Ray',
  roleHeadline: 'Aerospace Engineering | CAD, CFD, Composites & UAV Systems',
  degree: 'B.Tech in Aerospace Engineering (Final Year)',
  university: 'Lovely Professional University (LPU)',
  location: 'Phagwara, Punjab',
  graduationYear: '2027',
  email: 'agnikray01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/agnikray/',
  certificatesDriveUrl: 'https://drive.google.com/drive/folders/1fOWR5_thiCF0a52qEHCBmaf_ARH35bSo',
  focusAreas: [
    'Aerospace Design',
    'Aerodynamics & CFD',
    'Composites Manufacturing',
    'Autonomous Systems / UAVs',
    'Embedded Hardware',
    'Predictive Maintenance AI',
  ],
  telemetryStats: [
    { code: 'Graduation', value: '2027', label: 'B.Tech Aerospace (LPU)' },
    { code: 'Internship', value: 'HAL', label: 'Aircraft Div. Composites' },
    { code: 'Projects', value: '10', label: 'Engineered Projects' },
    { code: 'Award', value: '1st', label: 'CADvergence IIT Ropar' },
  ],
  sideProjects: [
    {
      title: 'Jet Engine Operation Short',
      detail: 'Educational YouTube Short breaking down jet engine operating principles.',
    },
    {
      title: 'Job-Application Automation',
      detail: 'Automated workflow built with n8n and the Gemini API.',
    },
    {
      title: '3D Aerospace Portfolio',
      detail: 'Interactive 3D engineering portfolio showcasing my CAD designs and projects.',
    },
  ],
};
