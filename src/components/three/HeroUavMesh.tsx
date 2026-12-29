import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroUavMeshProps {
  wireframe: boolean;
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
}

function createAirfoilShape(chord: number, thickness: number, camber = 0.04): THREE.Shape {
  const shape = new THREE.Shape();
  const steps = 28;
  // Upper surface
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = (t - 0.35) * chord;
    const yt =
      5 *
      thickness *
      chord *
      (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1015 * t ** 4);
    const yc = camber * chord * Math.sin(Math.PI * t);
    if (i === 0) shape.moveTo(x, yc + yt);
    else shape.lineTo(x, yc + yt);
  }
  // Lower surface
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    const x = (t - 0.35) * chord;
    const yt =
      5 *
      thickness *
      chord *
      (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1015 * t ** 4);
    const yc = camber * chord * Math.sin(Math.PI * t);
    shape.lineTo(x, yc - yt);
  }
  shape.closePath();
  return shape;
}

/**
 * Sleek procedural fixed-wing composite UAV centerpiece with twin booms, high-aspect airfoil wing,
 * winglets, carbon spars, and rotating pusher propeller.
 */
export function HeroUavMesh({ wireframe, pointerOffset }: HeroUavMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const propRef = useRef<THREE.Group>(null);

  const wingGeo = useMemo(() => {
    const shape = createAirfoilShape(1.15, 0.13, 0.045);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 5.4,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.02,
      bevelSegments: 2,
      steps: 1,
    });
    geo.translate(0, 0, -2.7);
    return geo;
  }, []);

  const hTailGeo = useMemo(() => {
    const shape = createAirfoilShape(0.48, 0.1, 0.01);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.9,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.01,
      bevelSegments: 1,
    });
    geo.translate(0, 0, -0.95);
    return geo;
  }, []);

  const vTailGeo = useMemo(() => {
    const shape = createAirfoilShape(0.46, 0.09, 0.0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.68,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.01,
      bevelSegments: 1,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  const fuselagePoints = useMemo(() => {
    return [
      new THREE.Vector2(0.01, -1.65),
      new THREE.Vector2(0.14, -1.45),
      new THREE.Vector2(0.24, -0.95),
      new THREE.Vector2(0.27, -0.25),
      new THREE.Vector2(0.23, 0.55),
      new THREE.Vector2(0.15, 1.05),
      new THREE.Vector2(0.07, 1.28),
      new THREE.Vector2(0.02, 1.32),
    ];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (propRef.current) {
      propRef.current.rotation.x += delta * 26;
    }
    if (groupRef.current) {
      // Smooth subtle pitch/roll reaction to pointer + gentle aerodynamic hover
      const targetPitch = pointerOffset.current.y * 0.14 + Math.sin(t * 0.85) * 0.03;
      const targetRoll = -pointerOffset.current.x * 0.22 + Math.cos(t * 0.65) * 0.04;
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetPitch, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRoll, 0.06);
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }
  });

  const bodyColor = wireframe ? '#ff5c28' : '#323842';
  const accentColor = wireframe ? '#d4b886' : '#ff5c28';
  const wingColor = wireframe ? '#d6d1c6' : '#58606d';

  return (
    <group ref={groupRef} rotation={[0.04, -0.22, 0.04]}>
      {/* Main Fuselage Pod (nose facing -X so airflow goes -X to +X) */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <latheGeometry args={[fuselagePoints, 28]} />
        <meshStandardMaterial
          color={bodyColor}
          metalness={0.68}
          roughness={0.28}
          wireframe={wireframe}
        />
      </mesh>

      {/* Canopy Glass / Sensor Dome */}
      <mesh position={[-0.62, 0.14, 0]} scale={[1.8, 0.72, 0.92]}>
        <sphereGeometry args={[0.2, 20, 16]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={wireframe ? 0.35 : 0.22}
          metalness={0.9}
          roughness={0.12}
          transparent
          opacity={wireframe ? 0.8 : 0.72}
          wireframe={wireframe}
        />
      </mesh>

      {/* Main High-Aspect Airfoil Wing */}
      <mesh geometry={wingGeo} position={[-0.08, 0.16, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          color={wingColor}
          metalness={0.55}
          roughness={0.34}
          wireframe={wireframe}
        />
      </mesh>

      {/* Leading-Edge Cyan Telemetry Strip */}
      <mesh position={[-0.49, 0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 5.4, 12]} />
        <meshBasicMaterial color={accentColor} />
      </mesh>

      {/* Internal Carbon Main Spar Hint (visible clearly in wireframe) */}
      <mesh position={[-0.06, 0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.038, 0.038, 5.36, 12]} />
        <meshStandardMaterial
          color="#d4b886"
          emissive="#d4b886"
          emissiveIntensity={wireframe ? 0.35 : 0.08}
          metalness={0.8}
          roughness={0.25}
          wireframe={wireframe}
        />
      </mesh>

      {/* Left & Right Winglets */}
      {[-2.73, 2.73].map((zPos, i) => (
        <mesh
          key={i}
          geometry={vTailGeo}
          position={[0.12, 0.18, zPos]}
          rotation={[zPos > 0 ? 0.24 : -0.24, 0, -0.18]}
          scale={[0.85, 0.78, 0.75]}
        >
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.22}
            metalness={0.65}
            roughness={0.25}
            wireframe={wireframe}
          />
        </mesh>
      ))}

      {/* Twin Tail Booms */}
      {[-0.92, 0.92].map((zPos, i) => (
        <group key={i}>
          <mesh position={[1.15, 0.1, zPos]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.034, 0.044, 2.55, 16]} />
            <meshStandardMaterial
              color="#263548"
              metalness={0.8}
              roughness={0.28}
              wireframe={wireframe}
            />
          </mesh>
          {/* Twin Vertical Stabilizers */}
          <mesh geometry={vTailGeo} position={[2.22, 0.12, zPos]}>
            <meshStandardMaterial
              color={wingColor}
              metalness={0.55}
              roughness={0.35}
              wireframe={wireframe}
            />
          </mesh>
        </group>
      ))}

      {/* Horizontal Tailplane */}
      <mesh geometry={hTailGeo} position={[2.24, 0.78, 0]}>
        <meshStandardMaterial
          color={wingColor}
          metalness={0.55}
          roughness={0.34}
          wireframe={wireframe}
        />
      </mesh>

      {/* Pusher Motor & Spinning Propeller */}
      <group position={[1.38, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.095, 0.11, 0.18, 18]} />
          <meshStandardMaterial color="#d4b886" metalness={0.82} roughness={0.22} wireframe={wireframe} />
        </mesh>
        <group ref={propRef} position={[0.1, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.02, 1.12, 0.075]} />
            <meshStandardMaterial
              color="#e2e8f0"
              transparent
              opacity={0.78}
              metalness={0.5}
              roughness={0.3}
              wireframe={wireframe}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.08, 12]} />
            <meshStandardMaterial color="#ff5c28" metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* Wing-Mounted Subtle CAD Datum Frame Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.58, 0]}>
        <ringGeometry args={[3.15, 3.19, 96]} />
        <meshBasicMaterial color="#d4b886" transparent opacity={0.24} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
