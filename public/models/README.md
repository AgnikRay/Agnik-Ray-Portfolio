Drop `.glb` CAD models here matching each project's `id` in `src/data/projects.ts`.

Example filenames:
- `span-morphing-wing.glb`
- `esp32-quadcopter.glb`
- `nutrition-tracker-pwa.glb`
- `embedded-hardware-prototypes.glb`
- `engine-predictive-maintenance.glb`
- `bubble-catamaran.glb`
- `nightfury-uav.glb`
- `airfoil-bluntness-cfd.glb`

Vite scans this folder automatically at dev/build time (`virtual:available-models`).
If a matching `.glb` file exists, the 3D Spec Inspector loads it via `useGLTF` with auto-centering and scaling.
Otherwise, the interactive procedural Three.js model renders automatically with zero 404 console errors.
