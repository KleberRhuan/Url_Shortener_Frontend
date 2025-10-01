// Tipos gerados do OpenAPI

export interface CreateLinkRequest {
  longUrl: string
  customCode?: string
  title?: string
  description?: string
}

export interface CreateLinkResponse {
  code: string
  shortUrl: string
  longUrl: string
  createdAt: string
  customCode: boolean
}

export interface ProblemDetail {
  type?: string
  title?: string
  status?: number
  detail?: string
  instance?: string
  timestamp?: string
  traceId?: string
  userMessage?: string
  violations?: ValidationError[]
  retryAfter?: number
}

export interface ValidationError {
  field?: string
  rejectedValue?: unknown
  message?: string
  code?: string
}

export interface DailyStats {
  day: string
  clicks: number
}

export interface LinkStatsResponse {
  code: string
  longUrl: string
  totalClicks: number
  createdAt: string
  last7Days: DailyStats[]
}

export interface ClientIpStats {
  clientIp: string
  requestCount: number
}

export interface OperationStats {
  operation: string
  status: 'SUCCESS' | 'FAILURE' | 'RATE_LIMITED' | 'VALIDATION_ERROR' | 'UNAUTHORIZED'
  count: number
  avgExecutionTimeMs: number
}

export interface AuditLog {
  id: number
  timestamp: string
  operation: string
  description?: string
  clientIp?: string
  userAgent?: string
  sessionId?: string
  entityType?: string
  entityId?: string
  status: 'SUCCESS' | 'FAILURE' | 'RATE_LIMITED' | 'VALIDATION_ERROR' | 'UNAUTHORIZED'
  executionTimeMs?: number
  requestMethod?: string
  requestUri?: string
  responseStatus?: number
  errorMessage?: string
  additionalData?: string
}

export interface Page<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  first: boolean
  last: boolean
  numberOfElements: number
  empty: boolean
}

export interface HealthResponse {
  status: string
}

export interface RankedLink {
  code: string
  shortUrl: string
  longUrl: string
  totalClicks: number
  createdAt: string
}

export interface RankingResponse {
  links: RankedLink[]
  total: number
}