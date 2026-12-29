import React, { Component, Suspense, useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Grid, OrbitControls } from '@react-three/drei';
import { availableModels } from 'virtual:available-models';
import type { ProjectRecord } from '../../data/projects';
import { disposeObject3D } from '../../utils/disposeScene';
import { GltfModelLoader } from './GltfModelLoader';
import { SpanMorphingCadLoader } from './SpanMorphingCadLoader';
import { MorphingWingMesh } from './procedural/MorphingWingMesh';
import { Esp32QuadMesh } from './procedural/Esp32QuadMesh';
import { NutritionPwaMesh } from './procedural/NutritionPwaMesh';
import { EmbeddedSuiteMesh } from './procedural/EmbeddedSuiteMesh';
import { EngineRulMesh } from './procedural/EngineRulMesh';
import { BubbleCatamaranMesh } from './procedural/BubbleCatamaranMesh';
import { NightfuryUavMesh } from './procedural/NightfuryUavMesh';
import { AirfoilCfdMesh } from './procedural/AirfoilCfdMesh';
import { BelugaUavMesh } from './procedural/BelugaUavMesh';

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function ProceduralMeshSwitch({ projectId }: { projectId: ProjectRecord['id'] }) {
  switch (projectId) {
    case 'span-morphing-wing':
      return <MorphingWingMesh />;
    case 'esp32-quadcopter':
      return <Esp32QuadMesh />;
    case 'nutrition-tracker-pwa':
      return <NutritionPwaMesh />;
    case 'embedded-hardware-prototypes':
      return <EmbeddedSuiteMesh />;
    case 'engine-predictive-maintenance':
      return <EngineRulMesh />;
    case 'bubble-catamaran':
      return <BubbleCatamaranMesh />;
    case 'nightfury-uav':
      return <NightfuryUavMesh />;
    case 'beluga-uav':
      return <BelugaUavMesh />;
    case 'airfoil-bluntness-cfd':
      return <AirfoilCfdMesh />;
    case 'rescuehawk':
      return <Esp32QuadMesh />;
    default:
      return <NightfuryUavMesh />;
  }
}

/**
 * Ensures geometries, materials, textures, and the WebGL renderer context dispose cleanly
 * when the Spec Inspector modal unmounts.
 */
function SceneCleanup() {
  const { gl, scene } = useThree();
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      disposeObject3D(scene);
      gl.dispose();
    };
  }, [gl, scene]);

  return null;
}

interface ProjectCanvasProps {
  project: ProjectRecord;
}

export function ProjectCanvas({ project }: ProjectCanvasProps) {
  const hasGlb = Boolean(project.modelPath && availableModels.includes(project.modelPath));

  return (
    <div className="relative h-full w-full bg-[#0a0c0e]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [4.2, 2.5, 4.6], fov: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0a0c0e']} />
        <ambientLight intensity={0.72} />
        <directionalLight position={[6, 8, 5]} intensity={1.5} color="#fff7eb" />
        <directionalLight position={[-6, -2, -4]} intensity={0.62} color="#d6d1c6" />
        <pointLight position={[0, 3, -3]} intensity={0.7} color="#d4b886" />

        <CanvasErrorBoundary fallback={<ProceduralMeshSwitch projectId={project.id} />}>
          {hasGlb && project.modelPath ? (
            <Suspense fallback={<ProceduralMeshSwitch projectId={project.id} />}>
              {project.id === 'span-morphing-wing' ? (
                <SpanMorphingCadLoader />
              ) : (
                <GltfModelLoader
                  modelPath={project.modelPath}
                  rotation={project.id === 'rescuehawk' ? [Math.PI, 0, 0] : undefined}
                />
              )}
            </Suspense>
          ) : (
            <ProceduralMeshSwitch projectId={project.id} />
          )}
        </CanvasErrorBoundary>

        <Grid
          position={[0, -1.4, 0]}
          args={[14, 14]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#20252e"
          sectionSize={2}
          sectionThickness={1}
          sectionColor="#635440"
          fadeDistance={11}
          fadeStrength={1.2}
        />

        <OrbitControls
          enableDamping
          dampingFactor={0.07}
          minDistance={2.2}
          maxDistance={10}
          autoRotate
          autoRotateSpeed={0.9}
        />
        <SceneCleanup />
      </Canvas>

      {/* Bottom Viewport HUD Status */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#989fa8]">
        <span className="rounded border border-[#ff5c28]/35 bg-carbon-950/85 px-2.5 py-1 text-[#ff8b66] backdrop-blur">
          {hasGlb ? 'CAD MODEL BY AGNIK RAY' : 'INTERACTIVE 3D CONCEPT'}
        </span>
        <span className="hidden rounded border border-[#f3efe6]/15 bg-carbon-950/85 px-2.5 py-1 backdrop-blur sm:inline-block">
          Drag to orbit · Scroll to zoom
        </span>
      </div>
    </div>
  );
}
