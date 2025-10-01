import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createLinkSchema, type CreateLinkFormData } from './schema'
import { useCreateLink } from './api'
import type { CreateLinkResponse } from '@/types/openapi'
import { ProblemDetailError } from '@/lib/problemDetails'
import { useState } from 'react'
import { ChevronDown, Settings2, Sparkles } from 'lucide-react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Button } from '@/components/ui/button'

interface CreateLinkFormProps {
  onSuccess?: (data: CreateLinkResponse) => void
}

export function CreateLinkForm({ onSuccess }: Readonly<CreateLinkFormProps>) {
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreateLinkFormData>({
    resolver: zodResolver(createLinkSchema),
  })

  const createLinkMutation = useCreateLink()

  const onSubmit = async (data: CreateLinkFormData) => {
    setErrorMessage('')

    try {
      const result = await createLinkMutation.mutateAsync({
        longUrl: data.longUrl,
        customCode: data.customCode,
        title: data.title,
        description: data.description,
      })

      reset()
      onSuccess?.(result)
    } catch (error) {
      if (error instanceof ProblemDetailError) {
        const { status, detail, userMessage, violations } = error.problemDetail

        // 409 - Código já existe
        if (status === 409) {
          setErrorMessage(userMessage || detail || 'Código personalizado já está em uso')
        }
        // 422 - Erros de validação
        else if (status === 422 && violations && violations.length > 0) {
          const validationMessages = violations
            .map((v) => `${v.field}: ${v.message}`)
            .join('; ')
          setErrorMessage(validationMessages)
        }
        // 429 - Rate limit
        else if (status === 429) {
          const retryAfter = error.problemDetail.retryAfter
          const retryMessage = retryAfter
            ? ` Tente novamente em ${retryAfter} segundos.`
            : ''
          setErrorMessage(
            userMessage || detail || `Limite de requisições excedido.${retryMessage}`
          )
        }
        // Outros erros
        else {
          setErrorMessage(userMessage || detail || 'Erro ao criar link encurtado')
        }
      } else {
        setErrorMessage('Erro inesperado ao criar link encurtado')
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* URL Longa - Obrigatório */}
      <div className="space-y-2">
        <label htmlFor="longUrl" className="block text-sm font-semibold text-white">
          Cole sua URL aqui *
        </label>
        <div className="relative">
          <input
            id="longUrl"
            type="url"
            placeholder="https://exemplo.com/sua-url-muito-longa"
            className="w-full px-4 py-4 bg-slate-900/80 border-2 border-slate-600 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all placeholder:text-slate-400 text-base"
            {...register('longUrl')}
          />
        </div>
        {errors.longUrl && (
          <p className="text-red-400 text-sm flex items-center gap-1 animate-in fade-in slide-in-from-top-1 duration-300">
            <span>⚠</span> {errors.longUrl.message}
          </p>
        )}
      </div>

      {/* Opções Avançadas - Collapsible */}
      <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
        <CollapsibleTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            className="w-full flex items-center justify-between p-4 hover:bg-slate-700/50 rounded-xl transition-all group"
          >
            <div className="flex items-center gap-2 cursor-pointer">
              <Settings2 className="h-5 w-5 text-slate-300 group-hover:text-purple-400 transition-colors" />
              <span className="font-semibold text-slate-200">
                Opções Avançadas
              </span>
              <Sparkles className="h-4 w-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <ChevronDown
              className={`h-5 w-5 text-slate-300 transition-transform duration-300 ${
                isAdvancedOpen ? 'rotate-180' : ''
              }`}
            />
          </Button>
        </CollapsibleTrigger>

        <CollapsibleContent className="space-y-4 pt-4 animate-in slide-in-from-top-2 duration-300">
          {/* Código Personalizado */}
          <div className="space-y-2 p-4 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-xl border border-purple-700/50">
            <label htmlFor="customCode" className="block text-sm font-semibold text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-400" />
              Código Personalizado
            </label>
            <input
              id="customCode"
              type="text"
              placeholder="meu-link-especial"
              className="w-full px-4 py-3 bg-slate-900/80 text-white border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all placeholder:text-slate-400"
              {...register('customCode')}
            />
            <p className="text-slate-300 text-xs">
              3-20 caracteres: letras, números, _ ou -
            </p>
            {errors.customCode && (
              <p className="text-red-400 text-sm flex items-center gap-1">
                <span>⚠</span> {errors.customCode.message}
              </p>
            )}
          </div>

          {/* Título */}
          <div className="space-y-2">
            <label htmlFor="title" className="block text-sm font-semibold text-white">
              Título
            </label>
            <input
              id="title"
              type="text"
              placeholder="Adicione um título descritivo"
              className="w-full px-4 py-3 bg-slate-900/80 text-white border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all placeholder:text-slate-400"
              {...register('title')}
            />
            <p className="text-slate-300 text-xs">Máximo 200 caracteres</p>
            {errors.title && (
              <p className="text-red-400 text-sm flex items-center gap-1">
                <span>⚠</span> {errors.title.message}
              </p>
            )}
          </div>

          {/* Descrição */}
          <div className="space-y-2">
            <label htmlFor="description" className="block text-sm font-semibold text-white">
              Descrição
            </label>
            <textarea
              id="description"
              rows={3}
              placeholder="Adicione uma descrição (opcional)"
              className="w-full px-4 py-3 bg-slate-900/80 text-white border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all placeholder:text-slate-400 resize-none"
              {...register('description')}
            />
            <p className="text-slate-300 text-xs">Máximo 500 caracteres</p>
            {errors.description && (
              <p className="text-red-400 text-sm flex items-center gap-1">
                <span>⚠</span> {errors.description.message}
              </p>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Mensagem de erro global */}
      {errorMessage && (
        <div className="bg-red-950/30 border border-red-800/50 rounded-xl p-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="text-red-400 text-sm flex items-center gap-2">
            <span>⚠</span> {errorMessage}
          </p>
        </div>
      )}

      {/* Botão Submit */}
      <button
        type="submit"
        disabled={isSubmitting || createLinkMutation.isPending}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg shadow-lg shadow-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/60 hover:-translate-y-1"
      >
        {isSubmitting || createLinkMutation.isPending ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin">⏳</span> Criando...
          </span>
        ) : (
          '✨ Encurtar URL'
        )}
      </button>
    </form>
  )
}