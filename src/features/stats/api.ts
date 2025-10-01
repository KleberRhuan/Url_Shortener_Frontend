import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { LinkStatsResponse } from '@/types/openapi'

export const useGetLinkStats = (code: string) => {
  return useQuery({
    queryKey: ['linkStats', code],
    queryFn: async () => {
      const response = await api.get<LinkStatsResponse>(`/api/v1/links/${code}/stats`)
      return response.data
    },
    enabled: !!code,
  })
}

export const useLinkStats = (
  code: string,
  options?: Omit<UseQueryOptions<LinkStatsResponse>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: ['linkStats', code],
    queryFn: async () => {
      const response = await api.get<LinkStatsResponse>(`/api/v1/links/${code}/stats`)
      return response.data
    },
    ...options,
  })
}