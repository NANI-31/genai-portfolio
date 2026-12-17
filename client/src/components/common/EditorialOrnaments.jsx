import { cn } from '@/lib/cn'

export function WavyFlourish({ flip = false, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 14"
      fill="none"
      className={cn(
        'h-3 w-12 shrink-0 text-burgundy/60 sm:w-16',
        flip && '-scale-x-100',
        className,
      )}
    >
      <path
        d="M2 7H78M78 7L72 3M78 7L72 11"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="88" cy="7" r="2.5" fill="currentColor" />
    </svg>
  )
}

export function HeroBotanicalArt({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 760"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
    >
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <circle cx="600" cy="360" r="280" strokeDasharray="4 6" opacity="0.22" />
        <circle cx="600" cy="360" r="185" opacity="0.16" />

        <path d="M220 220L430 300L600 180L780 285L980 210" opacity="0.22" />
        <path d="M240 500L430 420L600 540L780 435L965 515" opacity="0.22" />
        <path d="M430 300L430 420M780 285L780 435M600 180L600 540" opacity="0.18" />
        <path d="M430 300L600 360L780 285M430 420L600 360L780 435" opacity="0.26" />

        {[
          [220, 220],
          [430, 300],
          [600, 180],
          [780, 285],
          [980, 210],
          [240, 500],
          [430, 420],
          [600, 540],
          [780, 435],
          [965, 515],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="10" opacity="0.2" />
            <circle cx={cx} cy={cy} r="3.5" fill="currentColor" opacity="0.3" />
          </g>
        ))}

        <circle cx="600" cy="360" r="18" opacity="0.28" />
        <circle cx="600" cy="360" r="6" fill="currentColor" opacity="0.35" />
      </g>
    </svg>
  )
}

export function TarotSigilArtwork({ variant = 'genai', className }) {
  if (variant === 'ml') {
    return (
      <svg aria-hidden="true" viewBox="0 0 140 160" fill="none" className={className}>
        <g stroke="currentColor" strokeWidth="1.25">
          <rect x="24" y="34" width="92" height="92" rx="14" opacity="0.4" />
          <path d="M28 110C48 98 62 72 78 58C92 46 104 42 114 38" />
          <circle cx="42" cy="96" r="4" fill="currentColor" />
          <circle cx="64" cy="70" r="4" fill="currentColor" />
          <circle cx="86" cy="54" r="4" fill="currentColor" />
          <circle cx="106" cy="44" r="4" fill="currentColor" />
          <path d="M70 14V146M14 80H126" opacity="0.25" strokeDasharray="3 4" />
        </g>
      </svg>
    )
  }

  if (variant === 'frontend') {
    return (
      <svg aria-hidden="true" viewBox="0 0 140 160" fill="none" className={className}>
        <g stroke="currentColor" strokeWidth="1.25">
          <polygon points="70,18 118,48 118,112 70,142 22,112 22,48" opacity="0.65" />
          <polygon points="70,36 102,56 102,104 70,124 38,104 38,56" opacity="0.45" />
          <circle cx="70" cy="80" r="16" />
          <path d="M70 18V142M22 48L118 112M118 48L22 112" opacity="0.3" />
        </g>
      </svg>
    )
  }

  if (variant === 'backend' || variant === 'fullstack') {
    return (
      <svg aria-hidden="true" viewBox="0 0 140 160" fill="none" className={className}>
        <g stroke="currentColor" strokeWidth="1.25">
          <ellipse cx="70" cy="42" rx="40" ry="14" />
          <path d="M30 42V118C30 126 48 132 70 132C92 132 110 126 110 118V42" />
          <path d="M30 68C30 76 48 82 70 82C92 82 110 76 110 68" opacity="0.65" />
          <path d="M30 94C30 102 48 108 70 108C92 108 110 102 110 94" opacity="0.65" />
        </g>
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 140 160" fill="none" className={className}>
      <g stroke="currentColor" strokeWidth="1.25">
        <circle cx="70" cy="80" r="44" opacity="0.45" />
        <circle cx="70" cy="80" r="24" opacity="0.7" />
        <circle cx="70" cy="36" r="5" fill="currentColor" />
        <circle cx="114" cy="80" r="5" fill="currentColor" />
        <circle cx="70" cy="124" r="5" fill="currentColor" />
        <circle cx="26" cy="80" r="5" fill="currentColor" />
        <path d="M70 36L114 80L70 124L26 80Z" opacity="0.55" />
        <circle cx="70" cy="80" r="6" fill="currentColor" />
      </g>
    </svg>
  )
}

function BotanicalBloomCrest() {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <g style={{ opacity: 'var(--tarot-crest-opacity, 0.55)', transition: 'opacity 450ms ease' }}>
      <g transform="translate(66 132)">
        {petals.map((deg) => (
          <path
            key={`l-${deg}`}
            d="M0 0 C-10 -22 -8 -44 0 -52 C8 -44 10 -22 0 0 Z"
            transform={`rotate(${deg})`}
            fill="var(--tarot-crest, #9eb6a6)"
            stroke="var(--tarot-crest-stroke, #5f7b69)"
            strokeWidth="1"
          />
        ))}
        <circle
          cx="0"
          cy="0"
          r="10"
          fill="var(--tarot-crest-center, #c9d6cd)"
          stroke="var(--tarot-crest-stroke, #5f7b69)"
          strokeWidth="1"
        />
      </g>
      <g transform="translate(194 132)">
        {petals.map((deg) => (
          <path
            key={`r-${deg}`}
            d="M0 0 C-10 -22 -8 -44 0 -52 C8 -44 10 -22 0 0 Z"
            transform={`rotate(${deg})`}
            fill="var(--tarot-crest, #9eb6a6)"
            stroke="var(--tarot-crest-stroke, #5f7b69)"
            strokeWidth="1"
          />
        ))}
        <circle
          cx="0"
          cy="0"
          r="10"
          fill="var(--tarot-crest-center, #c9d6cd)"
          stroke="var(--tarot-crest-stroke, #5f7b69)"
          strokeWidth="1"
        />
      </g>
      <path
        d="M52 104 C36 80 34 52 46 36 C58 50 62 76 58 102 Z M208 104 C224 80 226 52 214 36 C202 50 198 76 202 102 Z"
        fill="var(--tarot-crest-leaf, #a8bfb0)"
        stroke="var(--tarot-crest-stroke, #5f7b69)"
        strokeWidth="1"
      />
      <path
        d="M84 82 C76 56 84 30 98 20 C106 36 102 62 92 84 Z M176 82 C184 56 176 30 162 20 C154 36 158 62 168 84 Z"
        fill="var(--tarot-crest-leaf, #a8bfb0)"
        stroke="var(--tarot-crest-stroke, #5f7b69)"
        strokeWidth="1"
      />
    </g>
  )
}

function ArchitecturalCrest() {
  return (
    <g style={{ opacity: 'var(--tarot-crest-opacity, 0.55)', transition: 'opacity 450ms ease' }}>
      <circle
        cx="130"
        cy="126"
        r="88"
        fill="var(--tarot-crest-leaf, #a8bfb0)"
        fillOpacity="0.35"
        stroke="var(--tarot-crest-stroke, #5f7b69)"
        strokeWidth="1.1"
      />
      <circle
        cx="130"
        cy="126"
        r="74"
        fill="none"
        stroke="var(--tarot-crest-stroke, #5f7b69)"
        strokeWidth="0.9"
        strokeDasharray="3 4"
      />
      <path
        d="M52 178 C42 146 42 108 62 76 C72 96 72 130 68 176 Z M208 178 C218 146 218 108 198 76 C188 96 188 130 192 176 Z"
        fill="var(--tarot-crest, #9ab3a2)"
        stroke="var(--tarot-crest-stroke, #5f7b69)"
        strokeWidth="1"
      />
      <path
        d="M78 72 L96 42 L114 66 Z M182 72 L164 42 L146 66 Z"
        fill="var(--tarot-crest-center, #b2c6b9)"
        stroke="var(--tarot-crest-stroke, #5f7b69)"
        strokeWidth="1"
      />
      <rect
        x="86"
        y="40"
        width="88"
        height="14"
        rx="4"
        fill="var(--tarot-crest-leaf, #a8bfb0)"
        stroke="var(--tarot-crest-stroke, #5f7b69)"
        strokeWidth="1"
      />
    </g>
  )
}

export function TarotDomainIllustration({ variant = 'genai', className }) {
  if (variant === 'ml') {
    return (
      <svg aria-hidden="true" viewBox="0 0 260 270" fill="none" className={className}>
        <ArchitecturalCrest />
        <g stroke="var(--tarot-ink, #18241d)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M44 270 L54 236 H206 L216 270 Z" fill="var(--tarot-base, #213128)" strokeWidth="1.6" />
          <path d="M62 236 L70 218 H190 L198 236 Z" fill="var(--tarot-mid, #3a4c42)" strokeWidth="1.4" />
          <rect x="122" y="88" width="16" height="130" fill="var(--tarot-base, #26372e)" strokeWidth="1.5" />
          <rect x="126" y="92" width="5" height="122" fill="var(--tarot-accent-fill, #899b90)" stroke="none" />
          <circle cx="130" cy="84" r="14" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.6" />
          <circle cx="130" cy="84" r="5" fill="var(--tarot-ink, #18241d)" />
          <path d="M56 102 Q130 78 204 102" fill="none" strokeWidth="3.2" />
          <path d="M56 102 L40 162 M56 102 L72 162 M204 102 L188 162 M204 102 L220 162" strokeWidth="1.1" />
          <path d="M36 162 Q56 184 76 162 Z" fill="var(--tarot-mid, #314239)" strokeWidth="1.5" />
          <path d="M184 162 Q204 184 224 162 Z" fill="var(--tarot-mid, #314239)" strokeWidth="1.5" />
          <polygon points="56,128 70,152 42,152" fill="var(--tarot-tone, #cfd8d2)" strokeWidth="1.3" />
          <circle cx="204" cy="144" r="13" fill="var(--tarot-tone, #cfd8d2)" strokeWidth="1.3" />
          <path
            d="M84 218 C104 206 116 168 130 144 C144 120 156 108 176 102"
            stroke="var(--tarot-light, #eef3ef)"
            strokeWidth="2.4"
          />
          <circle cx="96" cy="204" r="5" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
          <circle cx="116" cy="170" r="5" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
          <circle cx="144" cy="122" r="5" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
          <circle cx="168" cy="105" r="5" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
          <path d="M74 246 H186 M66 258 H194" stroke="var(--tarot-hatch, #9eb1a5)" strokeWidth="0.9" />
        </g>
      </svg>
    )
  }

  if (variant === 'frontend') {
    return (
      <svg aria-hidden="true" viewBox="0 0 260 270" fill="none" className={className}>
        <BotanicalBloomCrest />
        <g stroke="var(--tarot-ink, #18241d)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M56 270 L68 232 H192 L204 270 Z" fill="var(--tarot-base, #1e2d25)" strokeWidth="1.6" />
          <path d="M76 232 L86 212 H174 L184 232 Z" fill="var(--tarot-mid, #3a4c42)" strokeWidth="1.4" />
          <ellipse cx="130" cy="134" rx="74" ry="26" transform="rotate(-18 130 134)" strokeWidth="1.2" strokeDasharray="4 4" />
          <ellipse cx="130" cy="134" rx="74" ry="26" transform="rotate(18 130 134)" strokeWidth="1.2" />
          <polygon points="130,52 184,96 172,168 130,202 88,168 76,96" fill="var(--tarot-base, #2c3d34)" strokeWidth="1.6" />
          <polygon points="130,52 184,96 130,126 76,96" fill="var(--tarot-light, #e8eeea)" strokeWidth="1.4" />
          <polygon points="76,96 130,126 130,202 88,168" fill="var(--tarot-mid, #516359)" strokeWidth="1.4" />
          <polygon points="184,96 172,168 130,202 130,126" fill="var(--tarot-deep, #1d2b23)" strokeWidth="1.4" />
          <polygon points="130,82 156,104 148,148 130,164 112,148 104,104" fill="none" stroke="var(--tarot-tone, #cfd8d2)" strokeWidth="1" opacity="0.7" />
          <line x1="130" y1="30" x2="130" y2="52" strokeWidth="1.4" />
          <circle cx="130" cy="26" r="4.5" fill="var(--tarot-ink, #18241d)" />
          <circle cx="62" cy="154" r="4" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.3" />
          <circle cx="198" cy="114" r="4" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.3" />
          <path d="M74 244 H186 M68 258 H192" stroke="var(--tarot-hatch, #9eb1a5)" strokeWidth="0.9" />
        </g>
      </svg>
    )
  }

  if (variant === 'backend' || variant === 'fullstack') {
    return (
      <svg aria-hidden="true" viewBox="0 0 260 270" fill="none" className={className}>
        <ArchitecturalCrest />
        <g stroke="var(--tarot-ink, #18241d)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 270 L50 240 H210 L220 270 Z" fill="var(--tarot-base, #1c2a22)" strokeWidth="1.6" />
          <path d="M58 240 L66 222 H194 L202 240 Z" fill="var(--tarot-mid, #3a4c42)" strokeWidth="1.4" />
          <path d="M72 222 V108 C72 74 188 74 188 108 V222 Z" fill="var(--tarot-base, #27382f)" strokeWidth="1.6" />
          <path d="M84 222 V114 C84 88 176 88 176 114 V222 Z" fill="var(--tarot-light, #e6ece8)" strokeWidth="1.4" />
          <ellipse cx="130" cy="112" rx="46" ry="14" fill="var(--tarot-tone, #c7d3cb)" strokeWidth="1.4" />
          <path d="M84 146 C84 156 176 156 176 146" fill="none" strokeWidth="1.4" />
          <path d="M84 180 C84 190 176 190 176 180" fill="none" strokeWidth="1.4" />
          <path d="M98 124 V222 M114 128 V222 M146 128 V222 M162 124 V222" stroke="var(--tarot-mid, #53655b)" strokeWidth="0.9" />
          <path d="M112 222 V176 C112 164 148 164 148 176 V222 Z" fill="var(--tarot-deep, #1b2821)" strokeWidth="1.4" />
          <circle cx="130" cy="64" r="14" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.5" />
          <circle cx="130" cy="64" r="5" fill="var(--tarot-ink, #18241d)" />
          <path d="M130 34 V50 M102 64 H116 M144 64 H158" strokeWidth="1.3" />
          <path d="M68 250 H192 M60 260 H200" stroke="var(--tarot-hatch, #9eb1a5)" strokeWidth="0.9" />
        </g>
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 260 270" fill="none" className={className}>
      <BotanicalBloomCrest />
      <g stroke="var(--tarot-ink, #18241d)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 270 C54 222 86 202 130 202 C174 202 206 222 214 270 Z" fill="var(--tarot-base, #1f2e26)" strokeWidth="1.6" />
        <path d="M72 270 C78 236 102 220 130 220 C158 220 182 236 188 270 Z" fill="var(--tarot-mid, #3a4b41)" strokeWidth="1.3" />
        <path d="M112 204 L118 176 H142 L148 204 Z" fill="var(--tarot-tone, #cdd7d0)" strokeWidth="1.4" />
        <circle cx="130" cy="116" r="64" fill="none" strokeWidth="1.2" strokeDasharray="3 4" />
        <circle cx="130" cy="116" r="48" fill="var(--tarot-light, #e8eeea)" strokeWidth="1.6" />
        <circle cx="130" cy="116" r="32" fill="var(--tarot-mid, #314239)" strokeWidth="1.4" />
        <polygon points="130,68 178,116 130,164 82,116" fill="none" stroke="var(--tarot-light, #eef3ef)" strokeWidth="1.2" />
        <circle cx="130" cy="116" r="11" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.5" />
        <circle cx="130" cy="116" r="4" fill="var(--tarot-ink, #18241d)" />
        <circle cx="130" cy="52" r="5.5" fill="var(--tarot-ink, #18241d)" stroke="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
        <circle cx="194" cy="116" r="5.5" fill="var(--tarot-ink, #18241d)" stroke="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
        <circle cx="66" cy="116" r="5.5" fill="var(--tarot-ink, #18241d)" stroke="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
        <circle cx="176" cy="70" r="4.5" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
        <circle cx="84" cy="70" r="4.5" fill="var(--tarot-light, #eef3ef)" strokeWidth="1.4" />
        <path d="M90 254 H170 M80 264 H180" stroke="var(--tarot-hatch, #9eb1a5)" strokeWidth="0.9" />
      </g>
    </svg>
  )
}
