export interface HalComponentItem {
  code: string;
  name: string;
  detail: string;
}

export interface HalPipelineStep {
  step: string;
  title: string;
  description: string;
}

export interface HalResearchItem {
  src: string;
  tag: string;
  title: string;
  caption: string;
  metric: string;
  isChart?: boolean;
}

export const HAL_EXPERIENCE = {
  role: 'Composites Manufacturing & Research Intern',
  organization: 'Hindustan Aeronautics Limited (HAL)',
  division: 'Aircraft Division',
  period: 'June – July 2025',
  platform: 'Advanced Light Helicopter (ALH)',
  materialSystem: 'HEXCEL Carbon Fiber Prepregs',
  summary:
    'Completed a composites manufacturing and research internship at HAL’s Aircraft Division, working with HEXCEL carbon fiber prepregs on critical ALH rotorcraft structures, ultrasonic NDT inspection, and ply-drop strength research.',
  highlights: [
    'Worked with HEXCEL carbon fiber prepregs for Advanced Light Helicopter (ALH) components: main rotor blades, tail rotor blades, fuel tanks, and hubplates.',
    'Performed ultrasonic non-destructive testing (NDT) to inspect composite laminate integrity.',
    'Researched the effect of ply-drop geometries on interlaminar shear strength (ILSS) and tensile strength.',
  ],
  components: [
    {
      code: 'ALH-MRB',
      name: 'Main Rotor Blades',
      detail: 'Primary lifting composite rotor structures fabricated with carbon fiber prepregs.',
    },
    {
      code: 'ALH-TRB',
      name: 'Tail Rotor Blades',
      detail: 'Anti-torque composite blades requiring tight mass and stiffness control.',
    },
    {
      code: 'ALH-FTK',
      name: 'Fuel Tanks',
      detail: 'Composite fuel-containment structures engineered for aerospace standards.',
    },
    {
      code: 'ALH-HUB',
      name: 'Hubplates',
      detail: 'High-load structural junction components transferring rotor forces.',
    },
  ] as HalComponentItem[],
  workflow: [
    {
      step: '01',
      title: 'HEXCEL Prepreg Handling',
      description: 'Worked with aerospace-grade carbon fiber prepreg materials used across ALH parts.',
    },
    {
      step: '02',
      title: 'Ultrasonic NDT',
      description: 'Performed ultrasonic non-destructive testing to verify composite laminate quality.',
    },
    {
      step: '03',
      title: 'Ply-Drop Geometry Research',
      description: 'Investigated how ply-drop transitions influence structural stress concentration.',
    },
    {
      step: '04',
      title: 'ILSS & Tensile Evaluation',
      description: 'Studied interlaminar shear strength (ILSS) and tensile strength effects.',
    },
  ] as HalPipelineStep[],
  researchStudy: {
    title: 'Effect of Ply-Drop Shape on ILSS & Flexural Strength',
    meta: 'Hexcel Carbon 801 · 18-Layer Laminate (16 Dropped + 2 Continuous Plies) · ASTM D2344 / D790',
    specimens: [
      {
        src: '/images/hal/plydrop-basic.jpg',
        tag: 'SPECIMEN 01 · BASIC BUTT',
        title: 'Straight-Cut Ply Drop',
        caption: 'Perpendicular ply termination across laminate width — baseline layup.',
        metric: 'Avg Flexural 346.65 MPa · ILSS 54.71 N/mm²',
      },
      {
        src: '/images/hal/plydrop-square.jpg',
        tag: 'SPECIMEN 02 · SQUARE TOOTH',
        title: 'Stepped Ply Drop',
        caption: 'Vertical stair-step offsets distributing ply termination along the interface.',
        metric: 'Avg ILSS 55.62 N/mm² · Flexural 275.07 MPa',
      },
      {
        src: '/images/hal/plydrop-wedge.jpg',
        tag: 'SPECIMEN 03 · WEDGE TAPER',
        title: 'Triangular-Taper Ply Drop',
        caption: 'Gradually sloped ply termination providing smoother stiffness transition.',
        metric: 'Best ILSS 58.80 N/mm² · Flexural 283.57 MPa',
      },
      {
        src: '/images/hal/vacuum-bagging.jpg',
        tag: 'PROCESS · AUTOCLAVE PREP',
        title: 'Vacuum Bagging Setup',
        caption: 'Consolidated breather cloth, sealant tape, and vacuum port prior to autoclave cure.',
        metric: 'ASTM D2344 (2 mm/min) · D790 (10 mm/min)',
      },
    ] as HalResearchItem[],
    charts: [
      {
        src: '/images/hal/chart-avg-ilss.png',
        tag: 'CHART 01 · SHORT BEAM SHEAR',
        title: 'Average ILSS vs. Ply-Drop Joint Type',
        caption: 'Wedge-type led ILSS (58.80 N/mm² vs 58.13 theoretical, -1.14%). All three matched theory within <1.2%.',
        metric: 'Basic 54.71 · Wedge 58.80 · Square 55.62 N/mm²',
        isChart: true,
      },
      {
        src: '/images/hal/chart-avg-flexural.png',
        tag: 'CHART 02 · 3-POINT BENDING',
        title: 'Average Flexural Strength vs. Joint Type',
        caption: 'Basic straight-cut retained the highest bending strength (346.65 MPa, max 389.93 MPa); experimental values exceeded ideal beam theory by ~25%.',
        metric: 'Basic 346.65 · Wedge 283.57 · Square 275.07 MPa',
        isChart: true,
      },
    ] as HalResearchItem[],
  },
};
