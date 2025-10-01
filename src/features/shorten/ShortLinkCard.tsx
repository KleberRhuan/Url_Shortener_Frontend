import { useState } from 'react'
import { Copy, Share2, BarChart3, ExternalLink, CheckCircle2, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

interface ShortLinkCardProps {
  code: string
  shortUrl: string
  longUrl: string
  createdAt: string
  customCode: boolean
}

export function ShortLinkCard({
  code,
  shortUrl,
  longUrl,
  createdAt,
  customCode,
}: Readonly<ShortLinkCardProps>) {
  const [copySuccess, setCopySuccess] = useState(false)
  const [shareError, setShareError] = useState<string>('')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    } catch (error) {
      console.error('Erro ao copiar:', error)
    }
  }

  const handleShare = async () => {
    setShareError('')

    if (!navigator.share) {
      setShareError('Compartilhamento não disponível neste navegador')
      return
    }

    try {
      await navigator.share({
        title: 'Link Encurtado',
        text: `Confira este link: ${shortUrl}`,
        url: shortUrl,
      })
    } catch (error) {
      // Usuário cancelou o compartilhamento ou erro
      if (error instanceof Error && error.name !== 'AbortError') {
        setShareError('Erro ao compartilhar')
      }
    }
  }

  const statsUrl = `/links/${code}`

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate)
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Card className="p-6 backdrop-blur-xl bg-slate-800/60 border-slate-700/50 shadow-2xl shadow-purple-900/20">
      {/* Header com badge */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-green-400" />
          Link Criado com Sucesso!
        </h3>
        {customCode && (
          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            <Sparkles className="h-3 w-3 mr-1" />
            Personalizado
          </Badge>
        )}
      </div>

      {/* Short URL */}
      <div className="mb-6 p-4 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 rounded-xl border border-purple-700/50">
        <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
          Link Encurtado
        </label>
        <div className="flex items-center gap-2">
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 font-semibold break-all text-lg flex items-center gap-2 group"
          >
            {shortUrl}
            <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </div>

      {/* Long URL */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
          URL Original
        </label>
        <p className="text-slate-200 text-sm break-all bg-slate-900/50 p-3 rounded-lg">
          {longUrl}
        </p>
      </div>

      {/* Created At */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
          Criado em
        </label>
        <p className="text-slate-200 text-sm">{formatDate(createdAt)}</p>
      </div>

      {/* Ações */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Botão Copiar */}
        <Button
          onClick={handleCopy}
          className={`${
            copySuccess
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700'
          } text-white shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer`}
        >
          {copySuccess ? (
            <>
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Copiado!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 mr-2" />
              Copiar Link
            </>
          )}
        </Button>

        {/* Botão Compartilhar */}
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <Button
            onClick={handleShare}
            className="bg-gradient-to-r cursor-pointer from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition-all hover:-translate-y-0.5"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Compartilhar
          </Button>
        )}

        {/* Link Estatísticas */}
        <Button
          asChild
          className="bg-gradient-to-r cursor-pointer from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white shadow-lg transition-all hover:-translate-y-0.5"
        >
          <Link to={statsUrl}>
            <BarChart3 className="h-4 w-4 mr-2" />
            Estatísticas
          </Link>
        </Button>
      </div>

      {/* Erro de compartilhamento */}
      {shareError && (
        <div className="mt-4 bg-red-950/30 border border-red-800/50 rounded-xl p-3">
          <p className="text-red-400 text-sm flex items-center gap-2">
            <span>⚠</span> {shareError}
          </p>
        </div>
      )}
    </Card>
  )
}