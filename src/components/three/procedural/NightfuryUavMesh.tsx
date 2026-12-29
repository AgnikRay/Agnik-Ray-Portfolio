import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function epplerWingShape(): THREE.Shape {
  const s = new THREE.Shape();
  const n = 22;
  const chord = 1.05;
  const thickness = 0.145;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (t - 0.35) * chord;
    const yt =
      5 *
      thickness *
      chord *
      (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1015 * t ** 4);
    const yc = 0.072 * chord * Math.sin(Math.PI * t);
    if (i === 0) s.moveTo(x, yc + yt);
    else s.lineTo(x, yc + yt);
  }
  for (let i = n; i >= 0; i--) {
    const t = i / n;
    const x = (t - 0.35) * chord;
    const yt =
      5 *
      thickness *
      chord *
      (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1015 * t ** 4);
    const yc = 0.072 * chord * Math.sin(Math.PI * t);
    s.lineTo(x, yc - yt);
  }
  s.closePath();
  return s;
}

/**
 * 7. Nightfury — 1 m Heavy-Lift Fixed-Wing UAV (Eppler 423 / MH114, XPS core,
 *    hollow circular carbon spars 8/6mm, retractable payload bay with spherical payloads).
 */
export function NightfuryUavMesh() {
  const propRef = useRef<THREE.Group>(null);
  const bayRef = useRef<THREE.Mesh>(null);

  const wingGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(epplerWingShape(), {
      depth: 4.2,
      bevelEnabled: true,
      bevelSize: 0.015,
      bevelThickness: 0.02,
    });
    geo.translate(0, 0, -2.1);
    return geo;
  }, []);

  const balls = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let x = 0; x < 4; x++) {
      for (let z = 0; z < 3; z++) {
        pts.push([-0.3 + x * 0.18, -0.02, -0.18 + z * 0.18]);
      }
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    if (propRef.current) propRef.current.rotation.x += delta * 24;
    if (bayRef.current) {
      const open = (Math.sin(state.clock.getElapsedTime() * 1.1) + 1) * 0.5;
      bayRef.current.position.y = -0.27 - open * 0.14;
    }
  });

  return (
    <group rotation={[0.08, -0.45, 0.04]} scale={[0.88, 0.88, 0.88]}>
      {/* XPS Foam High-Lift Wing (translucent so internal carbon spars show cleanly) */}
      <mesh geometry={wingGeo} position={[0, 0.25, 0]}>
        <meshStandardMaterial color="#1e3a5f" metalness={0.35} roughness={0.4} transparent opacity={0.62} />
      </mesh>
      <mesh geometry={wingGeo} position={[0, 0.25, 0]}>
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.3} />
      </mesh>

      {/* Main & Secondary Hollow Circular Carbon Spars (8 mm OD / 6 mm ID scaled) */}
      {[-0.08, 0.34].map((x, idx) => (
        <mesh key={idx} position={[x, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[idx === 0 ? 0.042 : 0.026, idx === 0 ? 0.042 : 0.026, 4.18, 16]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.28} />
        </mesh>
      ))}

      {/* Payload Fuselage Pod */}
      <mesh position={[0.06, -0.02, 0]}>
        <boxGeometry args={[1.65, 0.44, 0.64]} />
        <meshStandardMaterial color="#0f172a" metalness={0.68} roughness={0.3} transparent opacity={0.72} />
      </mesh>

      {/* Retractable Payload Bay Door */}
      <mesh ref={bayRef} position={[0.0, -0.27, 0]}>
        <boxGeometry args={[1.05, 0.04, 0.54]} />
        <meshStandardMaterial color="#22d3ee" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Spherical Payloads inside the Bay */}
      {balls.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y - 0.05, z]}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.3} roughness={0.35} />
        </mesh>
      ))}

      {/* Tail Boom & Conventional Tail */}
      <mesh position={[1.45, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.042, 0.055, 1.5, 14]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[2.18, 0.22, 0]}>
        <boxGeometry args={[0.45, 0.05, 1.45]} />
        <meshStandardMaterial color="#223246" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[2.18, 0.52, 0]}>
        <boxGeometry args={[0.44, 0.62, 0.06]} />
        <meshStandardMaterial color="#22d3ee" metalness={0.6} roughness={0.28} />
      </mesh>

      {/* Tractor Motor & Propeller */}
      <group ref={propRef} position={[-0.86, 0.02, 0]}>
        <mesh>
          <boxGeometry args={[0.025, 1.15, 0.08]} />
          <meshStandardMaterial color="#e2e8f0" transparent opacity={0.82} />
        </mesh>
      </group>
    </group>
  );
}
