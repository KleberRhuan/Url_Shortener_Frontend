import axios, { type AxiosError } from 'axios'
import type { ProblemDetail } from '@/types/openapi'
import { ProblemDetailError } from './problemDetails'
import { env } from './env'

// Criar instância do axios
export const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Response interceptor para tratar ProblemDetails
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Verificar se é um ProblemDetail (RFC 7807)
    if (
      error.response?.headers['content-type']?.includes('application/problem+json') ||
      (error.response?.data && typeof error.response.data === 'object' && 'type' in error.response.data)
    ) {
      const problemDetail = error.response.data as ProblemDetail

      // Adicionar status se não estiver presente
      if (!problemDetail.status && error.response?.status) {
        problemDetail.status = error.response.status
      }

      throw new ProblemDetailError(problemDetail)
    }

    // Erro genérico
    throw error
  }
)

export default api