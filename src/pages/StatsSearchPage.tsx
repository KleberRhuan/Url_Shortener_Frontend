import React, { useState } from 'react'
import { Search } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useLinkStats } from '@/features/stats/api'
import { Clicks7DaysChart } from '@/features/stats/charts/Clicks7DaysChart'

export function StatsSearchPage() {
  const [code, setCode] = useState('')
  const [searchCode, setSearchCode] = useState<string | null>(null)

  const {
    data: stats,
    isLoading,
    error,
  } = useLinkStats(searchCode ?? '', {
    enabled: !!searchCode,
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (code.trim()) {
      setSearchCode(code.trim())
    }
  }

  return (
    <div className="relative min-h-screen">
      {/* Dark Purple Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob" />
        <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Estatísticas
            </span>
          </h1>
          <p className="text-xl text-slate-300">
            Consulte os dados de cliques de qualquer link encurtado
          </p>
        </div>

        {/* Search Form */}
        <Card className="p-6 sm:p-8 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl shadow-purple-900/20 mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="code" className="block text-sm font-semibold text-white">
                Código do Link
              </label>
              <div className="flex gap-3">
                <input
                  id="code"
                  type="text"
                  placeholder="Digite o código (ex: abc12)"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-900/80 border-2 border-slate-600 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  disabled={!code.trim() || isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg shadow-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/60 hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <Search className="h-5 w-5" />
                  {isLoading ? 'Buscando...' : 'Buscar'}
                </button>
              </div>
            </div>
          </form>
        </Card>

        {/* Error Message */}
        {error && (
          <Card className="p-6 backdrop-blur-xl bg-red-950/30 border-red-800/50 shadow-xl mb-8">
            <p className="text-red-400 flex items-center gap-2">
              <span>⚠</span> Código não encontrado ou erro ao buscar estatísticas
            </p>
          </Card>
        )}

        {/* Stats Display */}
        {stats && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Total Clicks */}
              <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-xl">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
                    Total de Cliques
                  </p>
                  <p className="text-4xl font-bold text-white">
                    {stats.totalClicks.toLocaleString('pt-BR')}
                  </p>
                </div>
              </Card>

              {/* Created At */}
              <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-xl">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
                    Criado em
                  </p>
                  <p className="text-lg text-white">
                    {new Date(stats.createdAt).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </Card>
            </div>

            {/* URL Info */}
            <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-xl">
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mb-2">
                    Código
                  </p>
                  <p className="text-xl font-mono text-purple-400">{stats.code}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mb-2">
                    URL Original
                  </p>
                  <p className="text-sm text-slate-200 break-all bg-slate-900/50 p-3 rounded-lg">
                    {stats.longUrl}
                  </p>
                </div>
              </div>
            </Card>

            {/* Chart */}
            {stats.last7Days && stats.last7Days.length > 0 && (
              <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-xl">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">
                    Cliques nos Últimos 7 Dias
                  </h3>
                  <Clicks7DaysChart data={stats.last7Days} />
                </div>
              </Card>
            )}
          </div>
        )}

        {/* Empty State */}
        {!searchCode && !error && (
          <Card className="p-12 backdrop-blur-xl bg-slate-800/40 border-slate-700/50 shadow-xl text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full">
                <Search className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Pesquise um Link
                </h3>
                <p className="text-slate-300">
                  Digite o código de um link encurtado para visualizar suas estatísticas
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}