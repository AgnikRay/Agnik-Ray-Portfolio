import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Scans public/models for .glb files and exposes them as `virtual:available-models`
 * so the frontend never issues 404 requests for missing CAD drop-in files.
 */
function cadModelsManifestPlugin(): Plugin {
  const virtualId = 'virtual:available-models';
  const resolvedId = '\0' + virtualId;
  const modelsDir = path.resolve(__dirname, 'public/models');

  const scan = () => {
    if (!fs.existsSync(modelsDir)) return [];
    return fs
      .readdirSync(modelsDir)
      .filter((f) => f.toLowerCase().endsWith('.glb'))
      .map((f) => `/models/${f}`);
  };

  return {
    name: 'cad-models-manifest',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id === resolvedId) {
        return `export const availableModels = ${JSON.stringify(scan())};`;
      }
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(modelsDir) && file.toLowerCase().endsWith('.glb')) {
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), cadModelsManifestPlugin()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion', 'lucide-react'],
          'three-core': ['three'],
          'r3f-drei': ['@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
