import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createBelugaFuselageGeometry(): THREE.ExtrudeGeometry {
  // Side profile directly traced from the March 2025 Beluga competition build photo:
  // nose at -X, bulbous raised mid-fuselage saddle, sharp triangular taper toward tail at +X.
  const shape = new THREE.Shape();
  shape.moveTo(-1.62, -0.14); // motor firewall bottom
  shape.lineTo(-1.62, 0.04);  // motor firewall top
  shape.lineTo(-1.12, 0.28);  // chamfered nose upper slope
  shape.lineTo(-0.78, 0.34);  // nose-to-cockpit shoulder
  shape.lineTo(-0.56, 0.42);  // raised wing-saddle front
  shape.lineTo(0.28, 0.42);   // raised wing-saddle rear
  shape.lineTo(0.42, 0.35);   // aft cargo shoulder
  shape.lineTo(1.36, -0.02);  // sharp downward aft taper
  shape.lineTo(1.62, -0.04);  // tailpost top
  shape.lineTo(1.62, -0.18);  // tailpost bottom
  shape.lineTo(0.42, -0.26);  // rear belly corner
  shape.lineTo(-0.84, -0.34); // main belly flat
  shape.lineTo(-1.26, -0.28); // lower nose bevel
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.56,
    bevelEnabled: true,
    bevelSize: 0.022,
    bevelThickness: 0.025,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.28);
  geo.computeVertexNormals();
  return geo;
}

function createFlatBottomAirfoilShape(chord = 0.72, thickness = 0.145): THREE.Shape {
  const s = new THREE.Shape();
  const n = 20;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = -0.34 + t * chord;
    const yt =
      5 *
      thickness *
      chord *
      (0.2969 * Math.sqrt(t) -
        0.126 * t -
        0.3516 * t ** 2 +
        0.2843 * t ** 3 -
        0.1015 * t ** 4);
    const yc = 0.045 * chord * Math.sin(Math.PI * t);
    const y = yc + yt;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  for (let i = n; i >= 0; i--) {
    const t = i / n;
    const x = -0.34 + t * chord;
    const yt =
      5 *
      thickness *
      chord *
      (0.2969 * Math.sqrt(t) -
        0.126 * t -
        0.3516 * t ** 2 +
        0.2843 * t ** 3 -
        0.1015 * t ** 4);
    const yc = 0.045 * chord * Math.sin(Math.PI * t);
    const y = Math.max(-0.028, yc - yt * 0.35);
    s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

function createWingletGeometry(): THREE.ExtrudeGeometry {
  // Distinctive curved leading edge / swept-back triangular winglet endplates visible on Beluga
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, -0.02);
  shape.quadraticCurveTo(-0.26, 0.24, 0.18, 0.28);
  shape.quadraticCurveTo(0.46, 0.29, 0.64, 0.22);
  shape.lineTo(0.44, -0.03);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.024,
    bevelEnabled: true,
    bevelSize: 0.005,
    bevelThickness: 0.005,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -0.012);
  geo.computeVertexNormals();
  return geo;
}

function createVerticalFinGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0.0, 0.0);
  shape.lineTo(0.24, 0.72);
  shape.lineTo(0.76, 0.72);
  shape.lineTo(0.68, 0.0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelSize: 0.006,
    bevelThickness: 0.006,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -0.015);
  geo.computeVertexNormals();
  return geo;
}

function createHorizontalStabGeometry(): THREE.ExtrudeGeometry {
  // Swept horizontal stabilizer lying flat in XZ plane (created in XY then rotated -PI/2 around X)
  const shape = new THREE.Shape();
  shape.moveTo(-0.32, -0.06);
  shape.lineTo(0.05, -0.78);
  shape.lineTo(0.42, -0.78);
  shape.lineTo(0.36, 0.06);
  shape.lineTo(0.42, 0.78);
  shape.lineTo(0.05, 0.78);
  shape.lineTo(-0.32, 0.06);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelSize: 0.005,
    bevelThickness: 0.005,
    bevelSegments: 1,
  });
  geo.rotateX(Math.PI / 2);
  geo.translate(0, 0.014, 0);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Beluga — IIT Kanpur Boeing National Aeromodelling Competition (March 2025)
 * Faceted white foam-board high-lift cargo UAV modeled directly from the flight-test build photo.
 */
export function BelugaUavMesh() {
  const propRef = useRef<THREE.Group>(null);
  const aircraftRef = useRef<THREE.Group>(null);

  const fuselageGeo = useMemo(() => createBelugaFuselageGeometry(), []);
  const wingGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(createFlatBottomAirfoilShape(0.7, 0.145), {
      depth: 3.16,
      bevelEnabled: true,
      bevelSize: 0.01,
      bevelThickness: 0.01,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -1.58);
    geo.computeVertexNormals();
    return geo;
  }, []);
  const wingletGeo = useMemo(() => createWingletGeometry(), []);
  const vFinGeo = useMemo(() => createVerticalFinGeometry(), []);
  const hStabGeo = useMemo(() => createHorizontalStabGeometry(), []);

  useFrame((state, delta) => {
    if (propRef.current) {
      propRef.current.rotation.x += delta * 26;
    }
    if (aircraftRef.current) {
      aircraftRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.1) * 0.05;
    }
  });

  const foamWhite = '#e4e7ec';
  const foamControl = '#d6dbe2';
  const seamGrey = '#747c87';
  const darkCarbon = '#22262d';

  return (
    <group ref={aircraftRef} rotation={[0.04, 2.42, 0.0]} scale={[1.06, 1.06, 1.06]}>
      {/* Faceted bulbous white foam-board fuselage */}
      <mesh geometry={fuselageGeo}>
        <meshStandardMaterial color={foamWhite} roughness={0.62} metalness={0.04} />
      </mesh>

      {/* Nose taper block (visual narrow front fairing into motor mount) */}
      <mesh position={[-1.42, -0.05, 0]}>
        <boxGeometry args={[0.42, 0.24, 0.34]} />
        <meshStandardMaterial color={foamWhite} roughness={0.65} metalness={0.04} />
      </mesh>

      {/* Foam-board tape panel seam accents matching the real build */}
      {[-0.82, 0.34].map((x) => (
        <mesh key={x} position={[x, 0.04, 0]}>
          <boxGeometry args={[0.014, 0.72, 0.618]} />
          <meshStandardMaterial color={seamGrey} roughness={0.75} metalness={0.05} />
        </mesh>
      ))}
      {/* Mid-fuselage subtle airflow grille strip visible on nose flank */}
      {[-0.312, 0.312].map((z) => (
        <mesh key={z} position={[-0.78, 0.0, z]}>
          <boxGeometry args={[0.14, 0.42, 0.008]} />
          <meshStandardMaterial color="#8f97a3" roughness={0.8} metalness={0.12} />
        </mesh>
      ))}

      {/* High-mounted straight rectangular main wing */}
      <group position={[-0.12, 0.33, 0]}>
        <mesh geometry={wingGeo}>
          <meshStandardMaterial color={foamWhite} roughness={0.58} metalness={0.04} />
        </mesh>

        {/* Wing root tape seams */}
        {[-0.31, 0.31].map((z) => (
          <mesh key={z} position={[0.02, 0.06, z]}>
            <boxGeometry args={[0.72, 0.125, 0.014]} />
            <meshStandardMaterial color={seamGrey} roughness={0.75} metalness={0.05} />
          </mesh>
        ))}

        {/* Split trailing-edge ailerons / flaps (slightly deflected like in the photo) */}
        {[-1, 1].map((side) => (
          <group key={side}>
            {/* Outboard aileron */}
            <mesh position={[0.42, 0.0, side * 1.12]} rotation={[0, 0, -0.14]}>
              <boxGeometry args={[0.18, 0.026, 0.84]} />
              <meshStandardMaterial color={foamControl} roughness={0.62} metalness={0.04} />
            </mesh>
            {/* Dark hinge line gap */}
            <mesh position={[0.355, 0.016, side * 1.12]}>
              <boxGeometry args={[0.014, 0.018, 0.85]} />
              <meshStandardMaterial color="#58606b" roughness={0.9} />
            </mesh>
            {/* Control horn */}
            <mesh position={[0.44, 0.036, side * 0.92]}>
              <boxGeometry args={[0.04, 0.045, 0.014]} />
              <meshStandardMaterial color={darkCarbon} roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* Swept curved winglet endplates on both wingtips */}
        <mesh geometry={wingletGeo} position={[0, -0.02, 1.59]}>
          <meshStandardMaterial color={foamWhite} roughness={0.58} metalness={0.04} />
        </mesh>
        <mesh geometry={wingletGeo} position={[0, -0.02, -1.59]}>
          <meshStandardMaterial color={foamWhite} roughness={0.58} metalness={0.04} />
        </mesh>
      </group>

      {/* Swept Horizontal Stabilizer & Elevator */}
      <group position={[1.48, -0.06, 0]}>
        <mesh geometry={hStabGeo}>
          <meshStandardMaterial color={foamWhite} roughness={0.6} metalness={0.04} />
        </mesh>
        {/* Elevator hinge seam & horn */}
        <mesh position={[0.18, 0.028, 0]}>
          <boxGeometry args={[0.014, 0.014, 1.52]} />
          <meshStandardMaterial color={seamGrey} roughness={0.8} />
        </mesh>
        <mesh position={[0.26, 0.045, 0.42]}>
          <boxGeometry args={[0.038, 0.04, 0.014]} />
          <meshStandardMaterial color={darkCarbon} roughness={0.5} />
        </mesh>
      </group>

      {/* Swept Vertical Stabilizer & Rudder */}
      <group position={[1.18, -0.05, 0]}>
        <mesh geometry={vFinGeo}>
          <meshStandardMaterial color={foamWhite} roughness={0.6} metalness={0.04} />
        </mesh>
        {/* Rudder hinge seam */}
        <mesh position={[0.48, 0.36, 0]}>
          <boxGeometry args={[0.014, 0.69, 0.044]} />
          <meshStandardMaterial color={seamGrey} roughness={0.8} />
        </mesh>
        {/* Rudder horn */}
        <mesh position={[0.56, 0.19, 0.03]}>
          <boxGeometry args={[0.042, 0.014, 0.04]} />
          <meshStandardMaterial color={darkCarbon} roughness={0.5} />
        </mesh>
      </group>

      {/* Side-mounted micro tail servo visible near rear fuselage */}
      {[-1, 1].map((side) => (
        <group key={side} position={[1.18, -0.05, side * 0.25]}>
          <mesh>
            <boxGeometry args={[0.1, 0.06, 0.048]} />
            <meshStandardMaterial color="#1f242c" roughness={0.5} metalness={0.2} />
          </mesh>
          <mesh position={[0.0, 0.0, side * 0.026]}>
            <boxGeometry args={[0.075, 0.028, 0.008]} />
            <meshStandardMaterial color="#d94432" roughness={0.45} />
          </mesh>
        </group>
      ))}

      {/* Nose brushless tractor motor, red anodized collar, & spinning 2-blade prop */}
      <group position={[-1.65, -0.05, 0]}>
        {/* Motor bell */}
        <mesh position={[-0.04, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.068, 0.072, 0.07, 20]} />
          <meshStandardMaterial color="#2a303a" metalness={0.8} roughness={0.28} />
        </mesh>
        {/* Red anodized backplate ring matching the photo */}
        <mesh position={[-0.078, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.074, 0.074, 0.018, 20]} />
          <meshStandardMaterial color="#e04832" metalness={0.62} roughness={0.3} />
        </mesh>

        {/* Subtle prop blur ring */}
        <mesh position={[-0.1, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <ringGeometry args={[0.07, 0.44, 40]} />
          <meshBasicMaterial
            color="#e5dcd0"
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Spinning hub + 2 blades */}
        <group ref={propRef} position={[-0.1, 0, 0]}>
          <mesh position={[-0.02, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.048, 0.085, 20]} />
            <meshStandardMaterial color="#d4b886" metalness={0.82} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0.22, 0]} rotation={[0.24, 0, 0]}>
            <boxGeometry args={[0.012, 0.4, 0.05]} />
            <meshStandardMaterial color={darkCarbon} metalness={0.45} roughness={0.38} />
          </mesh>
          <mesh position={[0, -0.22, 0]} rotation={[-0.24, 0, 0]}>
            <boxGeometry args={[0.012, 0.4, 0.05]} />
            <meshStandardMaterial color={darkCarbon} metalness={0.45} roughness={0.38} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
