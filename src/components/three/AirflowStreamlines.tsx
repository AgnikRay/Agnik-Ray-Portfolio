import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AirflowStreamlinesProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
}

const STREAM_COUNT = 18;
const POINTS_PER_LINE = 44;

/**
 * Generates aerodynamic streamlines flowing over/under a wing and subtly deflecting with pointer movement.
 */
export function AirflowStreamlines({ pointerOffset }: AirflowStreamlinesProps) {
  const lineRefs = useRef<Array<THREE.Line | null>>([]);
  const particleRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const streamSeeds = useMemo(() => {
    const seeds: Array<{ z: number; yBase: number; phase: number; speed: number }> = [];
    for (let i = 0; i < STREAM_COUNT; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const tier = Math.floor(i / 6); // 0, 1, 2
      const spanFrac = ((i % 6) + 0.5) / 6;
      const z = side * (0.45 + spanFrac * 2.5);
      const yBase = (tier - 1) * 0.48 + 0.08;
      seeds.push({
        z,
        yBase,
        phase: (i * 0.37) % 1,
        speed: 0.28 + (i % 5) * 0.045,
      });
    }
    return seeds;
  }, []);

  const lineObjects = useMemo(() => {
    return streamSeeds.map((seed) => {
      const positions = new Float32Array(POINTS_PER_LINE * 3);
      for (let p = 0; p < POINTS_PER_LINE; p++) {
        const t = p / (POINTS_PER_LINE - 1);
        const x = -4.2 + t * 8.4;
        positions[p * 3] = x;
        positions[p * 3 + 1] = seed.yBase;
        positions[p * 3 + 2] = seed.z;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const color = Math.abs(seed.yBase) < 0.25 ? '#ff784c' : '#d6d1c6';
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.18,
      });
      return new THREE.Line(geo, mat);
    });
  }, [streamSeeds]);

  const particlesPerLine = 3;
  const totalParticles = STREAM_COUNT * particlesPerLine;

  useFrame((state) => {
    const tNow = state.clock.getElapsedTime();
    const px = pointerOffset.current.x;
    const py = pointerOffset.current.y;

    let particleIdx = 0;

    for (let i = 0; i < STREAM_COUNT; i++) {
      const seed = streamSeeds[i];
      const line = lineObjects[i];
      const attr = line.geometry.getAttribute('position') as THREE.BufferAttribute;
      const spanAttenuation = Math.max(0.25, 1 - Math.abs(seed.z) / 3.4);

      for (let p = 0; p < POINTS_PER_LINE; p++) {
        const u = p / (POINTS_PER_LINE - 1);
        const x = -4.4 + u * 8.8;
        // Gaussian bump simulating airflow curving over the lifting surface
        const wingDist = (x + 0.15) / 1.15;
        const upwash = Math.exp(-wingDist * wingDist) * (0.42 + py * 0.22) * spanAttenuation;
        const wave = Math.sin(x * 1.4 - tNow * 2.4 + i) * 0.035;
        const y = seed.yBase + upwash * (seed.yBase >= 0 ? 1 : -0.35) + wave + py * 0.18 * u;
        const z = seed.z + Math.sin(x * 0.8 + i) * 0.04 + px * 0.16 * u;

        attr.setXYZ(p, x, y, z);
      }
      attr.needsUpdate = true;
      lineRefs.current[i] = line;

      if (particleRef.current) {
        for (let k = 0; k < particlesPerLine; k++) {
          const prog = (seed.phase + k / particlesPerLine + tNow * seed.speed) % 1;
          const x = -4.4 + prog * 8.8;
          const wingDist = (x + 0.15) / 1.15;
          const upwash = Math.exp(-wingDist * wingDist) * (0.42 + py * 0.22) * spanAttenuation;
          const y =
            seed.yBase +
            upwash * (seed.yBase >= 0 ? 1 : -0.35) +
            Math.sin(x * 1.4 - tNow * 2.4 + i) * 0.035 +
            py * 0.18 * prog;
          const z = seed.z + Math.sin(x * 0.8 + i) * 0.04 + px * 0.16 * prog;
          const scale = Math.sin(prog * Math.PI) * 1.15 + 0.25;
          dummy.position.set(x, y, z);
          dummy.scale.set(scale * 2.4, scale * 0.45, scale * 0.45);
          dummy.updateMatrix();
          particleRef.current.setMatrixAt(particleIdx++, dummy.matrix);
        }
      }
    }

    if (particleRef.current) {
      particleRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {lineObjects.map((obj, idx) => (
        <primitive key={idx} object={obj} />
      ))}
      <instancedMesh ref={particleRef} args={[undefined, undefined, totalParticles]}>
        <sphereGeometry args={[0.022, 6, 6]} />
        <meshBasicMaterial color="#f3efe6" transparent opacity={0.85} />
      </instancedMesh>
    </group>
  );
}
