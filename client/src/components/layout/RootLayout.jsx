import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { AiChatDrawer } from '@/components/ai/AiChatDrawer'
import { Navbar } from '@/components/layout/Navbar'
import { PageTransition } from '@/components/layout/PageTransition'
import { StickyCtaBar } from '@/components/layout/StickyCtaBar'
import { useAiChat } from '@/hooks/useAiChat'
import { Footer } from '@/sections/FooterSection'

export function RootLayout() {
  const { isDrawerOpen, openChatDrawer, closeChatDrawer } = useAiChat()

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (isDrawerOpen) closeChatDrawer()
        else openChatDrawer()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isDrawerOpen, openChatDrawer, closeChatDrawer])

  return (
    <div className="relative min-h-screen bg-blush text-forest-deep">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-blush"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="relative">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      <Footer />
      <StickyCtaBar />
      <AiChatDrawer />
    </div>
  )
}
