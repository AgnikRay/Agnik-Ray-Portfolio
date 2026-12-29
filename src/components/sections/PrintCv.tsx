/**
 * Single-page ATS-friendly CV rendered under `@media print`,
 * matching Agnik Ray's uploaded resume layout and content verbatim.
 */
export function PrintCv() {
  return (
    <article className="print-only bg-white font-sans text-[8.35pt] leading-[1.28] text-[#1a1a1a]">
      {/* Header */}
      <header className="pb-2">
        <h1 className="text-[21pt] font-bold leading-none tracking-tight text-[#1e40af]">
          Agnik Ray
        </h1>
        <div className="mt-1.5 flex items-baseline justify-between gap-4 text-[8.2pt]">
          <p>
            <span className="font-semibold text-[#111827]">LinkedIn:</span>{' '}
            <a
              href="https://www.linkedin.com/in/agnikray/"
              className="text-[#1d4ed8] underline"
            >
              https://www.linkedin.com/in/agnikray/
            </a>
          </p>
          <p className="text-right">
            <span className="font-semibold text-[#111827]">Email:</span>{' '}
            <a href="mailto:agnikray01@gmail.com" className="text-[#1d4ed8] underline">
              agnikray01@gmail.com
            </a>
          </p>
        </div>
        <div className="mt-0.5 flex items-baseline justify-between gap-4 text-[8.2pt]">
          <p>
            <span className="font-semibold text-[#111827]">Phone:</span>{' '}
            <span className="text-[#1f2937]">+91-9433327770</span>
          </p>
          <p className="text-right text-[#1f2937]">
            Greater Kolkata / Phagwara (LPU), India
          </p>
        </div>
      </header>

      {/* SKILLS */}
      <section className="mt-1.5">
        <h2 className="border-b border-[#1e40af]/70 pb-0.5 text-[8.8pt] font-bold uppercase tracking-[0.04em] text-[#1e40af]">
          Skills
        </h2>
        <ul className="mt-1 list-disc space-y-0.5 pl-4">
          <li>
            <span className="font-bold text-[#111827]">CAD &amp; Design:</span>{' '}
            Autodesk Fusion 360, CATIA V5, SOLIDWORKS, Creo, AutoCAD, OpenVSP, CHITUBOX Pro, Generative Design, DFM.
          </li>
          <li>
            <span className="font-bold text-[#111827]">CAE &amp; Simulation:</span>{' '}
            ANSYS Fluent (k-omega SST), ANSYS Mechanical, DesignModeler, OpenFOAM, ParaView, COMSOL, FEA, CFD.
          </li>
          <li>
            <span className="font-bold text-[#111827]">Composites &amp; Mfg:</span>{' '}
            HEXCEL Carbon 801 Prepregs, Vacuum Bagging &amp; Curing, Ply-Drop (ILSS), Ultrasonic NDT, FDM &amp; Resin 3D Printing.
          </li>
          <li>
            <span className="font-bold text-[#111827]">Coding &amp; Hardware:</span>{' '}
            Python (TensorFlow/Keras, scikit-learn, pandas), C/C++, MATLAB, Simulink, ESP32, Arduino, MPU6050, Jetson Xavier NX.
          </li>
          <li>
            <span className="font-bold text-[#111827]">Avionics &amp; Core:</span>{' '}
            Aircraft Design, Aerodynamics, CAD Modeling, Telemetry, RTK-GNSS/GPS, ExpressLRS (ELRS), EdgeTX, PID Control.
          </li>
        </ul>
      </section>

      {/* INTERNSHIP EXPERIENCE */}
      <section className="mt-2.5">
        <h2 className="border-b border-[#1e40af]/70 pb-0.5 text-[8.8pt] font-bold uppercase tracking-[0.04em] text-[#1e40af]">
          Internship Experience
        </h2>
        <div className="mt-1">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-bold text-[#1e40af]">
              Intern, Aerospace Composites Division (ACD) | Hindustan Aeronautics Limited (HAL)
            </p>
            <span className="shrink-0 italic text-[#374151]">16 Jun 2025 – 12 Jul 2025</span>
          </div>
          <ul className="mt-0.5 list-disc space-y-0.5 pl-4">
            <li>
              Learned composite manufacturing workflows across Advanced Light Helicopter (ALH)
              structures—including <span className="font-semibold">Main Rotor Blade (MRB)</span>,{' '}
              <span className="font-semibold">Tail Rotor Blade (TRB)</span>, hub plate, and fuel
              tanks—covering prepreg layup, vacuum bagging, curing cycles, and the{' '}
              <span className="font-semibold">ultrasonic NDT testing facility</span> (Bengaluru;
              Cert: HC/ACD-HR/CERT/2025/571, rated “Very Good”).
            </li>
            <li>
              Researched <span className="font-semibold">ply-drop geometries</span> in{' '}
              <span className="font-semibold">18-layer HEXCEL Carbon 801</span> prepreg laminates
              (16 butt-joined + 2 covering layers, 100 mm spacing), comparing basic butt-joint,
              wedge-shaped (10×20 mm, 45°), and square-cut (10 mm) configurations on{' '}
              <span className="font-semibold">interlaminar shear strength (ILSS)</span> and
              flexural/tensile strength.
            </li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mt-2.5">
        <h2 className="border-b border-[#1e40af]/70 pb-0.5 text-[8.8pt] font-bold uppercase tracking-[0.04em] text-[#1e40af]">
          Projects
        </h2>
        <div className="mt-1 space-y-1.5">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[#1e40af]">
                <span className="font-bold">Span-Morphing UAV Wing | Final-Year B.Tech Capstone</span>{' '}
                <span className="italic text-[#374151]">(Built)</span>
              </p>
              <span className="shrink-0 italic text-[#374151]">Sep 2026 – Dec 2026</span>
            </div>
            <ul className="mt-0.5 list-disc pl-4">
              <li>
                Designed and 3D-printed (PLA) a nested span-morphing wing expanding from{' '}
                <span className="font-semibold">15 cm collapsed to 20 cm extended</span> (+5 cm
                morphing span), actuated by a{' '}
                <span className="font-semibold">3-stage scissor telescoping linkage</span> with
                screw-fastened scissor joints.
              </li>
            </ul>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[#1e40af]">
                <span className="font-bold">NIGHTFURY | Heavy-Lift UAV (Techkriti, IIT Kanpur) | Design Lead</span>{' '}
                <span className="italic text-[#374151]">(Built / Competition)</span>
              </p>
              <span className="shrink-0 italic text-[#374151]">Feb 2026 – Mar 2026</span>
            </div>
            <ul className="mt-0.5 list-disc space-y-0.5 pl-4">
              <li>
                Led design of a <span className="font-semibold">1 m wingspan</span> heavy-lift
                fixed-wing UAV featuring Eppler 423 &amp; MH114 airfoils, XPS foam core, hollow
                circular carbon fiber spars (8 mm OD / 6 mm ID), and a retractable payload bay for{' '}
                <span className="font-semibold">42–54 spherical payloads</span>.
              </li>
              <li>
                Coordinated airframe CAD modeling in Fusion 360, fabrication, and assembly; also
                contributed to the separate 2nd-year Techkriti competition aircraft Beluga (2025).
              </li>
            </ul>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[#1e40af]">
                <span className="font-bold">Flight-Controller-Less ESP32 Quadcopter</span>{' '}
                <span className="italic text-[#374151]">(Built)</span>
              </p>
              <span className="shrink-0 italic text-[#374151]">Dec 2026</span>
            </div>
            <ul className="mt-0.5 list-disc pl-4">
              <li>
                Built a custom quadcopter stabilized directly by an{' '}
                <span className="font-semibold">ESP32 + MPU6050 IMU</span> (no off-the-shelf flight
                controller), integrating coreless brushed motors, spur gear drive, black carbon rod
                frame, and custom <span className="font-semibold">SI2302 N-channel MOSFET ESCs</span>.
              </li>
            </ul>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[#1e40af]">
                <span className="font-bold">Airfoil Leading-Edge Bluntness CFD Study | ANSYS Fluent &amp; OpenVSP</span>{' '}
                <span className="italic text-[#374151]">(Simulation)</span>
              </p>
              <span className="shrink-0 italic text-[#374151]">Oct 2025</span>
            </div>
            <ul className="mt-0.5 list-disc pl-4">
              <li>
                Analyzed leading-edge bluntness radius effects on boundary-layer separation and stall
                behavior across <span className="font-semibold">NACA 2412 and MH114</span> airfoils
                using <span className="font-semibold">ANSYS Fluent (k-omega SST)</span> and OpenVSP.
              </li>
            </ul>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[#1e40af]">
                <span className="font-bold">Autonomous Water-Surface Cleaning Catamaran (BUBBLE) | Lead Designer</span>{' '}
                <span className="italic text-[#374151]">(Design-Complete)</span>
              </p>
              <span className="shrink-0 italic text-[#374151]">2024 – Apr 2026</span>
            </div>
            <ul className="mt-0.5 list-disc pl-4">
              <li>
                Completed ready-to-prototype Fusion 360 CAD &amp; BOM package (not yet physically
                built): generative-designed motor mounts, perforated{' '}
                <span className="font-semibold">6061 aluminum</span> debris cage, hydrophobic
                oil-absorbing filter rods, thrust vectoring, and{' '}
                <span className="font-semibold">NVIDIA Jetson Xavier NX</span> vision architecture.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section className="mt-2.5">
        <h2 className="border-b border-[#1e40af]/70 pb-0.5 text-[8.8pt] font-bold uppercase tracking-[0.04em] text-[#1e40af]">
          Publications
        </h2>
        <ul className="mt-1 list-disc pl-4">
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                “Green Initiatives in Aerospace Industry,” Book Chapter in{' '}
                <span className="italic">Ecological, Innovation for Green Environment (Volume II)</span>,
                Kripa Drishti Publications (KDP),{' '}
                <span className="font-semibold">ISBN: 978-81-968830-8-9</span> – Certificate of
                Publication.
              </span>
              <span className="shrink-0 italic text-[#374151]">Jan 2024</span>
            </div>
          </li>
        </ul>
      </section>

      {/* CERTIFICATIONS */}
      <section className="mt-2.5">
        <h2 className="border-b border-[#1e40af]/70 pb-0.5 text-[8.8pt] font-bold uppercase tracking-[0.04em] text-[#1e40af]">
          Certifications
        </h2>
        <ul className="mt-1 list-disc space-y-0.5 pl-4">
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Introduction to AI and Machine Learning – <span className="italic">LearnKartS, Coursera</span>{' '}
                (ID: 1R5Y8SWJIT2P)
              </span>
              <span className="shrink-0 italic text-[#374151]">Feb 2026</span>
            </div>
          </li>
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Aircraft Design (12-week, 58%, 324 certified) –{' '}
                <span className="italic">NPTEL, IIT Kanpur</span> (ID: NPTEL25AE02S347500292)
              </span>
              <span className="shrink-0 italic text-[#374151]">Apr 2025</span>
            </div>
          </li>
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Introduction to Modeling and Design for Manufacturing (14h) –{' '}
                <span className="italic">Autodesk</span>
              </span>
              <span className="shrink-0 italic text-[#374151]">Aug 2024</span>
            </div>
          </li>
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Aditya L1: India’s First Space-Based Observatory –{' '}
                <span className="italic">IIRS, ISRO</span> (ID: 66467501dc27a16c65945128ae4f3510)
              </span>
              <span className="shrink-0 italic text-[#374151]">Apr 2024</span>
            </div>
          </li>
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                3-D Model Creation with Autodesk Fusion 360 –{' '}
                <span className="italic">Coursera / Autodesk</span> (ID: MT7DGM8MQL7F)
              </span>
              <span className="shrink-0 italic text-[#374151]">Feb 2024</span>
            </div>
          </li>
        </ul>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="mt-2.5">
        <h2 className="border-b border-[#1e40af]/70 pb-0.5 text-[8.8pt] font-bold uppercase tracking-[0.04em] text-[#1e40af]">
          Achievements
        </h2>
        <ul className="mt-1 list-disc space-y-0.5 pl-4">
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Qualified 1st Round / Participant in{' '}
                <span className="font-semibold">Boeing National Aeromodelling Competition</span>, IIT
                Kanpur (Team Leader)
              </span>
              <span className="shrink-0 italic text-[#374151]">Mar 2026</span>
            </div>
          </li>
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Secured <span className="font-semibold">2nd Position</span> (1st Runner-Up) in{' '}
                <span className="font-semibold">CADVENTURE / PECFEST 2025</span>, PEC Chandigarh
                (SAE PEC)
              </span>
              <span className="shrink-0 italic text-[#374151]">Nov 2025</span>
            </div>
          </li>
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Participant in <span className="font-semibold">AAKRUTI Innovation Competition 2025</span>,
                Dassault Systèmes (SOLIDWORKS)
              </span>
              <span className="shrink-0 italic text-[#374151]">2025</span>
            </div>
          </li>
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Secured <span className="font-semibold">1st Prize</span> in{' '}
                <span className="font-semibold">CADvergence (ADVITIYA’25)</span>, IIT Ropar (45-min
                CAD speed-modeling; CAD Model)
              </span>
              <span className="shrink-0 italic text-[#374151]">Feb 2025</span>
            </div>
          </li>
          <li>
            <div className="flex items-baseline justify-between gap-4">
              <span>
                Final Round Qualifier in <span className="font-semibold">India Design Week 2024</span>{' '}
                – Autodesk &amp; ICT Academy, Chennai (ID: IDW24-6685-294)
              </span>
              <span className="shrink-0 italic text-[#374151]">Jul 2024</span>
            </div>
          </li>
        </ul>
      </section>

      {/* EDUCATION */}
      <section className="mt-2.5">
        <h2 className="border-b border-[#1e40af]/70 pb-0.5 text-[8.8pt] font-bold uppercase tracking-[0.04em] text-[#1e40af]">
          Education
        </h2>
        <div className="mt-1 space-y-1">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-bold text-[#1e40af]">Lovely Professional University</p>
              <span className="shrink-0 text-[#1f2937]">Punjab, India</span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="italic text-[#1f2937]">
                Bachelor of Technology (B.Tech) – Aerospace Engineering;{' '}
                <span className="font-semibold not-italic">CGPA: 8.11</span>
              </p>
              <span className="shrink-0 italic text-[#374151]">Aug 2023 – Aug 2027 (Expected)</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-bold text-[#1e40af]">Singur Mahamaya High School</p>
              <span className="shrink-0 text-[#1f2937]">Singur, Hooghly, West Bengal</span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="italic text-[#1f2937]">
                Higher Secondary (Class XII);{' '}
                <span className="font-semibold not-italic">Percentage: 86.8%</span>
              </p>
              <span className="shrink-0 italic text-[#374151]">Apr 2020 – Mar 2022</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-bold text-[#1e40af]">The Starland English Medium School</p>
              <span className="shrink-0 text-[#1f2937]">Singur, Hooghly, West Bengal</span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="italic text-[#1f2937]">
                Secondary (Class X);{' '}
                <span className="font-semibold not-italic">Percentage: 90%</span>
              </p>
              <span className="shrink-0 italic text-[#374151]">Apr 2018 – Mar 2020</span>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
