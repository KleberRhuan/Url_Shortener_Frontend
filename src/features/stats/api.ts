import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { LinkStatsResponse, RankingResponse } from '@/types/openapi'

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

export const useGetRanking = (limit: number = 10) => {
  return useQuery({
    queryKey: ['ranking', limit],
    queryFn: async () => {
      const response = await api.get<RankingResponse>('/api/v1/links/top', {
        params: { limit },
      })
      return response.data
    },
  })
}