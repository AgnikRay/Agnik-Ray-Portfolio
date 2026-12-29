import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * 6. BUBBLE — Autonomous Water-Surface Cleaning Catamaran:
 *    Twin hulls, perforated 6061 aluminum debris cage, hydrophobic oil-absorbing filter rods,
 *    generative-designed motor mounts, dual thrust vectoring nozzles, and Jetson Xavier NX pod.
 */
export function BubbleCatamaranMesh() {
  const thrustersRef = useRef<Array<THREE.Group | null>>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const steer = Math.sin(t * 1.1) * 0.22;
    thrustersRef.current.forEach((g) => {
      if (g) g.rotation.y = steer;
    });
  });

  return (
    <group rotation={[0.14, -0.52, 0.03]}>
      {/* Twin Catamaran Hulls */}
      {[-0.98, 0.98].map((z, idx) => (
        <group key={idx} position={[0, -0.18, z]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.24, 0.24, 2.75, 22]} />
            <meshStandardMaterial color="#1e293b" metalness={0.62} roughness={0.32} />
          </mesh>
          {/* Tapered Bow Cone */}
          <mesh position={[-1.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.24, 0.58, 22]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.45} roughness={0.32} />
          </mesh>
          {/* Generative-Designed Motor Mount Strut */}
          <mesh position={[1.1, 0.28, 0]}>
            <boxGeometry args={[0.42, 0.36, 0.22]} />
            <meshStandardMaterial color="#38bdf8" wireframe />
          </mesh>
          {/* Thrust-Vectoring Nozzle Pod */}
          <group
            ref={(el) => {
              thrustersRef.current[idx] = el;
            }}
            position={[1.48, -0.12, 0]}
          >
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.15, 0.19, 0.42, 18]} />
              <meshStandardMaterial color="#22d3ee" metalness={0.78} roughness={0.22} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Central Perforated 6061 Aluminum Debris Cage */}
      <mesh position={[-0.08, -0.12, 0]}>
        <boxGeometry args={[1.65, 0.56, 1.42]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.32} transparent opacity={0.35} />
      </mesh>
      <mesh position={[-0.08, -0.12, 0]}>
        <boxGeometry args={[1.66, 0.57, 1.43]} />
        <meshBasicMaterial color="#cbd5e1" wireframe transparent opacity={0.65} />
      </mesh>

      {/* Hydrophobic Oil-Absorbing Filter Rods */}
      {[-0.45, 0, 0.45].map((z, idx) => (
        <mesh key={idx} position={[-0.85, -0.12, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.085, 0.085, 0.35, 16]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.85} metalness={0.05} />
        </mesh>
      ))}

      {/* Upper Structural Deck Bridge */}
      <mesh position={[0.18, 0.28, 0]}>
        <boxGeometry args={[1.85, 0.1, 2.28]} />
        <meshStandardMaterial color="#334155" metalness={0.78} roughness={0.28} />
      </mesh>

      {/* NVIDIA Jetson Xavier NX Computer-Vision Pod */}
      <group position={[0.15, 0.58, 0]}>
        <mesh>
          <boxGeometry args={[0.78, 0.44, 0.85]} />
          <meshStandardMaterial color="#0f172a" metalness={0.82} roughness={0.22} />
        </mesh>
        {/* Vision Camera Lens */}
        <mesh position={[-0.42, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.16, 0.14, 20]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.45} />
        </mesh>
        {/* Status Antenna */}
        <mesh position={[0.25, 0.45, 0.28]}>
          <cylinderGeometry args={[0.02, 0.02, 0.55, 8]} />
          <meshStandardMaterial color="#22d3ee" />
        </mesh>
      </group>
    </group>
  );
}
