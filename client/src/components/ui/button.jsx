import { cn } from '@/lib/cn'

export function EditorialButton({
  variant = 'forest',
  size = 'md',
  className,
  children,
  ...props
}) {
  const variants = {
    forest:
      'bg-forest text-blush border border-forest hover:bg-forest-deep hover:border-forest-deep',
    blush:
      'bg-blush text-forest-deep border border-sage-border hover:bg-white',
    outline:
      'bg-transparent text-forest-deep border border-sage-border hover:border-forest hover:bg-forest/5',
    outlineLight:
      'bg-transparent text-blush border border-blush/35 hover:border-blush hover:bg-blush/10',
  }

  const sizes = {
    sm: 'h-9 px-4 text-xs',
    md: 'h-11 px-6 text-sm',
    lg: 'h-13 px-7 text-base',
  }

  return (
    <button
      type="button"
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-serif font-bold tracking-tight transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant] || variants.forest,
        sizes[size] || sizes.md,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
