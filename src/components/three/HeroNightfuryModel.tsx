import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface HeroNightfuryModelProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * Renders the Nightfury CAD model designed by Agnik Ray inside the Hero viewport.
 */
export function HeroNightfuryModel({ pointerOffset }: HeroNightfuryModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const propRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/nightfury-uav.glb');

  const { clone, materials } = useMemo(() => {
    const cloned = scene.clone(true);
    const mats: THREE.MeshStandardMaterial[] = [];

    cloned.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      const srcMats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const nextMats = srcMats.map((m) => {
        const clonedMat = m.clone() as THREE.MeshStandardMaterial;
        mats.push(clonedMat);
        return clonedMat;
      });
      mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
    });

    return { clone: cloned, materials: mats };
  }, [scene]);

  useEffect(() => {
    return () => {
      for (const mat of materials) {
        mat.dispose();
      }
    };
  }, [materials]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (propRef.current) {
      propRef.current.rotation.x += delta * 28;
    }
    if (groupRef.current) {
      const targetPitch = pointerOffset.current.y * 0.14 + Math.sin(t * 0.85) * 0.03;
      const targetRoll = -pointerOffset.current.x * 0.2 + Math.cos(t * 0.65) * 0.04;
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetPitch, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRoll, 0.06);
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.08 + 0.1;
    }
  });

  // Rotate PI around Y so Nightfury's nose faces -X into the oncoming airflow streamlines.
  // Nose firewall sits at exact local (-1.600, -0.186, 0) after rotation.
  return (
    <group ref={groupRef} scale={1.72} position={[0.4, 0.1, 0]}>
      <primitive object={clone} rotation={[0, Math.PI, 0]} />

      {/* Tractor Motor Collar, Spinning Propeller & Anodized Spinner on Nose Firewall */}
      <group position={[-1.6, -0.186, 0]}>
        {/* Motor Bell / Mount Collar flush against firewall */}
        <mesh position={[-0.022, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.056, 0.062, 0.044, 20]} />
          <meshStandardMaterial
            color="#39404b"
            metalness={0.82}
            roughness={0.26}
          />
        </mesh>

        {/* Subtle translucent prop blur disc */}
        <mesh position={[-0.062, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <ringGeometry args={[0.065, 0.42, 48]} />
          <meshBasicMaterial
            color="#e5dcd0"
            transparent
            opacity={0.09}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Spinning Hub + Dual Blades + Flight-Test Vermilion Spinner */}
        <group ref={propRef} position={[-0.062, 0, 0]}>
          {/* Hub Spacer */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.058, 0.058, 0.036, 20]} />
            <meshStandardMaterial
              color="#d4b886"
              metalness={0.8}
              roughness={0.25}
            />
          </mesh>

          {/* Upper Blade */}
          <mesh position={[0, 0.21, 0]} rotation={[0.26, 0, 0]}>
            <boxGeometry args={[0.012, 0.38, 0.052]} />
            <meshStandardMaterial
              color="#222730"
              metalness={0.55}
              roughness={0.34}
            />
          </mesh>
          {/* Upper Tip Stripe */}
          <mesh position={[0, 0.39, 0]} rotation={[0.26, 0, 0]}>
            <boxGeometry args={[0.013, 0.055, 0.05]} />
            <meshStandardMaterial
              color="#ff5c28"
              metalness={0.25}
              roughness={0.4}
            />
          </mesh>

          {/* Lower Blade */}
          <mesh position={[0, -0.21, 0]} rotation={[-0.26, 0, 0]}>
            <boxGeometry args={[0.012, 0.38, 0.052]} />
            <meshStandardMaterial
              color="#222730"
              metalness={0.55}
              roughness={0.34}
            />
          </mesh>
          {/* Lower Tip Stripe */}
          <mesh position={[0, -0.39, 0]} rotation={[-0.26, 0, 0]}>
            <boxGeometry args={[0.013, 0.055, 0.05]} />
            <meshStandardMaterial
              color="#ff5c28"
              metalness={0.25}
              roughness={0.4}
            />
          </mesh>

          {/* Nose Spinner Cone */}
          <mesh position={[-0.072, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.058, 0.115, 24]} />
            <meshStandardMaterial
              color="#ff5c28"
              metalness={0.35}
              roughness={0.32}
            />
          </mesh>
        </group>
      </group>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
        <ringGeometry args={[1.95, 1.98, 96]} />
        <meshBasicMaterial color="#d4b886" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
