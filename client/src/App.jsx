import { MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router'
import { LenisProvider } from '@/animations/lenis/LenisProvider'
import ErrorBoundary from '@/components/common/ErrorBoundary'
import { RootLayout } from '@/components/layout/RootLayout'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ROUTE_PATHS } from '@/config/navigation'
import HomePage from '@/pages/HomePage'
import { store } from '@/store'

const ProjectDetailPage = lazy(() => import('@/pages/ProjectDetailPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

function RouteFallback() {
  return (
    <div className="sonder-container flex min-h-[60vh] items-center justify-center">
      <span className="sonder-eyebrow text-burgundy">Loading view...</span>
    </div>
  )
}

export default function App() {
  return (
    <Provider store={store}>
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={150}>
          <ErrorBoundary>
            <BrowserRouter>
              <LenisProvider>
                <Routes>
                  <Route element={<RootLayout />}>
                    <Route index element={<HomePage />} />
                    <Route
                      path={ROUTE_PATHS.PROJECT_DETAIL}
                      element={
                        <Suspense fallback={<RouteFallback />}>
                          <ProjectDetailPage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="*"
                      element={
                        <Suspense fallback={<RouteFallback />}>
                          <NotFoundPage />
                        </Suspense>
                      }
                    />
                  </Route>
                </Routes>
              </LenisProvider>
            </BrowserRouter>
          </ErrorBoundary>
        </TooltipProvider>
      </MotionConfig>
    </Provider>
  )
}
