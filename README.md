# URL Shortener Frontend

Frontend moderno e responsivo para o serviço de encurtamento de URLs, construído com React, TypeScript e Tailwind CSS.

> 🎨 **Design Destacado**: Interface dark mode com glassmorphism, gradientes animados e visualização de dados profissional com Recharts.

## ✨ Destaques

- 🎨 **Design System Moderno**: Dark theme com gradientes purple/pink/blue e efeitos glassmorphism
- 📊 **Visualização de Dados**: Gráficos interativos customizados com Recharts
- ⚡ **Performance**: Build otimizado com Vite e cache inteligente com TanStack Query
- 🎯 **Type Safety**: 100% TypeScript com validação Zod
- 🏗️ **Arquitetura Escalável**: Feature-based structure para fácil manutenção
- 🎭 **Animações Fluidas**: Background animado com blobs + hover/click effects
- ♿ **Acessível**: Componentes baseados em Radix UI (WAI-ARIA compliant)

## 🚀 Stack Tecnológica

### Core
- **Vite** + **React 19** + **TypeScript** - Base do projeto com build ultra-rápido
- **React Router** - Roteamento SPA
- **TanStack Query** (React Query) - Server state management, cache e sincronização
- **Axios** - Cliente HTTP com interceptors

### UI/UX & Design
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Componentes reutilizáveis e customizáveis
- **Radix UI** - Primitivos acessíveis (headless components)
- **Lucide React** - Ícones modernos
- **Recharts** - 📊 Gráficos e visualizações de dados

### Forms & Validation
- **React Hook Form** - Gerenciamento de formulários performático
- **Zod** - Schema validation type-safe

### Data & Utils
- **dayjs** - Manipulação de datas leve e rápida
- **class-variance-authority** - Variantes de componentes type-safe
- **clsx** + **tailwind-merge** - Composição de classes CSS

### Development & Testing
- **Vitest** + **Testing Library** - Testes unitários e de integração
- **MSW** (Mock Service Worker) - Mocking de API para desenvolvimento
- **ESLint** + **Prettier** - Qualidade de código e formatação
- **Husky** - Git hooks para CI/CD

## 📋 Funcionalidades

### Encurtamento de URLs
- ✅ Criação de links curtos a partir de URLs longas
- ✅ Código personalizado opcional
- ✅ Título e descrição opcionais
- ✅ Validação de formulário com Zod
- ✅ Tratamento de erros (409, 422, 429)
- ✅ Copiar para área de transferência
- ✅ Compartilhamento nativo (Web Share API)

### Estatísticas
- ✅ Total de cliques por link com métricas (Média/Dia, Hoje)
- ✅ Gráfico interativo dos últimos 7 dias (Recharts)
- ✅ Informações detalhadas do link
- ✅ Visualização profissional com gradientes e animações

### Auditoria (Implementação Básica)
- ✅ Top IPs por requisições
- ✅ Logs de auditoria com filtros
- ✅ Estatísticas de operações

### Monitoramento
- ✅ Status de saúde da API

## 🛠️ Instalação e Execução

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <repository-url>
cd url-shortener-frontend

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
```

### Configuração

Edite o arquivo `.env`:

```env
# URL da API backend
VITE_API_BASE_URL=http://localhost:8080

# Ativar mocks (desenvolvimento)
VITE_ENABLE_MSW=false
```

### Desenvolvimento

```bash
# Com mocks (não precisa do backend rodando)
npm run dev
# ou edite .env e defina VITE_ENABLE_MSW=true

# Sem mocks (precisa do backend em http://localhost:8080)
# Defina VITE_ENABLE_MSW=false no .env
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

### Build

```bash
# Build de produção
npm run build

# Preview do build
npm run preview
```

### Testes

```bash
# Executar testes
npm test

# Testes em modo watch
npm run test:watch
```

### Linting e Formatação

```bash
# Lint
npm run lint

# Format
npm run format
```

## 🐳 Docker

### Build da imagem

```bash
docker build -t url-shortener-frontend .
```

### Executar container

```bash
# Com variáveis de ambiente
docker run -p 8080:80 \
  -e VITE_API_BASE_URL=https://api.url-shorter.com \
  url-shortener-frontend
```

### Docker Compose

```yaml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "8080:80"
    environment:
      - VITE_API_BASE_URL=http://backend:8080
    depends_on:
      - backend
```

## 🎨 Design System

### Tema Visual
O projeto utiliza um **dark theme moderno** com paleta de cores baseada em gradientes:

- **Background**: Gradiente `slate-900` → `indigo-950` → `purple-950`
- **Accent Colors**: Purple (`#a855f7`), Pink (`#ec4899`), Blue (`#6366f1`)
- **Cards**: Glassmorphism com `backdrop-blur-xl` e `bg-slate-800/60`
- **Shadows**: Glow effects com `shadow-purple-500/50`

### Animações
- **Animated Blobs**: 3 círculos com gradientes em movimento no background
- **Hover Effects**: Scale, shadow intensification, translate
- **Click Effects**: `active:scale-95` para feedback tátil
- **Transitions**: `transition-all` para suavidade

### Componentes Key
```tsx
// Card Glassmorphism
className="backdrop-blur-xl bg-slate-800/60 border-slate-700/50"

// Botão Gradiente
className="bg-gradient-to-r from-purple-600 to-pink-600"

// Texto Gradiente
className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400
           bg-clip-text text-transparent"
```

## 📊 Visualização de Dados (Recharts)

### Gráfico de Cliques (7 Dias)
- Barras com gradientes individuais (SVG)
- Efeito glow usando filtros SVG
- Tooltip customizado com glassmorphism
- Animações de entrada suaves (800ms)
- Totalmente responsivo

**Tecnologia**: Recharts 3.2.1 (React + D3.js)

```tsx
// Exemplo de implementação
<BarChart data={data}>
  <defs>
    <linearGradient id="barGradient">
      <stop offset="0%" stopColor="#a855f7" />
      <stop offset="100%" stopColor="#ec4899" />
    </linearGradient>
  </defs>
  <Bar dataKey="clicks" fill="url(#barGradient)" />
</BarChart>
```

## 📁 Estrutura do Projeto

### Arquitetura Feature-Based
Código organizado por **features**, não por tipo de arquivo. Facilita escalabilidade e manutenção.

```
src/
├── app/                    # Configuração da aplicação
│   ├── router.tsx         # Rotas
│   ├── providers.tsx      # Providers (Query, etc)
│   └── queryClient.ts     # Configuração TanStack Query
├── components/
│   ├── Layout.tsx         # Layout global (Navbar + Footer)
│   └── ui/                # Componentes shadcn/ui (Button, Card, etc)
├── features/              # ⭐ Features modulares
│   ├── shorten/          # Encurtamento de URLs
│   │   ├── CreateLinkForm.tsx
│   │   ├── ShortLinkCard.tsx
│   │   ├── schema.ts     # Validação Zod
│   │   └── api.ts        # React Query hooks
│   ├── stats/            # 📊 Estatísticas
│   │   ├── LinkStatsPage.tsx
│   │   ├── charts/
│   │   │   └── Clicks7DaysChart.tsx  # Gráfico Recharts
│   │   └── api.ts
│   ├── audit/            # Auditoria
│   │   ├── TopIpsPage.tsx
│   │   ├── LogsPage.tsx
│   │   ├── OperationsPage.tsx
│   │   ├── components/
│   │   └── api.ts
│   └── health/           # Health check
├── lib/                   # Utilitários
│   ├── axios.ts          # Cliente HTTP + interceptors
│   ├── date.ts           # Helpers de data
│   ├── env.ts            # Variáveis de ambiente (type-safe)
│   ├── problemDetails.ts # Tratamento RFC-7807
│   └── utils.ts          # Utilitários gerais (cn, etc)
├── mocks/                 # 🎭 MSW mocks para desenvolvimento
│   ├── handlers.ts
│   ├── browser.ts
│   └── server.ts
├── pages/                 # Páginas principais
│   ├── HomePage.tsx      # Landing page
│   ├── StatsSearchPage.tsx
│   └── NotFound.tsx
├── test/                  # Configuração de testes
│   └── setup.ts
├── types/                 # Tipos TypeScript
│   └── openapi.d.ts      # Tipos gerados do OpenAPI
├── App.tsx
├── main.tsx
└── index.css             # Tailwind + Animações customizadas
```

**Vantagens da Feature-Based Structure:**
- ✅ Co-localização: tudo relacionado fica junto
- ✅ Escalável: adicionar features sem conflitos
- ✅ Manutenção fácil: mudanças isoladas
- ✅ Reusabilidade: componentes compartilhados em `/components`

## 🌐 Deploy

### S3 + CloudFront (AWS)

1. **Build do projeto:**
```bash
npm run build
```

2. **Upload para S3:**
```bash
aws s3 sync dist/ s3://your-bucket-name --delete
```

3. **Configurar CloudFront:**
   - Origin: S3 bucket
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Custom Headers: `X-Content-Type-Options: nosniff`
   - Error Pages: 404 → /index.html (para SPA routing)

4. **Invalidar cache (após deploy):**
```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

### Netlify / Vercel

Conecte o repositório e configure:

**Build settings:**
- Build command: `npm run build`
- Publish directory: `dist`

**Environment variables:**
- `VITE_API_BASE_URL`: URL da API de produção

## 🔧 Troubleshooting

### Erro de CORS

Se encontrar erros de CORS, configure o backend para aceitar requisições do frontend:

```java
@CrossOrigin(origins = "http://localhost:3000")
```

### MSW não funciona

Certifique-se que o Service Worker está registrado:

```bash
# Copiar mockServiceWorker.js para public/
npx msw init public/ --save
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença Apache 2.0. Veja o arquivo LICENSE para mais detalhes.

## 📚 Documentação Adicional

- **[APRESENTACAO.md](./APRESENTACAO.md)** - Guia completo para apresentação do projeto com detalhes técnicos, arquitetura e pontos de destaque

## 👨‍💻 Autor

**Kleber Rhuan**
- Email: kleber_rhuan@hotmail.com

## 🙏 Agradecimentos

- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI incríveis
- [TanStack Query](https://tanstack.com/query) - State management poderoso
- [Recharts](https://recharts.org/) - Biblioteca de gráficos para React
- [Radix UI](https://www.radix-ui.com/) - Primitivos acessíveis
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utility-first

---

**Desenvolvido com 💜 por Kleber Rhuan**

© 2025 Todos os direitos reservados
