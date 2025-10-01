import { useMutation } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { CreateLinkRequest, CreateLinkResponse } from '@/types/openapi'
import type { AxiosError } from 'axios'
import { ProblemDetailError } from '@/lib/problemDetails'

async function createLink(data: CreateLinkRequest): Promise<CreateLinkResponse> {
  const payload: CreateLinkRequest = {
    longUrl: data.longUrl,
  }

  // Adicionar campos opcionais apenas se tiverem valor
  if (data.customCode && data.customCode.trim() !== '') {
    payload.customCode = data.customCode.trim()
  }

  if (data.title && data.title.trim() !== '') {
    payload.title = data.title.trim()
  }

  if (data.description && data.description.trim() !== '') {
    payload.description = data.description.trim()
  }

  const response = await api.post<CreateLinkResponse>('/api/v1/links', payload)
  return response.data
}

export function useCreateLink() {
  return useMutation<
    CreateLinkResponse,
    AxiosError | ProblemDetailError,
    CreateLinkRequest
  >({
    mutationFn: createLink,
  })
}