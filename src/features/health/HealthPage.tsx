import { useGetHealth } from './api'
import { Activity, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function HealthPage() {
  const { data, isLoading, isError, error } = useGetHealth()

  if (isLoading) {
    return (
      <div className="relative min-h-screen">
        {/* Dark Purple Gradient Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />
          <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob" />
          <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        </div>

        <div className="flex items-center justify-center min-h-screen">
          <Card className="p-8 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl max-w-md w-full mx-4">
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
              <p className="text-slate-300">Verificando status do sistema...</p>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="relative min-h-screen">
        {/* Dark Purple Gradient Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />
          <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob" />
          <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        </div>

        <div className="flex items-center justify-center min-h-screen">
          <Card className="p-8 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl max-w-md w-full mx-4">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-950/50 border-2 border-red-500/50 rounded-full mb-4">
                <XCircle className="w-8 h-8 text-red-400" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Sistema Indisponível</h1>
              <div className="inline-block bg-red-950/50 border border-red-500/50 text-red-400 px-4 py-2 rounded-full font-semibold mb-4">
                DOWN
              </div>
              <p className="text-slate-300 text-sm">
                Erro: {error instanceof Error ? error.message : 'Erro ao conectar com o servidor'}
              </p>
              <p className="text-slate-400 text-xs mt-4">
                Tentando reconectar automaticamente...
              </p>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  const isUp = data?.status === 'UP'

  return (
    <div className="relative min-h-screen">
      {/* Dark Purple Gradient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob" />
        <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
      </div>

      <div className="container mx-auto max-w-2xl px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full">
              <Activity className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Health Check
            </span>
          </h1>
          <p className="text-xl text-slate-300">
            Monitoramento do status do sistema
          </p>
        </div>

        {/* Status Card */}
        <Card className="p-8 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center space-y-6">
            <div
              className={`inline-flex items-center justify-center w-20 h-20 rounded-full border-4 ${
                isUp
                  ? 'bg-green-950/50 border-green-500/50'
                  : 'bg-red-950/50 border-red-500/50'
              }`}
            >
              {isUp ? (
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              ) : (
                <XCircle className="w-10 h-10 text-red-400" />
              )}
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white mb-3">Status do Sistema</h2>
              <div
                className={`inline-block px-6 py-3 rounded-full font-bold text-lg ${
                  isUp
                    ? 'bg-green-950/50 border-2 border-green-500/50 text-green-400'
                    : 'bg-red-950/50 border-2 border-red-500/50 text-red-400'
                }`}
              >
                {data?.status || 'UNKNOWN'}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/50">
              <p className="text-slate-300 text-base">
                {isUp
                  ? '✅ Todos os serviços estão operando normalmente'
                  : '⚠️ Alguns serviços podem estar indisponíveis'}
              </p>
              <p className="text-slate-400 text-sm mt-4">
                🔄 Atualização automática a cada 30 segundos
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}