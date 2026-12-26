import { defineConfig, loadEnv, transformWithEsbuild } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * Muchos archivos .js del proyecto contienen JSX (herencia de Create React App).
 * Este plugin los compila con esbuild antes de que Vite los analice.
 */
function jsxEnArchivosJs() {
  return {
    name: 'jsx-en-archivos-js',
    enforce: 'pre',
    async transform(code, id) {
      if (!id.includes('/src/') || !/\.js$/.test(id) || id.includes('node_modules')) return null;
      return transformWithEsbuild(code, id, { loader: 'jsx', jsx: 'automatic' });
    },
  };
}

/*
 * Configuración de Vite.
 * - Los archivos .js contienen JSX (herencia de Create React App): se indica a esbuild
 *   que los trate como JSX.
 * - Se mantienen las variables REACT_APP_* existentes mediante `define`, de modo que el
 *   código actual sigue funcionando sin renombrados. También acepta las VITE_*.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const valor = (legacy, moderno, porDefecto) => env[legacy] || env[moderno] || porDefecto;

  return {
    plugins: [jsxEnArchivosJs(), react()],
    esbuild: {
      loader: 'jsx',
      include: /src[\\/].*\.jsx?$/,
    },
    optimizeDeps: {
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
    },
    define: {
      'process.env.REACT_APP_BACK_URL': JSON.stringify(valor('REACT_APP_BACK_URL', 'VITE_BACK_URL', 'http://localhost:9633')),
      'process.env.REACT_APP_BACK_API_URL': JSON.stringify(valor('REACT_APP_BACK_API_URL', 'VITE_BACK_API_URL', 'http://localhost:9633/api')),
      'process.env.REACT_APP_UPTOS_API_URL': JSON.stringify(valor('REACT_APP_UPTOS_API_URL', 'VITE_UPTOS_API_URL', 'http://localhost:8520')),
    },
    server: {
      port: 3699,
      host: 'localhost',
    },
    preview: {
      port: 3699,
      host: 'localhost',
    },
    build: {
      // Las pantallas ya se cargan con import() dinámico; el resto se reparte en
      // chunks de librerías para que el paquete inicial sea pequeño.
      rollupOptions: {
        output: {
          // Un único chunk de librerías evita dependencias circulares entre chunks
          manualChunks(id) {
            if (id.includes('node_modules')) return 'vendor';
            return undefined;
          },
        },
      },
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './vitest.setup.js',
      include: ['src/**/*.test.{js,jsx}'],
    },
  };
});
