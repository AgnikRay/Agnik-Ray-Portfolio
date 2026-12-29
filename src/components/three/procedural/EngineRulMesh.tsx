import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * 5. Aircraft Engine Predictive Maintenance (AI/ML) — cutaway turbofan core + animated LSTM telemetry ring.
 */
export function EngineRulMesh() {
  const fanRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (fanRef.current) fanRef.current.rotation.x += delta * 3.8;
    if (nodesRef.current) nodesRef.current.rotation.x = t * 0.4;
  });

  const blades = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);

  return (
    <group rotation={[0.08, -0.5, 0.04]}>
      {/* Cutaway Nacelle Outer Shroud */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.08, 0.98, 2.55, 36, 1, true, 0, Math.PI * 1.45]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.8}
          roughness={0.28}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.09, 0.99, 2.56, 36, 1, true]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Core Turbine Shaft */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.16, 2.8, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Spinning Fan & Compressor Stages */}
      <group ref={fanRef}>
        {/* Front Fan Stage */}
        <group position={[-0.95, 0, 0]}>
          {blades.map((ang, i) => (
            <mesh key={i} rotation={[ang, 0.35, 0]} position={[0, Math.cos(ang) * 0.62, Math.sin(ang) * 0.62]}>
              <boxGeometry args={[0.08, 0.66, 0.14]} />
              <meshStandardMaterial color="#22d3ee" metalness={0.78} roughness={0.24} />
            </mesh>
          ))}
        </group>
        {/* High-Pressure Compressor Stages */}
        {[-0.2, 0.25, 0.68].map((x, sIdx) => (
          <group key={sIdx} position={[x, 0, 0]}>
            {blades.slice(0, 12).map((_, i) => {
              const ang = (i / 12) * Math.PI * 2;
              const rad = 0.5 - sIdx * 0.05;
              return (
                <mesh
                  key={i}
                  rotation={[ang, -0.35, 0]}
                  position={[0, Math.cos(ang) * rad, Math.sin(ang) * rad]}
                >
                  <boxGeometry args={[0.05, 0.42 - sIdx * 0.04, 0.09]} />
                  <meshStandardMaterial
                    color={sIdx === 2 ? '#f59e0b' : '#94a3b8'}
                    metalness={0.85}
                    roughness={0.22}
                  />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>

      {/* Floating LSTM Sensor Telemetry Node Ring */}
      <group ref={nodesRef} position={[0, 0, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.45, 0.015, 10, 64]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
        </mesh>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const ang = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[0, Math.cos(ang) * 1.45, Math.sin(ang) * 1.45]}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshBasicMaterial color={i % 3 === 0 ? '#f59e0b' : '#22d3ee'} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
