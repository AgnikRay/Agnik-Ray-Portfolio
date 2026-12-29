import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function airfoilShape(chord: number, thickness: number): THREE.Shape {
  const s = new THREE.Shape();
  const n = 20;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (t - 0.35) * chord;
    const yt =
      5 *
      thickness *
      chord *
      (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1015 * t ** 4);
    const yc = 0.04 * chord * Math.sin(Math.PI * t);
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
    const yc = 0.04 * chord * Math.sin(Math.PI * t);
    s.lineTo(x, yc - yt);
  }
  s.closePath();
  return s;
}

/**
 * 1. Span-Morphing UAV Wing (15 cm collapsed -> 20 cm extended, 3-stage scissor linkage).
 */
export function MorphingWingMesh() {
  const innerWingRef = useRef<THREE.Group>(null);
  const stageRefs = useRef<Array<THREE.Group | null>>([]);

  const outerGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(airfoilShape(1.4, 0.16), {
      depth: 2.25,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.03,
    });
    geo.translate(0, 0, -1.65);
    return geo;
  }, []);

  const innerGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(airfoilShape(1.18, 0.13), {
      depth: 1.95,
      bevelEnabled: true,
      bevelSize: 0.015,
      bevelThickness: 0.02,
    });
    geo.translate(0, 0, -1.65);
    return geo;
  }, []);

  useFrame((state) => {
    const ext = (Math.sin(state.clock.getElapsedTime() * 1.15) + 1) * 0.5; // 0..1 (15cm -> 20cm)
    const offset = ext * 1.05;
    if (innerWingRef.current) {
      innerWingRef.current.position.z = offset;
    }
    const stageLen = (1.1 + offset) / 3;
    const armLen = 0.72;
    const angle = Math.asin(Math.min(0.95, stageLen / (2 * armLen)));
    stageRefs.current.forEach((g, i) => {
      if (!g) return;
      g.position.z = -0.35 + (i + 0.5) * stageLen;
      const a = g.children[0];
      const b = g.children[1];
      if (a && b) {
        a.rotation.x = angle;
        b.rotation.x = -angle;
      }
    });
  });

  return (
    <group position={[0, -0.05, -0.25]} rotation={[0.08, -0.55, 0.05]}>
      {/* Outer Fixed Wing Shell (translucent cyan CAD shell so scissor linkage is visible!) */}
      <mesh geometry={outerGeo}>
        <meshStandardMaterial
          color="#1e3a5f"
          transparent
          opacity={0.45}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      <mesh geometry={outerGeo}>
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Nested Telescoping Inner Wing */}
      <group ref={innerWingRef}>
        <mesh geometry={innerGeo}>
          <meshStandardMaterial color="#f59e0b" metalness={0.4} roughness={0.35} transparent opacity={0.78} />
        </mesh>
        {/* Tip Cap */}
        <mesh position={[0.1, 0.04, 0.31]}>
          <boxGeometry args={[1.25, 0.12, 0.06]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.25} />
        </mesh>
      </group>

      {/* 3-Stage Scissor Linkage */}
      {[0, 1, 2].map((i) => (
        <group
          key={i}
          ref={(el) => {
            stageRefs.current[i] = el;
          }}
          position={[0.05, 0.24, 0]}
        >
          <mesh>
            <boxGeometry args={[0.05, 1.05, 0.05]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.05, 1.05, 0.05]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Screw Fastened Joint */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.048, 0.048, 0.1, 14]} />
            <meshStandardMaterial color="#22d3ee" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
