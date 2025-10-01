import type { ProblemDetail } from '@/types/openapi'

export class ProblemDetailError extends Error {
  constructor(public problemDetail: ProblemDetail) {
    super((problemDetail.userMessage || problemDetail.detail) ?? problemDetail.title)
    this.name = 'ProblemDetailError'
  }
}

export function isProblemDetail(error: unknown): error is ProblemDetailError {
  return error instanceof ProblemDetailError
}

export function getUserFriendlyMessage(error: unknown): string {
  if (isProblemDetail(error)) {
    return error.problemDetail.userMessage || error.problemDetail.detail || error.problemDetail.title || 'Erro desconhecido'
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Erro desconhecido'
}

export function getViolationsMessage(problemDetail: ProblemDetail): string | null {
  if (!problemDetail.violations || problemDetail.violations.length === 0) {
    return null
  }

  return problemDetail.violations
    .map((v) => `${v.field}: ${v.message}`)
    .join(', ')
}