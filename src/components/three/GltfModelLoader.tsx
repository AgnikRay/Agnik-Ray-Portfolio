import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface GltfModelLoaderProps {
  modelPath: string;
  rotation?: [number, number, number];
}

/**
 * Loads an external GLB CAD model via useGLTF, automatically centering it at the origin
 * and normalizing its maximum bounding extent to ~3.2 world units.
 */
export function GltfModelLoader({ modelPath, rotation }: GltfModelLoaderProps) {
  const { scene } = useGLTF(modelPath);

  const normalized = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 3.2 / maxDim;
    clone.position.sub(center);
    return { clone, scale };
  }, [scene]);

  return (
    <group scale={normalized.scale} rotation={rotation}>
      <primitive object={normalized.clone} />
    </group>
  );
}
