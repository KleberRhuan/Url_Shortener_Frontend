import { useParams } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { useGetLinkStats } from './api'
import { Clicks7DaysChart } from './charts/Clicks7DaysChart'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { formatDate } from '@/lib/date'
import {env} from "@/lib/env.ts";

export function LinkStatsPage() {
  const { code } = useParams<{ code: string }>()
  const { data, isLoading, isError, error } = useGetLinkStats(code ?? '')

  if (isLoading) {
    return (
      <div className="relative min-h-screen">
        {/* Dark Purple Gradient Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />
          <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob" />
          <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        </div>

        <div className="container mx-auto max-w-6xl px-4 py-16 space-y-6">
          <Skeleton className="h-12 w-64 bg-slate-700/50" />
          <div className="grid gap-6 md:grid-cols-2">
            <Skeleton className="h-48 bg-slate-700/50" />
            <Skeleton className="h-48 bg-slate-700/50" />
          </div>
          <Skeleton className="h-96 bg-slate-700/50" />
        </div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="relative min-h-screen">
        {/* Dark Purple Gradient Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />
          <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob" />
          <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        </div>

        <div className="container mx-auto max-w-4xl px-4 py-16">
          <Card className="p-6 backdrop-blur-xl bg-red-950/30 border-red-800/50 shadow-xl">
            <CardHeader>
              <CardTitle className="text-red-400">Erro ao carregar estatísticas</CardTitle>
              <CardDescription className="text-red-300">
                {error instanceof Error ? error.message : 'Não foi possível carregar as estatísticas deste link.'}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    )
  }

  const shortUrl = `${env.apiBaseUrl}/${data.code}`

  return (
    <div className="relative min-h-screen">
      {/* Dark Purple Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob" />
        <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/3 w-[500px] h-[500px] bg-gradient-to-br from-indigo-600/30 to-violet-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-4000" />
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Estatísticas do Link
            </span>
          </h1>
          <p className="text-xl text-slate-300">
            Visualize o desempenho e os cliques do seu link encurtado
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Link Info Card */}
          <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl shadow-purple-900/20 hover:shadow-purple-500/30 transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl text-white">Informações do Link</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mb-2">Código</p>
                <p className="text-xl font-mono text-purple-400">{data.code}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mb-2">URL Original</p>
                <p className="text-sm text-slate-200 break-all bg-slate-900/50 p-3 rounded-lg">{data.longUrl}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mb-2">Criado em</p>
                <p className="text-lg text-white">{formatDate(data.createdAt)}</p>
              </div>
              <Button
                className="w-full cursor-pointer bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/60 hover:-translate-y-0.5"
                onClick={() => window.open(shortUrl, '_blank')}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Abrir Link Encurtado
              </Button>
            </CardContent>
          </Card>

          {/* Total Clicks Card */}
          <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl shadow-purple-900/20 hover:shadow-purple-500/30 transition-all group">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 animate-pulse" />
                Total de Cliques
              </CardTitle>
              <CardDescription className="text-slate-300">
                Número <span className="text-purple-400 font-semibold">total</span> de acessos ao link
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center space-y-6 py-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-pink-600/30 blur-3xl rounded-full animate-pulse" />
                  <p className="relative text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-in fade-in zoom-in duration-700">
                    {data.totalClicks.toLocaleString('pt-BR')}
                  </p>
                </div>
                <div className="w-full grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-900/50 rounded-lg p-3 text-center border border-slate-700/50 hover:border-purple-500/50 hover:bg-slate-900/70 transition-all hover:scale-105 cursor-default group/card">
                    <p className="text-xs text-slate-400 uppercase tracking-wide mb-1 group-hover/card:text-purple-300 transition-colors">
                      Média/Dia <span className="inline-block animate-pulse text-purple-400">(7d)</span>
                    </p>
                    <p className="text-lg font-semibold text-purple-400 group-hover/card:text-purple-300 transition-colors">
                      {data.last7Days.length > 0
                        ? Math.round(data.last7Days.reduce((acc, day) => acc + day.clicks, 0) / data.last7Days.length)
                        : 0}
                    </p>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3 text-center border border-slate-700/50 hover:border-pink-500/50 hover:bg-slate-900/70 transition-all hover:scale-105 cursor-default group/card">
                    <p className="text-xs text-slate-400 uppercase tracking-wide mb-1 group-hover/card:text-pink-300 transition-colors flex items-center justify-center gap-1">
                      <span className="inline-block w-2 h-2 rounded-full bg-pink-400 animate-ping" />
                      <span>Hoje</span>
                    </p>
                    <p className="text-lg font-semibold text-pink-400 group-hover/card:text-pink-300 transition-colors">
                      {data.last7Days[data.last7Days.length - 1]?.clicks ?? 0}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chart Card */}
        <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl shadow-purple-900/20">
          <CardHeader>
            <CardTitle className="text-xl text-white">Cliques nos Últimos 7 Dias</CardTitle>
            <CardDescription className="text-slate-300">
              Acompanhe a evolução de cliques diários no seu link encurtado
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Clicks7DaysChart data={data.last7Days} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}