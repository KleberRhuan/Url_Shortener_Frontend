#!/bin/bash

# Script de commits semânticos organizados por funcionalidade
# Padrão: tipo(escopo): descrição
#
# Tipos:
# - feat: nova funcionalidade
# - fix: correção de bug
# - docs: documentação
# - style: formatação, UI/UX (não afeta lógica)
# - refactor: refatoração de código
# - perf: melhorias de performance
# - test: adição/correção de testes
# - chore: tarefas de manutenção

echo "🚀 Iniciando commits semânticos..."

# ============================================
# 1. DESIGN SYSTEM - Background e Tema Base
# ============================================
echo "📦 Commit 1/7: Design System - Background Animado"
git add src/pages/HomePage.tsx
git add src/pages/StatsSearchPage.tsx
git add tailwind.config.js
git add src/index.css
git commit -m "style(design): adiciona background animado com blobs gradientes

- Implementa 3 blobs animados com gradientes purple/pink/blue
- Adiciona animação @keyframes animate-blob
- Aplica efeito mix-blend-lighten para interação visual
- Background gradient: slate-900 → indigo-950 → purple-950
- Configuração de delays (0s, 2s, 4s) para movimento orgânico"

# ============================================
# 2. DESIGN SYSTEM - Cards Glassmorphism
# ============================================
echo "📦 Commit 2/7: Design System - Cards Glassmorphism"
git add src/pages/HomePage.tsx
git add src/pages/StatsSearchPage.tsx
git add src/features/stats/LinkStatsPage.tsx
git commit -m "style(ui): implementa cards com efeito glassmorphism

- Cards com backdrop-blur-xl e bg-slate-800/60
- Bordas sutis com border-slate-700/50
- Shadows com glow effect (shadow-purple-900/20)
- Hover states com intensificação de shadow
- Design consistente em todas as páginas"

# ============================================
# 3. COMPONENTES - Botões com Efeitos
# ============================================
echo "📦 Commit 3/7: Componentes - Botões Interativos"
git add src/components/ui/button.tsx
git commit -m "feat(ui): adiciona efeitos interativos aos botões

- Efeito active:scale-95 para feedback tátil ao clicar
- Transição de transition-colors para transition-all
- Aplica efeito em todos os botões do app globalmente
- Melhora UX com feedback visual instantâneo"

# ============================================
# 4. ESTATÍSTICAS - Página de Stats com Animações
# ============================================
echo "📦 Commit 4/7: Features - Página de Estatísticas"
git add src/features/stats/LinkStatsPage.tsx
git add src/lib/env.ts
git commit -m "feat(stats): melhora UI da página de estatísticas do link

- Aplica design system dark theme com glassmorphism
- Card de Total de Cliques com métricas adicionais (Média/Dia, Hoje)
- Adiciona animações: pulse no glow, fade-in/zoom-in no número
- Hover effects nos mini-cards com scale e mudança de cor
- Indicadores visuais: bolinha pulsante para 'Hoje'
- Corrige cálculo de Média/Dia (média real dos últimos 7 dias)
- Usa env.apiBaseUrl para construir shortUrl"

# ============================================
# 5. GRÁFICOS - Recharts Customizado
# ============================================
echo "📦 Commit 5/7: Features - Gráfico Interativo com Recharts"
git add src/features/stats/charts/Clicks7DaysChart.tsx
git commit -m "feat(charts): implementa gráfico customizado com Recharts

- Gráfico de barras com gradientes SVG individuais por dia
- 7 cores diferentes (indigo → purple → pink spectrum)
- Efeito glow usando SVG filters (feGaussianBlur)
- Tooltip customizado com glassmorphism e formatação
- Grid minimalista (apenas horizontal) com cores dark theme
- Animação de entrada de 800ms
- Altura aumentada para 350px para melhor visualização
- Cores dos eixos/labels adaptadas ao tema escuro"

# ============================================
# 6. LAYOUT - Footer Personalizado
# ============================================
echo "📦 Commit 6/7: Layout - Footer"
git add src/components/Layout.tsx
git commit -m "style(layout): atualiza footer com informações do desenvolvedor

- Substitui texto genérico por 'Desenvolvido por Kleber Rhuan'
- Adiciona copyright dinâmico com ano atual
- Nome destacado em purple-400 com font-semibold
- Layout limpo com espaçamento entre linhas"

# ============================================
# 7. DOCUMENTAÇÃO - README e Apresentação
# ============================================
echo "📦 Commit 7/7: Documentação - README e Guia de Apresentação"
git add README.md
git add APRESENTACAO.md
git commit -m "docs: adiciona documentação completa do projeto

README.md:
- Adiciona seção de Destaques com principais features
- Reorganiza Stack Tecnológica por categoria
- Documenta Design System (cores, animações, componentes)
- Explica implementação de visualização de dados (Recharts)
- Detalha arquitetura feature-based com vantagens
- Atualiza informações do autor e agradecimentos

APRESENTACAO.md (novo):
- Guia completo para apresentação do projeto
- Explicação detalhada do design system
- Como foi implementado o background animado
- Por que Recharts foi escolhido e como foi usado
- Stack técnica completa em tabela
- Exemplos de código dos componentes principais
- Pontos de destaque para apresentação
- Perguntas frequentes com respostas técnicas
- Métricas do projeto"

# ============================================
# COMMIT FINAL - Adiciona arquivos restantes
# ============================================
echo "📦 Commit Final: Arquivos de configuração e código base"
git add .
git commit -m "chore: adiciona estrutura inicial do projeto

- Configuração Vite + React 19 + TypeScript
- Setup Tailwind CSS com configuração customizada
- Componentes shadcn/ui (Button, Card, Input, etc)
- Configuração TanStack Query
- React Router com rotas
- Features: shorten, stats, audit, health
- Validação com Zod + React Hook Form
- Cliente Axios com interceptors
- MSW para mocking de API
- Testes com Vitest + Testing Library
- ESLint + Prettier + Husky
- Tipos OpenAPI gerados
- Docker support" || echo "⚠️  Nada mais para commitar"

echo "✅ Todos os commits criados com sucesso!"
echo ""
echo "📊 Resumo dos commits:"
git log --oneline --graph --all
