import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { HealthResponse } from '@/types/openapi'

async function getHealth(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>('actuator/health')
  return response.data
}

export function useGetHealth() {
  return useQuery<HealthResponse>({
    queryKey: ['health'],
    queryFn: getHealth,
    refetchInterval: 30000, // Auto-refresh a cada 30 segundos
  })
}