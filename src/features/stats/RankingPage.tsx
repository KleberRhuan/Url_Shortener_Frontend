import { Trophy, TrendingUp, ExternalLink, Calendar } from 'lucide-react'
import { useGetRanking } from './api'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/date'
import { useState } from 'react'

export function RankingPage() {
  const [limit, setLimit] = useState(10)
  const { data, isLoading, isError, error } = useGetRanking(limit)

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
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-24 bg-slate-700/50" />
          ))}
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
              <CardTitle className="text-red-400">Erro ao carregar ranking</CardTitle>
              <CardDescription className="text-red-300">
                {error instanceof Error ? error.message : 'Não foi possível carregar o ranking de links.'}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    )
  }

  const getMedalColor = (position: number) => {
    switch (position) {
      case 1:
        return 'from-yellow-400 to-yellow-600'
      case 2:
        return 'from-slate-300 to-slate-500'
      case 3:
        return 'from-orange-400 to-orange-600'
      default:
        return 'from-purple-400 to-pink-400'
    }
  }

  const getMedalEmoji = (position: number) => {
    switch (position) {
      case 1:
        return '🥇'
      case 2:
        return '🥈'
      case 3:
        return '🥉'
      default:
        return `#${position}`
    }
  }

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
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-2xl blur-2xl opacity-50" />
              <div className="relative bg-gradient-to-r from-yellow-600 to-orange-600 p-6 rounded-2xl shadow-2xl">
                <Trophy className="h-12 w-12 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent">
              Ranking de Links
            </span>
          </h1>
          <p className="text-xl text-slate-300">
            Confira os links mais acessados da plataforma
          </p>
        </div>

        {/* Stats Card */}
        <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl shadow-purple-900/20">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Total de links no ranking</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {data.total}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {[10, 25, 50, 100].map((value) => (
                <Button
                  key={value}
                  variant={limit === value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setLimit(value)}
                  className={
                    limit === value
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 cursor-pointer'
                      : 'border-slate-700 text-slate-300 hover:bg-slate-800 cursor-pointer'
                  }
                >
                  Top {value}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Ranking List */}
        <div className="space-y-4">
          {data.links.map((link, index) => {
            const position = index + 1
            const isTopThree = position <= 3

            return (
              <Card
                key={link.code}
                className={`
                  p-6 backdrop-blur-xl border-slate-700/50 shadow-lg transition-all hover:-translate-y-1 hover:shadow-2xl
                  ${
                    isTopThree
                      ? 'bg-slate-800/80 hover:bg-slate-800/90 hover:border-yellow-500/50 hover:shadow-yellow-500/20'
                      : 'bg-slate-800/60 hover:bg-slate-800/70 hover:border-purple-500/50 hover:shadow-purple-500/20'
                  }
                `}
              >
                <div className="flex items-center gap-6">
                  {/* Position Badge */}
                  <div className="flex-shrink-0">
                    <div
                      className={`
                      flex items-center justify-center w-16 h-16 rounded-xl font-bold text-2xl text-white shadow-lg
                      ${isTopThree ? `bg-gradient-to-br ${getMedalColor(position)}` : 'bg-slate-700'}
                    `}
                    >
                      {getMedalEmoji(position)}
                    </div>
                  </div>

                  {/* Link Info */}
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center gap-2">
                      <code className="text-xl font-mono font-semibold text-purple-400">{link.code}</code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(link.shortUrl, '_blank')}
                        className="h-6 px-2 text-slate-400 hover:text-purple-400 cursor-pointer"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-sm text-slate-300 truncate" title={link.longUrl}>
                      {link.longUrl}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(link.createdAt)}</span>
                    </div>
                  </div>

                  {/* Clicks Counter */}
                  <div className="flex-shrink-0 text-right">
                    <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Cliques</p>
                    <p
                      className={`
                      text-3xl font-bold
                      ${
                        isTopThree
                          ? `bg-gradient-to-r ${getMedalColor(position)} bg-clip-text text-transparent`
                          : 'text-purple-400'
                      }
                    `}
                    >
                      {link.totalClicks.toLocaleString('pt-BR')}
                    </p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Empty State */}
        {data.links.length === 0 && (
          <Card className="p-12 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-6 bg-slate-700/50 rounded-full">
                  <Trophy className="h-12 w-12 text-slate-400" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-slate-300">Nenhum link encontrado</h3>
              <p className="text-slate-400">
                Ainda não há links no ranking. Seja o primeiro a criar um link popular!
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
