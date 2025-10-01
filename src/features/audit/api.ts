import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { ClientIpStats, OperationStats, AuditLog, Page } from '@/types/openapi'

interface GetTopIpsParams {
  startTime?: string
  endTime?: string
  limit?: number
}

interface GetOperationStatsParams {
  startTime?: string
  endTime?: string
}

interface GetAuditLogsParams {
  operation?: string
  clientIp?: string
  status?: string
  startTime?: string
  endTime?: string
  page: number
  size: number
}

async function getTopIps(params: GetTopIpsParams): Promise<ClientIpStats[]> {
  const response = await api.get<ClientIpStats[]>('/api/v1/audit/statistics/top-ips', {
    params,
  })
  return response.data
}

async function getOperationStats(params: GetOperationStatsParams): Promise<OperationStats[]> {
  const response = await api.get<OperationStats[]>('/api/v1/audit/statistics/operations', {
    params,
  })
  return response.data
}

async function getAuditLogs(params: GetAuditLogsParams): Promise<Page<AuditLog>> {
  const response = await api.get<Page<AuditLog>>('/api/v1/audit/logs', {
    params,
  })
  return response.data
}

export function useGetTopIps(params: GetTopIpsParams) {
  return useQuery({
    queryKey: ['audit', 'top-ips', params],
    queryFn: () => getTopIps(params),
  })
}

export function useGetOperationStats(params: GetOperationStatsParams) {
  return useQuery({
    queryKey: ['audit', 'operation-stats', params],
    queryFn: () => getOperationStats(params),
  })
}

export function useGetAuditLogs(params: GetAuditLogsParams) {
  return useQuery({
    queryKey: ['audit', 'logs', params],
    queryFn: () => getAuditLogs(params),
  })
}