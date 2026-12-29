import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface ScissorPart {
  obj: THREE.Object3D;
  stageIdx: number; // 0 = root (fixed end), 1 = middle, 2 = tip (attached to Inner_Wing)
  sign: 1 | -1;     // +1 or -1 depending on diagonal direction
}

interface SlidePart {
  obj: THREE.Object3D;
  baseZ: number;
}

// Exact geometric constants measured from Capstone_.step normalized to 3.2 units (glTF Y-up: wing telescopes along +Z)
const STAGE_H_EXT = 0.411;          // Stage height when fully extended (20 cm)
const ARM_W_EXT = 0.179;            // Chordwise pin-to-pin projection when extended
const ARM_LENGTH = Math.hypot(STAGE_H_EXT, ARM_W_EXT); // ~0.448 rigid pin-to-pin arm length
const THETA_EXT = Math.acos(STAGE_H_EXT / ARM_LENGTH); // ~23.5 deg from span axis
const MAX_TRAVEL = 0.72;            // ~4.5 cm pantograph stroke (safe before arm collision, matches video)
const Z_ROOT_ANCHOR = -1.5125;      // Fixed root pin anchor inside Outer_Wing (Blender y = +1.5125 -> glTF z = -1.5125)

/**
 * Loads the real Span-Morphing Wing CAD GLB (14 named parts from Capstone_.step)
 * with a clean translucent Outer_Wing shell (zero wireframe mesh) and drives
 * true rigid-link 3-stage scissor pantograph kinematics matching the Fusion 360 motion study.
 */
export function SpanMorphingCadLoader() {
  const { scene } = useGLTF('/models/span-morphing-wing.glb');

  const { clone, scissorParts, slideParts, disposables } = useMemo(() => {
    const cloned = scene.clone(true);
    const scissors: ScissorPart[] = [];
    const sliders: SlidePart[] = [];
    const matsToDispose: THREE.Material[] = [];

    cloned.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh && mesh.material) {
        const src = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        const m = src.clone() as THREE.MeshStandardMaterial;

        if (obj.name === 'Outer_Wing') {
          // Pure translucent shell ONLY (no wireframe mesh overlay)
          m.color.set('#dfe7f0');
          m.transparent = true;
          m.opacity = 0.2;
          m.roughness = 0.18;
          m.metalness = 0.12;
          m.depthWrite = false;
          m.side = THREE.DoubleSide;
        } else if (obj.name === 'Inner_Wing') {
          // Crisp brushed slate-titanium inner wing so blue/red scissor arms pop clearly inside
          m.color.set('#8f9aa8');
          m.transparent = false;
          m.opacity = 1;
          m.roughness = 0.34;
          m.metalness = 0.45;
        } else if (obj.name === 'Scissor_Arm_1' || obj.name === 'Scissor_Arm_2' || obj.name === 'Scissor_Arm_3') {
          // Diagonal set A (matches blue arms in Fusion 360 motion study)
          m.color.set('#2b8fd6');
          m.roughness = 0.32;
          m.metalness = 0.3;
        } else if (obj.name === 'Scissor_Arm_4' || obj.name === 'Scissor_Arm_5' || obj.name === 'Scissor_Arm_6') {
          // Diagonal set B (matches red/vermilion arms in Fusion 360 motion study)
          m.color.set('#e6452e');
          m.roughness = 0.32;
          m.metalness = 0.3;
        } else if (obj.name.startsWith('Bushing_')) {
          m.color.set('#d4b886');
          m.roughness = 0.24;
          m.metalness = 0.82;
        } else if (obj.name.startsWith('Spar_')) {
          m.color.set('#383f4a');
          m.roughness = 0.28;
          m.metalness = 0.78;
        }

        mesh.material = m;
        matsToDispose.push(m);
      }

      const n = obj.name;
      if (n === 'Inner_Wing' || n.startsWith('Bushing_')) {
        sliders.push({ obj, baseZ: obj.position.z });
      } else if (n === 'Scissor_Arm_2') {
        scissors.push({ obj, stageIdx: 0, sign: 1 });
      } else if (n === 'Scissor_Arm_5') {
        scissors.push({ obj, stageIdx: 0, sign: -1 });
      } else if (n === 'Scissor_Arm_3') {
        scissors.push({ obj, stageIdx: 1, sign: 1 });
      } else if (n === 'Scissor_Arm_4') {
        scissors.push({ obj, stageIdx: 1, sign: -1 });
      } else if (n === 'Scissor_Arm_1') {
        scissors.push({ obj, stageIdx: 2, sign: 1 });
      } else if (n === 'Scissor_Arm_6') {
        scissors.push({ obj, stageIdx: 2, sign: -1 });
      }
    });

    return { clone: cloned, scissorParts: scissors, slideParts: sliders, disposables: matsToDispose };
  }, [scene]);

  useEffect(() => {
    return () => {
      for (const m of disposables) m.dispose();
    };
  }, [disposables]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    // 0 = fully extended (20 cm, tall/narrow X scissor), 1 = collapsed (15 cm, flat/wide X scissor)
    const retract = (Math.sin(state.clock.getElapsedTime() * 1.15 - Math.PI / 2) + 1) * 0.5;
    const travel = retract * MAX_TRAVEL;
    const stageH = STAGE_H_EXT - travel / 3;
    const clampedRatio = THREE.MathUtils.clamp(stageH / ARM_LENGTH, 0.25, 0.99);
    const deltaTheta = Math.acos(clampedRatio) - THETA_EXT;

    for (const s of slideParts) {
      s.obj.position.z = s.baseZ - travel;
    }

    for (const p of scissorParts) {
      // Exact pantograph center for stage k = 0 (root), 1 (middle), 2 (tip)
      p.obj.position.z = Z_ROOT_ANCHOR + (p.stageIdx + 0.5) * stageH;
      p.obj.rotation.y = deltaTheta * p.sign;
    }
  });

  // Slight tilt so top view clearly reveals the stacked blue/red X scissor inside the clear shell
  return (
    <group ref={groupRef} rotation={[0.14, -0.42, 0]}>
      <primitive object={clone} />
    </group>
  );
}
