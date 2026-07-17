import { lazy, Suspense } from 'react'
import './index.css'
import { Analytics } from '@vercel/analytics/react'
import { LoadingProvider } from './context/LoadingContext'
import LoadingScreenWrapper from './components/ui/LoadingScreenWrapper'

const MainContainer = lazy(() => import('./components/MainContainer'))

export default function App() {
  return (
    <LoadingProvider>
      <LoadingScreenWrapper />
      <Suspense fallback={null}>
        <MainContainer />
      </Suspense>
      <Analytics />
    </LoadingProvider>
  )
}
