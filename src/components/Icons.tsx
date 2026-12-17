import type { SVGProps } from 'react'
import type { Service } from '../data/site'

type P = SVGProps<SVGSVGElement>
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
  </svg>
)
export const CheckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)
export const ShieldIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)
export const ClockIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
)
export const PinIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)
export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
)
export const StarIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z" />
  </svg>
)
export const InstagramIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>
)

const serviceIcons: Record<Service['icon'], (p: P) => React.ReactElement> = {
  rat: (p) => (
    <svg {...base} {...p}>
      <path d="M4 17c0-4 3-8 8-8 3 0 5 1.5 6 3.5l2.5.5-1 2H18c0 1.5-1.5 3-4 3H6" />
      <path d="M6 17c-2 0-3 1-3 2.5S4.5 22 7 21" />
      <circle cx="16.5" cy="12.5" r=".6" fill="currentColor" />
      <path d="M14 9.5c0-1.5 1-3 2.5-3S18 8 17.5 9.5" />
    </svg>
  ),
  bug: (p) => (
    <svg {...base} {...p}>
      <ellipse cx="12" cy="14" rx="5" ry="7" />
      <path d="M12 7V4M9 4l1.5 3M15 4l-1.5 3M7 11H3M7 15H3M8 19l-3 2M17 11h4M17 15h4M16 19l3 2M12 9v12" />
    </svg>
  ),
  bed: (p) => (
    <svg {...base} {...p}>
      <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8M2 16h20M6 10V6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4" />
    </svg>
  ),
  wasp: (p) => (
    <svg {...base} {...p}>
      <ellipse cx="12" cy="15" rx="4" ry="6" />
      <path d="M8.5 13h7M8.5 16.5h7M12 9V6M10 3.5 12 6l2-2.5M8 10C5 8 3 9 3 11s3 2 5 1M16 10c3-2 5-1 5 1s-3 2-5 1" />
    </svg>
  ),
  spray: (p) => (
    <svg {...base} {...p}>
      <rect x="6" y="9" width="8" height="13" rx="2" />
      <path d="M8 9V6h4v3M12 6h3l2-2M18 7h.01M20 5h.01M20 9h.01M18 11h.01" />
    </svg>
  ),
  bird: (p) => (
    <svg {...base} {...p}>
      <path d="M16 7h.01M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.3-2.3L2 20" />
      <path d="m20 7 2 .5-2 .5M10 18v3M14 17.8V21" />
    </svg>
  ),
  caterpillar: (p) => (
    <svg {...base} {...p}>
      <circle cx="4.5" cy="15" r="2.5" />
      <circle cx="9.5" cy="15" r="2.5" />
      <circle cx="14.5" cy="15" r="2.5" />
      <circle cx="19" cy="12" r="2.8" />
      <path d="M18 9.3 17 6.5M20.5 9.5l1-2.8M4.5 17.5V20M9.5 17.5V20M14.5 17.5V20" />
    </svg>
  ),
  box: (p) => (
    <svg {...base} {...p}>
      <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
      <path d="m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5" />
    </svg>
  ),
}

export function ServiceIcon({ name, ...p }: { name: Service['icon'] } & P) {
  const Icon = serviceIcons[name]
  return <Icon {...p} />
}
export const AwardIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="9" r="6" />
    <path d="m8.5 13.8-1.5 8.2 5-3 5 3-1.5-8.2" />
  </svg>
)
export const LeafIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M11 20A7 7 0 0 1 4 13c0-6 6-10 16-10 0 10-4 17-9 17Z" />
    <path d="M4 21c3-5 6-8 11-11" />
  </svg>
)
