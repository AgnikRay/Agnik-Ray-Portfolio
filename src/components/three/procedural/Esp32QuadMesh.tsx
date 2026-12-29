import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * 2. Flight-Controller-Less ESP32 Quadcopter (carbon rod frame, spur-gear coreless motors, SI2302 MOSFET ESCs).
 */
export function Esp32QuadMesh() {
  const propsRef = useRef<Array<THREE.Group | null>>([]);
  const gearsRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((_, delta) => {
    propsRef.current.forEach((p, idx) => {
      if (p) p.rotation.y += delta * (idx % 2 === 0 ? 22 : -22);
    });
    gearsRef.current.forEach((g, idx) => {
      if (g) g.rotation.y -= delta * (idx % 2 === 0 ? 12 : -12);
    });
  });

  const armPositions: Array<[number, number]> = [
    [1.15, 1.15],
    [-1.15, 1.15],
    [1.15, -1.15],
    [-1.15, -1.15],
  ];

  return (
    <group rotation={[0.12, -0.45, 0.04]}>
      {/* Black Carbon Rod X-Frame */}
      {[Math.PI / 4, -Math.PI / 4].map((rot, idx) => (
        <mesh key={idx} rotation={[0, rot, Math.PI / 2]}>
          <cylinderGeometry args={[0.048, 0.048, 3.4, 14]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.28} />
        </mesh>
      ))}

      {/* Center Custom Perfboard / ESP32 + MPU6050 Stack */}
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.92, 0.05, 0.72]} />
        <meshStandardMaterial color="#065f46" metalness={0.3} roughness={0.55} />
      </mesh>
      {/* ESP32 Metal RF Shield */}
      <mesh position={[-0.12, 0.14, 0]}>
        <boxGeometry args={[0.38, 0.09, 0.36]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
      </mesh>
      {/* MPU6050 IMU Breakout */}
      <mesh position={[0.25, 0.12, 0.08]}>
        <boxGeometry args={[0.22, 0.045, 0.18]} />
        <meshStandardMaterial color="#1d4ed8" metalness={0.4} roughness={0.4} />
      </mesh>
      {/* 4× Custom SI2302 N-Channel MOSFET Stages */}
      {[
        [-0.36, -0.24],
        [0.36, -0.24],
        [-0.36, 0.24],
        [0.36, 0.24],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.11, z]}>
          <boxGeometry args={[0.09, 0.04, 0.07]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.35} />
        </mesh>
      ))}

      {/* 4× Coreless Brushed Motor Pods + Spur Gear Drive + Propellers */}
      {armPositions.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          {/* Motor Clamp */}
          <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.19, 0.19, 0.14, 18]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Coreless Brushed Motor */}
          <mesh position={[0.16, 0.18, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.34, 16]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.22} />
          </mesh>
          {/* Spur Gear */}
          <mesh
            ref={(el) => {
              gearsRef.current[i] = el;
            }}
            position={[0, 0.2, 0]}
          >
            <cylinderGeometry args={[0.17, 0.17, 0.045, 16]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.35} />
          </mesh>
          {/* Propeller Shaft & Blades */}
          <group
            ref={(el) => {
              propsRef.current[i] = el;
            }}
            position={[0, 0.31, 0]}
          >
            <mesh>
              <boxGeometry args={[1.05, 0.02, 0.11]} />
              <meshStandardMaterial
                color={i < 2 ? '#22d3ee' : '#e2e8f0'}
                transparent
                opacity={0.78}
              />
            </mesh>
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.06, 12]} />
              <meshStandardMaterial color="#22d3ee" />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
