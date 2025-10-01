import { createBrowserRouter } from 'react-router-dom'
import { HomePage } from '@/pages/HomePage'
import { NotFound } from '@/pages/NotFound'
import { StatsSearchPage } from '@/pages/StatsSearchPage'
import { LinkStatsPage } from '@/features/stats'
import { RankingPage } from '@/features/stats/RankingPage'
import { HealthPage } from '@/features/health'
import { Layout } from '@/components/Layout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <HomePage />
      </Layout>
    ),
  },
  {
    path: '/stats',
    element: (
      <Layout>
        <StatsSearchPage />
      </Layout>
    ),
  },
  {
    path: '/ranking',
    element: (
      <Layout>
        <RankingPage />
      </Layout>
    ),
  },
  {
    path: '/links/:code',
    element: (
      <Layout>
        <LinkStatsPage />
      </Layout>
    ),
  },
  {
    path: '/health',
    element: (
      <Layout>
        <HealthPage />
      </Layout>
    ),
  },
  {
    path: '*',
    element: (
      <Layout>
        <NotFound />
      </Layout>
    ),
  },
])
