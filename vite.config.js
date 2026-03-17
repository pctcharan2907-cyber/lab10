import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  
  // Development server configuration
  server: {
    port: 5173,
    open: true,
  },

  // Build optimization for production
  build: {
    // Output directory for production builds
    outDir: 'dist',
    
    // Minify the bundle
    minify: 'terser',
    
    // Generate source maps for production debugging
    sourcemap: true,
    
    // Terser minification options
    terserOptions: {
      compress: {
        drop_console: true, // Remove console logs in production
        dead_code: true,
      },
      format: {
        comments: false, // Remove comments from minified code
      },
    },

    // Rollup options for advanced bundling control
    rollupOptions: {
      output: {
        // Code splitting strategy for better caching
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (id.includes('react')) {
              return 'react-vendor';
            }
          }
        },
        // Asset file naming for cache busting
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || 'asset';
          const info = name.split('.');
          const ext = info[info.length - 1];
          if (/png|jpe?g|gif|svg/.test(ext)) {
            return `assets/images/[name]-[hash][extname]`;
          } else if (/woff|woff2|eot|ttf|otf/.test(ext)) {
            return `assets/fonts/[name]-[hash][extname]`;
          } else if (ext === 'css') {
            return `assets/css/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
        // Chunk file naming
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },

    // CSS code-splitting and minification
    cssCodeSplit: true,
    
    // Report size of bundled files
    reportCompressedSize: true,

    // Chunk size warning threshold (in kB)
    chunkSizeWarningLimit: 500,
  },

  // Environment variables configuration
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
})
