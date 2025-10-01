import { http, HttpResponse } from 'msw'
import type { CreateLinkResponse, LinkStatsResponse } from '@/types/openapi'

const baseUrl = 'http://localhost:8080'

export const handlers = [
  // Create Link
  http.post(`${baseUrl}/api/v1/links`, async ({ request }) => {
    const body = await request.json() as any
    const code = body.customCode ?? Math.random().toString(36).substring(2, 7)
    
    const response: CreateLinkResponse = {
      code,
      shortUrl: `${baseUrl}/${code}`,
      longUrl: body.longUrl,
      createdAt: new Date().toISOString(),
      customCode: !!body.customCode,
    }
    
    return HttpResponse.json(response, { status: 201 })
  }),

  // Get Link Stats
  http.get(`${baseUrl}/api/v1/links/:code/stats`, ({ params }) => {
    const { code } = params
    
    const response: LinkStatsResponse = {
      code: code as string,
      longUrl: 'https://www.example.com',
      totalClicks: 150,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      last7Days: Array.from({ length: 7 }, (_, i) => ({
        day: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        clicks: Math.floor(Math.random() * 50) + 10,
      })).reverse(),
    }
    
    return HttpResponse.json(response)
  }),

  // Health Check
  http.get(`${baseUrl}/actuator/health`, () => {
    return HttpResponse.json({ status: 'UP' })
  }),
]
