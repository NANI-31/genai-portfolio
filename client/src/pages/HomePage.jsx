import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router'
import { NAV_ITEMS } from '@/config/navigation'
import { SITE_CONFIG } from '@/config/site'
import { useLenisScroll } from '@/hooks/useLenisScroll'
import { AiArtOfEngineeringSection } from '@/sections/AiArtOfEngineeringSection'
import { ContactSection } from '@/sections/ContactSection'
import { EthosSection } from '@/sections/EthosSection'
import { FeaturedProjectsSection } from '@/sections/FeaturedProjectsSection'
import { HeroSection } from '@/sections/HeroSection'
import { OurWorkGallerySection } from '@/sections/OurWorkGallerySection'
import { TechDirectorySection } from '@/sections/TechDirectorySection'
import { TimelineFaqSection } from '@/sections/TimelineFaqSection'
import { ValuesWheelSection } from '@/sections/ValuesWheelSection'
import { setActiveSectionId } from '@/store/slices/uiSlice'

const SECTION_IDS = ['hero', ...NAV_ITEMS.map((item) => item.targetId)]

export default function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { scrollTo } = useLenisScroll()

  useEffect(() => {
    document.title = SITE_CONFIG.seo.title
  }, [])

  useEffect(() => {
    const targetId = location.state?.scrollTo
    if (!targetId) return undefined

    const rafId = window.requestAnimationFrame(() => {
      scrollTo(`#${targetId}`, { offset: -72 })
      navigate(location.pathname, { replace: true, state: null })
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [location.pathname, location.state, navigate, scrollTo])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined

    let rafId = null
    let lastActiveId = null

    const updateActiveSection = () => {
      rafId = null
      const probeY = Math.max(120, window.innerHeight * 0.35)
      const sections = SECTION_IDS.map((id) => ({
        id,
        el: document.getElementById(id),
      })).filter((item) => item.el)

      if (!sections.length) return

      let nextActiveId = sections[0].id
      for (const { id, el } of sections) {
        if (el.getBoundingClientRect().top <= probeY) {
          nextActiveId = id
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
      if (atBottom) {
        nextActiveId = sections[sections.length - 1].id
      }

      if (nextActiveId !== lastActiveId) {
        lastActiveId = nextActiveId
        dispatch(setActiveSectionId(nextActiveId))
      }
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [dispatch])

  return (
    <div className="relative bg-blush">
      <HeroSection />
      <EthosSection />
      <ValuesWheelSection />
      <TechDirectorySection />
      <FeaturedProjectsSection />
      <OurWorkGallerySection />
      <AiArtOfEngineeringSection />
      <TimelineFaqSection />
      <ContactSection />
    </div>
  )
}
