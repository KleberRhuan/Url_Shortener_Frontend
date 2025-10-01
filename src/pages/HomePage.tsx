import { useState } from 'react'
import { CreateLinkForm, ShortLinkCard } from '@/features/shorten'
import type { CreateLinkResponse } from '@/types/openapi'
import { Link as LinkIcon, Zap, Shield, BarChart3 } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function HomePage() {
  const [createdLink, setCreatedLink] = useState<CreateLinkResponse | null>(null)

  const features = [
    {
      icon: Zap,
      title: 'Rápido',
      description: 'Encurte URLs em segundos',
    },
    {
      icon: Shield,
      title: 'Seguro',
      description: 'Links confiáveis e protegidos',
    },
    {
      icon: BarChart3,
      title: 'Estatísticas',
      description: 'Acompanhe cliques e métricas',
    },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Dark Purple Gradient Background */}
      <div className="fixed inset-0 -z-10">
        {/* Main gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950" />

        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/30 to-indigo-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob" />
        <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/3 w-[500px] h-[500px] bg-gradient-to-br from-indigo-600/30 to-violet-600/30 rounded-full mix-blend-lighten filter blur-3xl opacity-50 animate-blob animation-delay-4000" />
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="relative container mx-auto max-w-4xl px-4 py-16 sm:py-24">
          <div className="text-center space-y-8">
            {/* Icon */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-2xl opacity-50" />
                <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-2xl shadow-2xl">
                  <LinkIcon className="h-12 w-12 text-white" />
                </div>
              </div>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight">
                <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Encurte URLs
                </span>
                <span className="block mt-2 text-white">
                  Com Estilo
                </span>
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Transforme URLs longas em links curtos, personalizados e fáceis de compartilhar
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-8">
              {features.map((feature) => (
                <Card key={feature.title} className="p-6 backdrop-blur-md bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/60 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all hover:-translate-y-1">
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/50">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="container mx-auto max-w-2xl px-4 pb-16">
        <Card className="p-6 sm:p-8 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl shadow-purple-900/20 hover:shadow-purple-500/30 transition-shadow">
          <CreateLinkForm onSuccess={setCreatedLink} />
        </Card>

        {createdLink && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ShortLinkCard {...createdLink} />
          </div>
        )}
      </div>
    </div>
  )
}
