// Variáveis de ambiente tipadas
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  enableMsw: import.meta.env.VITE_ENABLE_MSW === 'true',
} as const