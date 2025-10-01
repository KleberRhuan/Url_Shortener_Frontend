import { z } from 'zod'

export const createLinkSchema = z.object({
  longUrl: z
    .string()
    .min(1, 'URL é obrigatória')
    .max(2048, 'URL muito longa (máximo 2048 caracteres)')
    .pipe(
      z.url({ error: 'URL inválida' })
    ),

  customCode: z
    .string()
    .regex(
      /^[A-Za-z0-9_-]{3,20}$/,
      'Código deve ter 3-20 caracteres (letras, números, _ ou -)'
    )
    .optional()
    .or(z.literal('')),

  title: z
    .string()
    .max(200, 'Título muito longo (máximo 200 caracteres)')
    .optional()
    .or(z.literal('')),

  description: z
    .string()
    .max(500, 'Descrição muito longa (máximo 500 caracteres)')
    .optional()
    .or(z.literal('')),
})

export type CreateLinkFormData = z.infer<typeof createLinkSchema>