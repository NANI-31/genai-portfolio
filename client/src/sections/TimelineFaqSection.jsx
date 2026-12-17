import { useEffect, useRef } from 'react'
import { refreshScrollTriggers } from '@/animations/gsap/scrollPresets'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { TIMELINE_FAQ_ACCORDIONS } from '@/data/sonderMappings'

export function TimelineFaqSection() {
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleAccordionChange = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      refreshScrollTriggers()
    }, 240)
  }

  return (
    <section id="experience" className="relative bg-blush py-20 lg:py-32">
      <div className="sonder-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="sonder-eyebrow text-burgundy">Education, Training &amp; FAQ</p>
            <h2 className="sonder-display mt-3 text-5xl italic uppercase text-burgundy sm:text-7xl lg:text-[5.5rem]">
              Got a Question?
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-forest-deep/80 sm:text-base">
              Academic foundations in Computer Science paired with full-stack certification and production Generative AI engineering practice.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <Accordion
              type="single"
              collapsible
              defaultValue={TIMELINE_FAQ_ACCORDIONS[0]?.id}
              onValueChange={handleAccordionChange}
              className="space-y-3"
            >
              {TIMELINE_FAQ_ACCORDIONS.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>
                    <div className="space-y-1">
                      <span className="font-serif2 block text-[10px] text-burgundy">
                        {item.tag}
                      </span>
                      <span>{item.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p>{item.answer}</p>
                    {item.skills?.length ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-forest/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-forest"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
