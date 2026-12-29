import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * 4. Embedded Hardware Prototypes tri-module testbench:
 *    - Auto-Rickshaw Offline ESP32 + GPS Voice Module (perfboard)
 *    - Sugar Rocket MPU6050 Apogee Recovery Bay
 *    - HC-SR04 Ultrasonic Fan Safety Cutoff
 */
export function EmbeddedSuiteMesh() {
  const pulseRef = useRef<THREE.Mesh>(null);
  const fanRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (pulseRef.current) {
      const s = 0.75 + ((t * 0.9) % 1) * 1.15;
      pulseRef.current.scale.set(s, s, s);
      const mat = pulseRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 0.7 - ((t * 0.9) % 1) * 0.7);
    }
    if (fanRef.current) {
      fanRef.current.rotation.z += delta * 6.5;
    }
  });

  return (
    <group position={[0, -0.25, 0]} rotation={[0.14, -0.38, 0]}>
      {/* Workbench Baseplate */}
      <mesh position={[0, -0.42, 0]}>
        <boxGeometry args={[4.4, 0.08, 1.9]} />
        <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.45} />
      </mesh>

      {/* Module A: Offline ESP32 + GPS Perfboard Audio Module */}
      <group position={[-1.4, -0.25, 0]}>
        <mesh>
          <boxGeometry args={[1.05, 0.06, 1.1]} />
          <meshStandardMaterial color="#047857" roughness={0.55} />
        </mesh>
        <mesh position={[-0.18, 0.09, -0.15]}>
          <boxGeometry args={[0.38, 0.1, 0.42]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Ceramic GPS Patch Antenna */}
        <mesh position={[0.28, 0.11, -0.22]}>
          <boxGeometry args={[0.28, 0.08, 0.28]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.55} roughness={0.35} />
        </mesh>
        {/* Mini Speaker Cone */}
        <mesh position={[0.1, 0.14, 0.28]}>
          <cylinderGeometry args={[0.24, 0.18, 0.18, 20]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>

      {/* Module B: Sugar Rocket MPU6050 Apogee Recovery Bay */}
      <group position={[0, 0.48, 0]}>
        <mesh>
          <cylinderGeometry args={[0.28, 0.28, 1.35, 22]} />
          <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.32} transparent opacity={0.78} />
        </mesh>
        {/* Ogive Nosecone */}
        <mesh position={[0, 1.0, 0]}>
          <coneGeometry args={[0.28, 0.68, 22]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.3} />
        </mesh>
        {/* Internal Avionics Core */}
        <mesh>
          <boxGeometry args={[0.22, 0.65, 0.14]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.45} />
        </mesh>
        {/* Fins */}
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, idx) => (
          <mesh key={idx} rotation={[0, ang, 0]} position={[Math.cos(ang) * 0.36, -0.45, Math.sin(ang) * 0.36]}>
            <boxGeometry args={[0.3, 0.44, 0.04]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Module C: HC-SR04 Ultrasonic Fan Safety Cutoff */}
      <group position={[1.42, 0.08, 0]}>
        {/* HC-SR04 PCB + Dual Transducers */}
        <mesh position={[0, -0.25, 0.35]}>
          <boxGeometry args={[0.85, 0.32, 0.06]} />
          <meshStandardMaterial color="#1d4ed8" metalness={0.4} roughness={0.45} />
        </mesh>
        {[-0.22, 0.22].map((x, idx) => (
          <mesh key={idx} position={[x, -0.25, 0.46]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.18, 18]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.22} />
          </mesh>
        ))}
        {/* Expanding Ultrasonic Wave Ring */}
        <mesh ref={pulseRef} position={[0, -0.25, 0.65]}>
          <ringGeometry args={[0.28, 0.33, 32]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
        {/* Mini Household Fan Cage & Blades */}
        <mesh position={[0, 0.48, -0.15]}>
          <torusGeometry args={[0.52, 0.035, 10, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
        </mesh>
        <group ref={fanRef} position={[0, 0.48, -0.15]}>
          {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, idx) => (
            <mesh key={idx} rotation={[0, 0, ang]}>
              <boxGeometry args={[0.18, 0.85, 0.03]} />
              <meshStandardMaterial color="#22d3ee" transparent opacity={0.85} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
