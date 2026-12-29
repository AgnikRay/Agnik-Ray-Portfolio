import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createNaca2412(): THREE.Shape {
  const s = new THREE.Shape();
  const chord = 3.2;
  const t = 0.12;
  const m = 0.04; // slight visual camber representing NACA 2412 / MH114 comparison
  const p = 0.4;
  const steps = 40;

  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = (u - 0.38) * chord;
    const yt =
      5 * t * chord * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u ** 2 + 0.2843 * u ** 3 - 0.1015 * u ** 4);
    const yc =
      u < p
        ? (m / (p * p)) * (2 * p * u - u * u) * chord
        : (m / ((1 - p) * (1 - p))) * (1 - 2 * p + 2 * p * u - u * u) * chord;
    if (i === 0) s.moveTo(x, yc + yt);
    else s.lineTo(x, yc + yt);
  }
  for (let i = steps; i >= 0; i--) {
    const u = i / steps;
    const x = (u - 0.38) * chord;
    const yt =
      5 * t * chord * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u ** 2 + 0.2843 * u ** 3 - 0.1015 * u ** 4);
    const yc =
      u < p
        ? (m / (p * p)) * (2 * p * u - u * u) * chord
        : (m / ((1 - p) * (1 - p))) * (1 - 2 * p + 2 * p * u - u * u) * chord;
    s.lineTo(x, yc - yt);
  }
  s.closePath();
  return s;
}

/**
 * 8. Airfoil Leading-Edge Bluntness CFD Study — extruded NACA 2412 / MH114 section
 *    with animated k-omega SST inspired boundary-layer streamlines.
 */
export function AirfoilCfdMesh() {
  const particleRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const airfoilGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(createNaca2412(), {
      depth: 1.85,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    geo.translate(0, 0, -0.925);
    return geo;
  }, []);

  const lines = useMemo(() => {
    const rows = [-0.65, -0.38, -0.18, 0.18, 0.42, 0.68, 0.92];
    return rows.map((y0, ri) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        const x = -2.4 + u * 5.0;
        const dist = (x + 0.2) / 1.25;
        const bump = Math.exp(-dist * dist) * (y0 >= 0 ? 0.56 : -0.25) * (1 - Math.abs(y0) * 0.45);
        // Hint of trailing-edge separation curl on upper suction lines
        const wake = x > 0.9 && y0 > 0 && y0 < 0.5 ? Math.sin((x - 0.9) * 3.8 + ri) * 0.09 : 0;
        pts.push(new THREE.Vector3(x, y0 + bump + wake, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const color = y0 >= 0 && y0 < 0.5 ? '#f59e0b' : '#22d3ee';
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.6 });
      return { line: new THREE.Line(geo, mat), y0, ri };
    });
  }, []);

  useFrame((state) => {
    if (!particleRef.current) return;
    const t = state.clock.getElapsedTime();
    let idx = 0;
    for (const row of lines) {
      for (let k = 0; k < 4; k++) {
        const u = (k / 4 + t * 0.34 + row.ri * 0.13) % 1;
        const x = -2.4 + u * 5.0;
        const dist = (x + 0.2) / 1.25;
        const bump = Math.exp(-dist * dist) * (row.y0 >= 0 ? 0.56 : -0.25) * (1 - Math.abs(row.y0) * 0.45);
        const wake = x > 0.9 && row.y0 > 0 && row.y0 < 0.5 ? Math.sin((x - 0.9) * 3.8 + row.ri) * 0.09 : 0;
        dummy.position.set(x, row.y0 + bump + wake, (k % 2 === 0 ? -0.35 : 0.35));
        dummy.scale.set(1.9, 0.5, 0.5);
        dummy.updateMatrix();
        particleRef.current.setMatrixAt(idx++, dummy.matrix);
      }
    }
    particleRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group rotation={[0.08, -0.35, -0.14]} scale={[0.92, 0.92, 0.92]}>
      {/* Airfoil Body */}
      <mesh geometry={airfoilGeo}>
        <meshStandardMaterial color="#182433" metalness={0.68} roughness={0.28} />
      </mesh>
      <mesh geometry={airfoilGeo}>
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Leading-Edge Bluntness Highlight Cylinder */}
      <mesh position={[-1.18, 0.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.085, 0.085, 1.88, 18]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.45} />
      </mesh>

      {/* Streamlines */}
      {[-0.45, 0.45].map((zOff, i) => (
        <group key={i} position={[0, 0, zOff]}>
          {lines.map((row, rIdx) => (
            <primitive key={rIdx} object={row.line} />
          ))}
        </group>
      ))}

      {/* Flowing CFD Tracer Particles */}
      <instancedMesh ref={particleRef} args={[undefined, undefined, lines.length * 4]}>
        <sphereGeometry args={[0.032, 8, 8]} />
        <meshBasicMaterial color="#67e8f9" />
      </instancedMesh>
    </group>
  );
}
