export type ProjectCategory =
  | 'UAVs & Aerodynamics'
  | 'CAD & Robotics'
  | 'Embedded & Hardware'
  | 'AI & Software';

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'UAVs & Aerodynamics',
  'CAD & Robotics',
  'Embedded & Hardware',
  'AI & Software',
];

export interface ProjectSpecItem {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  src: string;
  tag: string;
  title: string;
  caption: string;
  metric: string;
}

export interface ProjectRecord {
  id:
    | 'span-morphing-wing'
    | 'esp32-quadcopter'
    | 'nutrition-tracker-pwa'
    | 'embedded-hardware-prototypes'
    | 'engine-predictive-maintenance'
    | 'bubble-catamaran'
    | 'nightfury-uav'
    | 'beluga-uav'
    | 'airfoil-bluntness-cfd'
    | 'rescuehawk';
  code: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  date: string;
  role?: string;
  statusTag: string;
  accent: 'cyan' | 'amber';
  /** Optional path to drop-in GLB model under public/models/<id>.glb */
  modelPath?: string;
  /** Optional preview thumbnail shown directly on the Hangar card */
  previewImage?: string;
  summary: string;
  specs: ProjectSpecItem[];
  tools: string[];
  takeaways: string[];
  viewportHint: string;
  gallery?: ProjectGalleryItem[];
}

/**
 * Ordered with real uploaded CAD (.glb) models first (PRJ-01..PRJ-04),
 * followed by generated procedural 3D models (PRJ-05..PRJ-09).
 */
export const PROJECTS: ProjectRecord[] = [
  // ── Uploaded Real CAD Models (.glb) ─────────────────────────────────────────
  {
    id: 'span-morphing-wing',
    code: 'PRJ-01',
    title: 'Span-Morphing UAV Wing',
    subtitle: 'Final-Year B.Tech Capstone — Telescoping Scissor Linkage',
    category: 'UAVs & Aerodynamics',
    date: 'September – December 2026',
    role: 'Capstone Designer & Prototyper',
    statusTag: 'CAPSTONE',
    accent: 'cyan',
    modelPath: '/models/span-morphing-wing.glb',
    previewImage: '/images/previews/span-morphing-wing.jpg',
    summary:
      'Designed and prototyped a nested span-morphing UAV wing ("small wing inside a big wing") actuated by a 3-stage scissor telescoping linkage.',
    specs: [
      { label: 'Collapsed Span', value: '15 cm' },
      { label: 'Extended Span', value: '20 cm' },
      { label: 'Morphing Travel', value: '+5 cm' },
      { label: 'Mechanism', value: '3-Stage Scissor Linkage' },
      { label: 'Manufacturing', value: 'PLA 3D-Printed + Screw Joints' },
    ],
    tools: ['Autodesk Fusion 360', 'FDM 3D Printing (PLA)', 'Mechanical Fastening'],
    takeaways: [
      'Nested airfoil architecture houses the inner wing cleanly inside the outer main shell.',
      '3-stage scissor linkage converts actuation into synchronized linear span extension (+33%).',
      'Screw-fastened scissor joints simplify assembly, clearance tuning, and prototype iteration.',
    ],
    viewportHint: 'Animated 15 cm → 20 cm scissor telescoping morph cycle',
  },
  {
    id: 'bubble-catamaran',
    code: 'PRJ-02',
    title: 'BUBBLE — Autonomous Water-Surface Cleaning Catamaran',
    subtitle: 'Generative-Designed Marine Debris & Oil Skimmer',
    category: 'CAD & Robotics',
    date: '2024 – April 2026',
    role: 'Lead Designer',
    statusTag: 'LEAD DESIGNER',
    accent: 'amber',
    modelPath: '/models/bubble-catamaran.glb',
    previewImage: '/images/previews/bubble-catamaran.jpg',
    summary:
      'Designed in Autodesk Fusion 360 with generative-designed motor mounts, a perforated 6061 aluminum debris cage, hydrophobic oil-absorbing filter rods, and thrust vectoring.',
    specs: [
      { label: 'Chassis / Cage', value: 'Perforated 6061 Aluminum' },
      { label: 'Motor Mounts', value: 'Generative-Designed (Fusion 360)' },
      { label: 'Filtration', value: 'Hydrophobic Oil-Absorbing Filter Rods' },
      { label: 'Propulsion', value: 'Dual Thrust-Vectoring Units' },
      { label: 'Onboard AI', value: 'NVIDIA Jetson Xavier NX (Vision)' },
    ],
    tools: ['Autodesk Fusion 360', 'Generative Design', 'NVIDIA Jetson Xavier NX', '6061 Aluminum'],
    takeaways: [
      'Twin-hull catamaran geometry creates a central intake channel for solid debris and oil sheen.',
      'Generative-designed motor mounts balance torsional stiffness against mass.',
      'Onboard NVIDIA Jetson Xavier NX supports computer-vision target detection and thrust vectoring.',
    ],
    viewportHint: 'Twin hulls, central Al-6061 cage, hydrophobic rods & Jetson pod',
  },
  {
    id: 'nightfury-uav',
    code: 'PRJ-03',
    title: 'Nightfury — Heavy-Lift Fixed-Wing UAV',
    subtitle: 'Boeing National Aeromodelling Competition — Techkriti, IIT Kanpur (2026)',
    category: 'UAVs & Aerodynamics',
    date: 'February – March 2026',
    role: 'Design Lead',
    statusTag: 'COMPETITION',
    accent: 'cyan',
    modelPath: '/models/nightfury-uav.glb',
    previewImage: '/images/previews/nightfury-uav.jpg',
    summary:
      'Second entry for the Boeing National Aeromodelling Competition at Techkriti, IIT Kanpur (2026): a 1-meter wingspan heavy-lift UAV featuring dual high-lift airfoils and a retractable spherical payload bay.',
    specs: [
      { label: 'Competition', value: 'Boeing National Aeromodelling (2026)' },
      { label: 'Wingspan', value: '1.0 m' },
      { label: 'Airfoils', value: 'Eppler 423 & MH114' },
      { label: 'Core Material', value: 'XPS Foam Core' },
      { label: 'Main Spars', value: 'Hollow Circular Carbon (8 mm OD / 6 mm ID)' },
      { label: 'Payload Bay', value: 'Retractable — 42–54 Spherical Payloads' },
    ],
    tools: ['Autodesk Fusion 360', 'OpenVSP', 'ANSYS Fluent', 'ELRS / EdgeTX'],
    takeaways: [
      'Combines high-lift Eppler 423 and MH114 airfoil sections for low-speed payload carrying.',
      'Hollow 8 mm OD / 6 mm ID carbon spars carry bending loads across the XPS foam wing.',
      'Retractable belly bay accommodates 42–54 spherical payloads with clean drop release.',
      'Follows the 2025 Beluga competition entry with a lighter boom-tail architecture and film-covered weight-reduction cutouts.',
    ],
    viewportHint: '1 m high-lift wing, twin hollow carbon spars & spherical payload bay',
    gallery: [
      {
        src: '/images/builds/nightfury-2026.jpg',
        tag: 'REAL BUILD · 2026',
        title: 'Nightfury Field-Test Airframe',
        caption: 'Top-down photo showing the film-covered wing/tail lightening cutouts, gridded center fuselage bay, black nose electronics housing, and carbon tail boom.',
        metric: 'IIT Kanpur · Boeing Aeromodelling 2026',
      },
    ],
  },
  {
    id: 'rescuehawk',
    code: 'PRJ-04',
    title: 'RescueHAWK — Autonomous SAR UAV',
    subtitle: 'Compact Inverted-Motor Frame for Tight-Space Operations',
    category: 'CAD & Robotics',
    date: '2026',
    role: 'CAD Designer',
    statusTag: 'CAD MODEL',
    accent: 'amber',
    modelPath: '/models/rescuehawk.glb',
    previewImage: '/images/previews/rescuehawk.jpg',
    summary:
      'Ultra-compact quadcopter designed to enter tight, confined spaces, featuring inverted brushless motors that shield the propellers from damage and a chassis with integrated support legs for stable landings.',
    specs: [
      { label: 'Motor Layout', value: 'Inverted (Propeller Protection)' },
      { label: 'Motors', value: 'DYS MR2205-2750kV Brushless' },
      { label: 'Footprint', value: '77.3 × 78.1 × 14.7 mm' },
      { label: 'Landing Gear', value: 'Integrated Chassis Support Legs' },
    ],
    tools: ['Autodesk Fusion 360', 'CAD / STEP Modeling'],
    takeaways: [
      'Inverted motors protect the propellers from impact damage inside confined environments.',
      'Very compact airframe lets the UAV navigate easily into tight spaces.',
      'Chassis is intentionally shaped with integrated support legs to land reliably and protect underside hardware.',
    ],
    viewportHint: 'Inverted-motor airframe with protective support legs',
  },

  // ── Concept 3D Project Builds ───────────────────────────────────────────────
  {
    id: 'beluga-uav',
    code: 'PRJ-05',
    title: 'Beluga — Competition Cargo UAV',
    subtitle: 'Boeing National Aeromodelling Competition — IIT Kanpur (2025)',
    category: 'UAVs & Aerodynamics',
    date: 'March 2025',
    role: 'Designer & Builder',
    statusTag: 'COMPETITION',
    accent: 'cyan',
    previewImage: '/images/previews/beluga-uav.jpg',
    summary:
      'First entry for the Boeing National Aeromodelling Competition at IIT Kanpur (2025) — a faceted white foam-board high-lift cargo airframe with curved winglet endplates, split trailing-edge ailerons, and a conventional swept tail.',
    specs: [
      { label: 'Competition', value: 'Boeing National Aeromodelling (2025)' },
      { label: 'Venue / Date', value: 'IIT Kanpur · March 2025' },
      { label: 'Airframe Build', value: 'Faceted White Foam-Board Fuselage' },
      { label: 'Wing Layout', value: 'High-Mount Straight Wing + Winglets' },
      { label: 'Propulsion', value: 'Nose Tractor Motor (2-Blade Prop)' },
    ],
    tools: ['Foam-Board Fabrication', 'RC Flight Electronics', 'Aeromodelling'],
    takeaways: [
      'First of two consecutive Boeing National Aeromodelling Competition entries at IIT Kanpur (followed by Nightfury in 2026).',
      'Bulbous faceted center fuselage houses internals cleanly while tapering toward a conventional swept empennage.',
      'Curved outboard winglet endplates and split trailing-edge control surfaces improve stability and roll authority.',
    ],
    viewportHint: '3D model reconstructed from the March 2025 IIT Kanpur field photo',
    gallery: [
      {
        src: '/images/builds/beluga-2025.jpg',
        tag: 'REAL BUILD · MAR 2025',
        title: 'Beluga at Kanpur Kalyanpur',
        caption: 'Field photo taken on 28 March 2025 showing the faceted white fuselage, winglet endplates, split trailing-edge surfaces, nose tractor motor, and rear micro tail servo.',
        metric: 'IIT Kanpur · Boeing Aeromodelling 2025',
      },
    ],
  },
  {
    id: 'esp32-quadcopter',
    code: 'PRJ-06',
    title: 'Flight-Controller-Less ESP32 Quadcopter',
    subtitle: 'Direct MCU Stabilization & Custom MOSFET ESCs',
    category: 'Embedded & Hardware',
    date: 'December 2026',
    role: 'Hardware & Control Builder',
    statusTag: 'PROTOTYPE',
    accent: 'amber',
    modelPath: '/models/esp32-quadcopter.glb',
    previewImage: '/images/previews/esp32-quadcopter.jpg',
    summary:
      'Built a custom quadcopter controlled directly by an ESP32 and MPU6050 IMU with no off-the-shelf flight controller.',
    specs: [
      { label: 'Compute / IMU', value: 'ESP32 + MPU6050' },
      { label: 'Propulsion', value: 'Coreless Brushed + Spur Gear Drive' },
      { label: 'Frame', value: 'Black Carbon Rod Frame' },
      { label: 'Motor Drivers', value: 'Custom SI2302 N-Channel MOSFET ESCs' },
      { label: 'Flight Controller', value: 'None (Direct ESP32 Loop)' },
    ],
    tools: ['ESP32', 'MPU6050 IMU', 'SI2302 MOSFETs', 'C/C++', 'Carbon Fiber Rods'],
    takeaways: [
      'Eliminates commercial FC boards by running attitude estimation and motor mixing on ESP32.',
      'Custom low-side ESC stages use SI2302 N-channel MOSFETs driving geared coreless motors.',
      'Lightweight carbon-rod airframe minimizes rotational inertia for responsive micro-quad tuning.',
    ],
    viewportHint: 'Spur-gear coreless motors, carbon rods & center ESP32 PCB',
  },
  {
    id: 'embedded-hardware-prototypes',
    code: 'PRJ-07',
    title: 'Embedded Hardware Prototypes',
    subtitle: 'Three Rapid Field Electronics Builds',
    category: 'Embedded & Hardware',
    date: 'June 2026',
    role: 'Embedded Systems Builder',
    statusTag: 'MULTI-BUILD',
    accent: 'amber',
    modelPath: '/models/embedded-hardware-prototypes.glb',
    previewImage: '/images/previews/embedded-hardware-prototypes.jpg',
    summary:
      'Three compact sensor-and-microcontroller builds: an offline GPS voice announcer, rocket apogee recovery, and ultrasonic fan safety cutoff.',
    specs: [
      { label: 'Auto-Rickshaw Audio', value: 'Offline ESP32 + GPS (Perfboard)' },
      { label: 'Sugar Rocket Recovery', value: 'MPU6050 Apogee + Chute Trigger' },
      { label: 'Fan Safety Cutoff', value: 'HC-SR04 Ultrasonic Auto-Cutoff' },
      { label: 'Assembly', value: 'Perfboard Soldered Modules' },
    ],
    tools: ['ESP32', 'Arduino', 'MPU6050 IMU', 'GPS / GNSS', 'HC-SR04 Ultrasonic'],
    takeaways: [
      'Auto-Rickshaw Audio Module operates fully offline using soldered ESP32 + GPS voice cues.',
      'Sugar Rocket Recovery triggers parachute deployment via MPU6050 apogee detection.',
      'HC-SR04 proximity cutoff adds automated safety shutdown to standard household fans.',
    ],
    viewportHint: 'Tri-module testbench: GPS audio node, rocket bay & ultrasonic array',
  },
  {
    id: 'engine-predictive-maintenance',
    code: 'PRJ-08',
    title: 'Aircraft Engine Predictive Maintenance',
    subtitle: 'LSTM Remaining Useful Life (RUL) & Fault Classifier',
    category: 'AI & Software',
    date: 'May 2026',
    role: 'ML / Data Engineer',
    statusTag: 'AI / ML',
    accent: 'cyan',
    modelPath: '/models/engine-predictive-maintenance.glb',
    previewImage: '/images/previews/engine-predictive-maintenance.jpg',
    summary:
      'Developed a Python TensorFlow/Keras LSTM neural network trained on the NASA C-MAPSS dataset to predict Remaining Useful Life (RUL) and classify faults.',
    specs: [
      { label: 'Dataset', value: 'NASA C-MAPSS Turbofan' },
      { label: 'Architecture', value: 'LSTM Neural Network' },
      { label: 'Objectives', value: 'RUL Prediction & Fault Classification' },
      { label: 'Framework', value: 'Python (TensorFlow / Keras)' },
    ],
    tools: ['Python', 'TensorFlow / Keras', 'pandas', 'scikit-learn'],
    takeaways: [
      'Models multivariate turbofan sensor sequences over operational cycles with LSTM memory.',
      'Combines continuous Remaining Useful Life regression with discrete fault classification.',
      'Built on NASA C-MAPSS benchmarks relevant to condition-based aviation maintenance.',
    ],
    viewportHint: 'Cutaway turbofan rotor stage with animated LSTM diagnostic nodes',
  },
  {
    id: 'airfoil-bluntness-cfd',
    code: 'PRJ-09',
    title: 'Airfoil Leading-Edge Bluntness CFD Study',
    subtitle: 'Boundary Layer Separation & Stall Analysis',
    category: 'UAVs & Aerodynamics',
    date: 'October 2025',
    role: 'CFD Analyst',
    statusTag: 'CFD STUDY',
    accent: 'amber',
    modelPath: '/models/airfoil-bluntness-cfd.glb',
    previewImage: '/images/previews/airfoil-bluntness-cfd.jpg',
    summary:
      'Conducted 2D RANS CFD simulations of a NACA 4412 airfoil in ANSYS Fluent (k-omega SST with Gamma Re Theta transition) across three leading-edge bluntness ratios (r/c = 0.02, 0.04, 0.06) to quantify suction-peak mitigation and stall delay.',
    specs: [
      { label: 'Airfoil / Ratios', value: 'NACA 4412 · r/c = 0.02, 0.04, 0.06' },
      { label: 'Turbulence Model', value: 'k-omega SST + Gamma Re Theta' },
      { label: 'Solver & Scheme', value: 'SIMPLE · 2nd-Order Upwind (< 10⁻⁵)' },
      { label: 'Suction Peak Shift', value: '-7.2 → -5.2 → -3.3 × 10³ Pa (-54%)' },
      { label: 'Stall AOA (CFD)', value: '14.5° → 15.5° → 16.5° (+2.0°)' },
    ],
    tools: ['ANSYS Fluent', 'ANSYS DesignModeler', 'OpenVSP', 'ParaView'],
    takeaways: [
      'Increasing r/c from 0.02 to 0.06 cuts the leading-edge suction peak by 54% (-7.2 to -3.3 × 10³ Pa), softening the adverse pressure gradient.',
      'Delays stall by +2.0° across both CFD (14.5° → 16.5°) and validation data (14.8° → 16.8°), boosting Cl_max from 1.53 to 1.61.',
      'Hybrid C-type structured/unstructured mesh extended ~50 chord lengths radially; converged under 700 iterations with residuals below 10⁻⁵.',
    ],
    viewportHint: 'Extruded cambered airfoil profile with animated boundary-layer streamlines',
    gallery: [
      {
        src: '/images/cfd/naca4412-rc-002-velocity.jpg',
        tag: 'r/c = 0.02 · SHARP BASELINE',
        title: 'Concentrated Suction Peak',
        caption: 'Tight acceleration spike right at the sharp nose creates the steepest adverse pressure gradient and earliest stall.',
        metric: 'Peak -7.2 kPa · Stall 14.5° (CFD) / 14.8°',
      },
      {
        src: '/images/cfd/naca4412-rc-004-velocity.jpg',
        tag: 'r/c = 0.04 · MEDIUM BLUNTNESS',
        title: 'Mitigated Velocity Gradient',
        caption: 'Fuller nose radius distributes flow acceleration over a wider arc, reducing suction peak intensity by 27%.',
        metric: 'Peak -5.2 kPa (-27%) · Stall 15.5° / 15.8°',
      },
      {
        src: '/images/cfd/naca4412-rc-006-velocity.jpg',
        tag: 'r/c = 0.06 · BLUNT OPTIMAL',
        title: 'Broadest Attached Flow Margin',
        caption: 'Rounded leading edge yields a 54% lower suction peak, delaying stall by a full +2.0° and raising Cl_max to 1.61.',
        metric: 'Peak -3.3 kPa (-54%) · Stall 16.5° / 16.8°',
      },
    ],
  },
  {
    id: 'nutrition-tracker-pwa',
    code: 'PRJ-10',
    title: 'Nutrition Tracker Progressive Web App',
    subtitle: 'Barcode-Driven Macro Tracker on GitHub Pages',
    category: 'AI & Software',
    date: 'August 2026',
    role: 'Full-Stack Web Builder',
    statusTag: 'DEPLOYED',
    accent: 'cyan',
    modelPath: '/models/nutrition-tracker-pwa.glb',
    previewImage: '/images/previews/nutrition-tracker-pwa.jpg',
    summary:
      'Built and deployed a daily calorie, protein, fat, and fiber tracker on GitHub Pages with live camera barcode scanning.',
    specs: [
      { label: 'Tracked Metrics', value: 'Calories, Protein, Fat, Fiber' },
      { label: 'Barcode Scanner', value: 'html5-qrcode (Camera)' },
      { label: 'Data Source', value: 'Open Food Facts API' },
      { label: 'Hosting', value: 'GitHub Pages (PWA)' },
    ],
    tools: ['HTML/CSS/JavaScript', 'html5-qrcode', 'Open Food Facts API', 'GitHub Pages'],
    takeaways: [
      'Camera-based barcode lookup removes manual nutrition entry friction during daily logging.',
      'Structured as a Progressive Web App deployed cleanly as a static GitHub Pages build.',
      'Connects directly to Open Food Facts API for real-time macronutrient retrieval.',
    ],
    viewportHint: 'Interactive mobile PWA shell with holographic macro telemetry rings',
  },
];
