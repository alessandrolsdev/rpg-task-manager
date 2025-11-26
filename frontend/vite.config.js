import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Configuração do Vite (Build Tool).
 * Define plugins, otimizações de dependências e opções de servidor.
 * 
 * @see https://vitejs.dev/config/
 */
export default defineConfig({
  plugins: [react()],
  // Otimização para garantir que dependências CommonJS/ESM sejam tratadas corretamente
  optimizeDeps: {
    include: ['@apollo/client', 'graphql']
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    }
  },
  server: {
    watch: {
      usePolling: true, // Necessário para alguns ambientes (ex: Docker, WSL)
    },
  },
})