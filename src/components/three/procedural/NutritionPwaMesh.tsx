import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * 3. Nutrition Tracker PWA (sleek mobile chassis + animated macro telemetry rings + barcode scanner beam).
 */
export function NutritionPwaMesh() {
  const ringsRef = useRef<THREE.Group>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringsRef.current) {
      ringsRef.current.rotation.z = t * 0.25;
    }
    if (beamRef.current) {
      beamRef.current.position.y = 0.08 + Math.sin(t * 2.6) * 0.32;
    }
  });

  return (
    <group rotation={[-0.08, -0.32, 0.06]}>
      {/* Mobile Device Body */}
      <mesh>
        <boxGeometry args={[1.45, 2.75, 0.14]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Screen Glass */}
      <mesh position={[0, 0, 0.075]}>
        <planeGeometry args={[1.3, 2.55]} />
        <meshStandardMaterial color="#091523" emissive="#0ea5e9" emissiveIntensity={0.08} />
      </mesh>
      {/* Camera Barcode Scanner Frame */}
      <mesh position={[0, 0.08, 0.085]}>
        <boxGeometry args={[0.92, 0.72, 0.01]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.65} />
      </mesh>
      {/* Animated Laser Scan Line */}
      <mesh ref={beamRef} position={[0, 0.08, 0.1]}>
        <boxGeometry args={[0.88, 0.02, 0.01]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>

      {/* Holographic Macro Nutrient Rings (Calories, Protein, Fat, Fiber) */}
      <group ref={ringsRef} position={[0, 0.85, 0.35]}>
        {[
          { r: 0.34, color: '#22d3ee', arc: Math.PI * 1.55 },
          { r: 0.46, color: '#10b981', arc: Math.PI * 1.3 },
          { r: 0.58, color: '#f59e0b', arc: Math.PI * 1.05 },
          { r: 0.7, color: '#38bdf8', arc: Math.PI * 0.85 },
        ].map((ring, idx) => (
          <mesh key={idx}>
            <torusGeometry args={[ring.r, 0.022, 12, 48, ring.arc]} />
            <meshBasicMaterial color={ring.color} />
          </mesh>
        ))}
      </group>

      {/* Floating API Data Cards */}
      {[-0.78, -1.04].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0.11]}>
          <boxGeometry args={[1.06, 0.18, 0.02]} />
          <meshStandardMaterial
            color={idx === 0 ? '#1e3a5f' : '#164e63'}
            emissive={idx === 0 ? '#22d3ee' : '#10b981'}
            emissiveIntensity={0.22}
          />
        </mesh>
      ))}
    </group>
  );
}
