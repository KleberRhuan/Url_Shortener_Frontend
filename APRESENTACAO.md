# 📊 Apresentação do Projeto - URL Shortener Frontend

## 🎯 Visão Geral do Projeto

Este é um **frontend moderno** para um serviço de encurtamento de URLs, construído com as melhores práticas de desenvolvimento web em 2025. O projeto demonstra domínio de tecnologias frontend, arquitetura escalável, e design system profissional.

---

## 🎨 Design e Interface

### Tema Visual
- **Design System**: Dark theme com gradientes purple/pink/blue
- **Estilo**: Glassmorphism moderno com backdrop-blur
- **Paleta de cores**:
  - Background: `slate-900` → `indigo-950` → `purple-950` (gradiente)
  - Accent: Purple (`#a855f7`), Pink (`#ec4899`), Blue (`#6366f1`)
  - Cards: `slate-800/60` com backdrop-blur-xl

### Animações e Efeitos
- **Animated blobs**: 3 círculos com gradientes que se movem no background usando `@keyframes animate-blob`
- **Hover effects**: Scale, shadow glow, translate
- **Click effects**: `active:scale-95` em todos os botões
- **Transições**: `transition-all` para suavidade
- **Pulse animations**: Indicadores visuais em tempo real

### Background Implementação
```css
/* Gradiente base */
bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950

/* Blobs animados */
- 3 divs absolutas com gradientes radiais
- filter: blur-3xl
- mix-blend-lighten
- animate-blob com delays diferentes (0s, 2s, 4s)
```

---

## 📚 Bibliotecas Principais

### 1. **Recharts** (Gráficos)
**Versão**: `3.2.1`

**Por que escolhemos:**
- Construída em cima do React (nativa)
- Baseada em D3.js para renderização SVG
- Altamente customizável
- Responsiva por padrão
- Excelente para dashboards

**Implementação no projeto:**
```tsx
// Gráfico de barras com gradientes personalizados
<BarChart data={formattedData}>
  <defs>
    {/* Gradiente SVG customizado para cada barra */}
    <linearGradient id="gradient0" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#6366f1" />
      <stop offset="100%" stopColor="#a855f7" />
    </linearGradient>

    {/* Filtro de glow usando SVG */}
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" />
    </filter>
  </defs>

  {/* Customização de cores, tooltips, animações */}
  <Bar dataKey="clicks" radius={[10, 10, 0, 0]} />
</BarChart>
```

**Recursos utilizados:**
- `<Cell>` para colorir cada barra individualmente
- SVG filters para efeito glow
- Tooltip customizado com componente React
- Animações de entrada (800ms)
- Grid e eixos estilizados para dark theme

---

### 2. **TanStack Query (React Query)**
**Versão**: `5.90.2`

**Funcionalidades:**
- Cache inteligente de dados
- Refetch automático
- Invalidação de queries
- Estados de loading/error
- Optimistic updates

**Exemplo de uso:**
```tsx
const { data, isLoading } = useGetLinkStats(code)
```

---

### 3. **React Hook Form + Zod**
**Validação type-safe de formulários:**
```tsx
const schema = z.object({
  longUrl: z.string().url(),
  code: z.string().optional(),
})
```

---

### 4. **shadcn/ui + Radix UI**
**Componentes acessíveis e customizáveis:**
- Button, Card, Input, Toast, Skeleton, etc.
- Baseados em Radix UI (WAI-ARIA compliant)
- Totalmente customizados com Tailwind CSS

---

### 5. **Tailwind CSS**
**Utility-first CSS framework:**
- Configuração customizada com cores do design system
- Animações personalizadas (`animate-blob`)
- Responsive design com breakpoints

---

## 🏗️ Arquitetura do Projeto

### Feature-Based Structure
```
src/features/
├── shorten/      # Encurtamento de URLs
│   ├── CreateLinkForm.tsx
│   ├── ShortLinkCard.tsx
│   ├── schema.ts      # Validação Zod
│   └── api.ts         # React Query hooks
├── stats/        # Estatísticas e gráficos
│   ├── LinkStatsPage.tsx
│   ├── charts/
│   │   └── Clicks7DaysChart.tsx  # 📊 Gráfico Recharts
│   └── api.ts
└── ...
```

**Vantagens:**
- ✅ Escalável (adicionar features sem mexer em código existente)
- ✅ Co-localização (tudo relacionado à feature fica junto)
- ✅ Fácil manutenção
- ✅ Reutilização de código

---

## 🔧 Stack Técnica Completa

| Categoria | Tecnologia | Versão | Propósito |
|-----------|-----------|--------|-----------|
| **Core** | React | 19.1.1 | UI Library |
| | TypeScript | 5.9.2 | Type Safety |
| | Vite | 7.1.7 | Build Tool (super rápido) |
| **Routing** | React Router | 7.9.3 | SPA Navigation |
| **State Management** | TanStack Query | 5.90.2 | Server State |
| **Forms** | React Hook Form | 7.63.0 | Form State |
| | Zod | 4.1.11 | Schema Validation |
| **HTTP** | Axios | 1.12.2 | HTTP Client |
| **UI/Styling** | Tailwind CSS | 4.1.13 | Styling |
| | shadcn/ui | - | Component Library |
| | Radix UI | - | Headless Components |
| | Lucide React | 0.544.0 | Icons |
| **Data Viz** | Recharts | 3.2.1 | Charts & Graphs |
| **Utils** | dayjs | 1.11.18 | Date Formatting |
| | class-variance-authority | 0.7.1 | Component Variants |
| **Testing** | Vitest | 3.2.4 | Test Runner |
| | Testing Library | 16.3.0 | React Testing |
| | MSW | 2.11.3 | API Mocking |
| **Code Quality** | ESLint | 9.36.0 | Linting |
| | Prettier | 3.6.2 | Code Formatting |
| | Husky | 9.1.7 | Git Hooks |

---

## 🎨 Design System - Componentes Chave

### 1. Cards Glassmorphism
```tsx
className="backdrop-blur-xl bg-slate-800/60 border-slate-700/50
           shadow-2xl shadow-purple-900/20
           hover:shadow-purple-500/30 transition-all"
```

### 2. Botões com Gradiente
```tsx
className="bg-gradient-to-r from-purple-600 to-pink-600
           hover:from-purple-700 hover:to-pink-700
           shadow-lg shadow-purple-500/50
           hover:-translate-y-0.5 active:scale-95"
```

### 3. Textos com Gradiente
```tsx
className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400
           bg-clip-text text-transparent"
```

### 4. Animações Customizadas
```css
@keyframes animate-blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}
```

---

## 📊 Gráficos - Detalhes Técnicos

### Clicks7DaysChart.tsx

**Características:**
1. **Cores Variadas**: 7 gradientes diferentes (um por dia)
2. **Efeito Glow**: SVG filter com `feGaussianBlur`
3. **Tooltip Customizado**: Componente React com glassmorphism
4. **Animações**: 800ms de entrada suave
5. **Responsivo**: `ResponsiveContainer` do Recharts
6. **Dark Theme**: Eixos, grid e labels em tons de slate

**Código Chave:**
```tsx
const COLORS = [
  '#6366f1', // indigo
  '#8b5cf6', // violet
  '#a855f7', // purple
  '#c084fc', // purple-400
  '#d946ef', // fuchsia
  '#e879f9', // fuchsia-400
  '#f0abfc'  // fuchsia-300
]

// Cada barra recebe um gradiente único
{formattedData.map((entry, index) => (
  <Cell
    fill={`url(#gradient${index % COLORS.length})`}
    filter="url(#glow)"
  />
))}
```

---

## 🚀 Features Implementadas

### ✅ Página Inicial (HomePage)
- Hero section com gradientes
- Formulário de criação de link
- Cards de features (Rápido, Seguro, Estatísticas)
- Background animado

### ✅ Estatísticas (LinkStatsPage)
- Card de informações do link
- Card de total de cliques com métricas (Média/Dia, Hoje)
- Gráfico dos últimos 7 dias
- Animações e efeitos visuais
- Botão para abrir link encurtado

### ✅ Busca de Estatísticas (StatsSearchPage)
- Formulário de busca por código
- Visualização de estatísticas
- Tratamento de erros
- Loading states

### ✅ Health Check
- Status da API em tempo real
- Indicadores visuais

---

## 🎯 Destaques para a Apresentação

### 1. **Experiência do Usuário**
- ✨ Interface moderna e atraente
- 🎨 Design system consistente
- 📱 Totalmente responsivo
- ⚡ Performance otimizada (Vite)
- 🔄 Feedback visual em todas as ações

### 2. **Código de Qualidade**
- 📝 TypeScript em 100% do código
- 🧪 Testes com Vitest
- 🎨 ESLint + Prettier
- 📦 Arquitetura modular
- 🔒 Validação type-safe com Zod

### 3. **Boas Práticas**
- ♻️ Componentes reutilizáveis
- 🎯 Separação de responsabilidades
- 🔄 State management adequado (React Query)
- 📊 Visualização de dados profissional
- 🎭 Mocking de API para desenvolvimento

### 4. **Performance**
- ⚡ Build otimizado com Vite
- 💾 Cache inteligente com TanStack Query
- 🎨 CSS utility-first (Tailwind)
- 📦 Code splitting automático
- 🖼️ Lazy loading de componentes

---

## 🎤 Pontos para Destacar na Apresentação

### Background Animado
> "Implementamos um background dinâmico com 3 blobs animados usando gradientes radiais e CSS animations. O efeito de `mix-blend-lighten` cria uma interação visual única entre os elementos."

### Gráficos com Recharts
> "Escolhemos Recharts por ser nativa para React e permitir customização total. Implementamos gradientes SVG individuais para cada barra, filtros de glow, e um tooltip totalmente customizado seguindo nosso design system."

### Arquitetura Feature-Based
> "Organizamos o código por features, não por tipo de arquivo. Isso facilita a escalabilidade - podemos adicionar novas funcionalidades sem impactar o código existente."

### Type Safety
> "Todo o projeto é TypeScript com validação Zod nos formulários. Isso elimina bugs em runtime e melhora a experiência de desenvolvimento com autocomplete e IntelliSense."

### Estado do Servidor
> "Usamos TanStack Query para gerenciar o estado do servidor. Ele fornece cache inteligente, refetch automático, e estados de loading/error sem código boilerplate."

---

## 📈 Métricas do Projeto

- **Componentes**: ~30+
- **Features**: 4 principais (Shorten, Stats, Audit, Health)
- **Rotas**: 7
- **Bibliotecas**: 25+ dependências
- **Type Safety**: 100% TypeScript
- **Linhas de código**: ~3000+

---

## 🔮 Próximos Passos (Roadmap)

1. ✅ ~~Implementar design system completo~~
2. ✅ ~~Adicionar gráficos de estatísticas~~
3. 🚧 Testes E2E com Playwright
4. 🚧 Internacionalização (i18n)
5. 🚧 PWA (Progressive Web App)
6. 🚧 Analytics integrado
7. 🚧 Modo claro/escuro toggle

---

## 💡 Perguntas Frequentes

**Q: Por que Recharts e não Chart.js?**
A: Recharts é construída especificamente para React, usa componentes declarativos, e permite customização total com SVG. Chart.js é baseada em Canvas e tem uma API imperativa.

**Q: Por que TanStack Query?**
A: Elimina a necessidade de gerenciar estado do servidor manualmente. Fornece cache, refetch, invalidação, e muito mais out-of-the-box.

**Q: Como é feito o background animado?**
A: 3 divs absolutas com `bg-gradient-to-br`, `filter: blur-3xl`, `mix-blend-lighten`, e animação CSS `@keyframes animate-blob` com transforms.

**Q: O projeto é acessível?**
A: Sim! Usamos Radix UI como base, que é WAI-ARIA compliant. Todos os componentes têm suporte a teclado e screen readers.

---

## 📞 Contato

**Kleber Rhuan**
- Email: kleber_rhuan@hotmail.com
- Website: kleberrhuan.com

---

**Desenvolvido com 💜 por Kleber Rhuan**
© 2025 Todos os direitos reservados
