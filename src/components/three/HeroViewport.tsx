import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Grid, OrbitControls } from '@react-three/drei';
import { availableModels } from 'virtual:available-models';
import { HeroUavMesh } from './HeroUavMesh';
import { HeroNightfuryModel } from './HeroNightfuryModel';
import { AirflowStreamlines } from './AirflowStreamlines';
import { disposeObject3D } from '../../utils/disposeScene';

// Flip to 'procedural' to revert back to the original HeroUavMesh
const HERO_MODEL: 'nightfury' | 'procedural' = 'nightfury';

interface HeroViewportProps {
  autoOrbit: boolean;
}

function HeroCleanup() {
  const { gl, scene } = useThree();
  useEffect(() => {
    return () => {
      disposeObject3D(scene);
      gl.dispose();
    };
  }, [gl, scene]);
  return null;
}

export function HeroViewport({ autoOrbit }: HeroViewportProps) {
  const pointerOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerOffset.current.x = nx;
      pointerOffset.current.y = ny;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full">
      <Canvas
        dpr={[1, 2]}
        camera={{
          position: HERO_MODEL === 'nightfury' ? [3.6, 2.2, -6.2] : [4.2, 2.35, 6.2],
          fov: 42,
        }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0a0c0e']} />
        <fog attach="fog" args={['#0a0c0e', 9, 22]} />
        <ambientLight intensity={0.85} />
        <hemisphereLight args={['#f3efe6', '#0a0c0e', 0.72]} />
        <directionalLight position={[7, 9, 6]} intensity={2.05} color="#fff7eb" />
        <directionalLight position={[-6, 4, 5]} intensity={1.0} color="#d6d1c6" />
        <directionalLight position={[-5, 2, -6]} intensity={0.95} color="#ff784c" />
        <pointLight position={[2, -1, 4]} intensity={0.75} color="#d4b886" />

        {HERO_MODEL === 'nightfury' && availableModels.includes('/models/nightfury-uav.glb') ? (
          <Suspense fallback={<HeroUavMesh wireframe={false} pointerOffset={pointerOffset} />}>
            <HeroNightfuryModel pointerOffset={pointerOffset} />
          </Suspense>
        ) : (
          <HeroUavMesh wireframe={false} pointerOffset={pointerOffset} />
        )}
        <AirflowStreamlines pointerOffset={pointerOffset} />

        <Grid
          position={[0, -1.55, 0]}
          args={[28, 28]}
          cellSize={0.75}
          cellThickness={0.5}
          cellColor="#1e232c"
          sectionSize={3}
          sectionThickness={1.0}
          sectionColor="#54493b"
          fadeDistance={16}
          fadeStrength={1.5}
        />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={autoOrbit}
          autoRotateSpeed={0.85}
          maxPolarAngle={Math.PI * 0.56}
          minPolarAngle={Math.PI * 0.22}
          dampingFactor={0.06}
        />
        <HeroCleanup />
      </Canvas>
    </div>
  );
}
