import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/cn'

export const Accordion = AccordionPrimitive.Root

export function AccordionItem({ className, ...props }) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        'overflow-hidden rounded-lg border border-sage-border bg-sage transition-colors hover:border-forest/50',
        className,
      )}
      {...props}
    />
  )
}

export function AccordionTrigger({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          'group flex flex-1 cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-serif text-xl font-bold leading-snug text-forest-deep transition sm:px-8 sm:py-5 sm:text-2xl lg:text-3xl',
          className,
        )}
        {...props}
      >
        <span>{children}</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/25 text-forest transition-transform duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-forest group-data-[state=open]:text-blush">
          <Plus className="h-4 w-4" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

export function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Content
      className={cn(
        'overflow-hidden px-6 pb-5 text-sm leading-relaxed text-forest-deep/85 sm:px-8 sm:text-base',
        className,
      )}
      {...props}
    >
      <div className="border-t border-sage-border/80 pt-4">{children}</div>
    </AccordionPrimitive.Content>
  )
}
