// Minimal stroked icon set — 24x24, currentColor.
const s = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const Check = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

export const Arrow = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowUpRight = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
)

export const Headset = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M4 13a8 8 0 0116 0" />
    <path d="M4 13v3a2 2 0 002 2h1v-6H6a2 2 0 00-2 1zM20 13v3a2 2 0 01-2 2h-1v-6h1a2 2 0 012 1z" />
    <path d="M18 18v1a3 3 0 01-3 3h-3" />
  </svg>
)

export const Handshake = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M11 17l2 2a1.5 1.5 0 002-2M13 19l1.5 1.5a1.4 1.4 0 002-2M9 15l1.5 1.5a1.4 1.4 0 01-2 2L7 17" />
    <path d="M3 7l4-1 5 3 2-1 3 1 4 1M3 7v7l3 3M21 8v6l-3 3" />
  </svg>
)

export const Chip = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <rect x="7" y="7" width="10" height="10" rx="1.5" />
    <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
  </svg>
)

export const Shield = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M12 3l7 3v5c0 4.4-3 8.4-7 10-4-1.6-7-5.6-7-10V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

export const Layers = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M12 3l9 5-9 5-9-5 9-5z" />
    <path d="M3 13l9 5 9-5M3 17l9 5 9-5" />
  </svg>
)

export const Cloud = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.5 1.5A3.5 3.5 0 0117 18H7z" />
  </svg>
)

export const Whatsapp = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z" />
    <path d="M12 2a10 10 0 00-8.6 15.06L2 22l5.05-1.32A10 10 0 1012 2zm0 18.2a8.17 8.17 0 01-4.16-1.14l-.3-.18-3 .78.8-2.92-.2-.3A8.2 8.2 0 1112 20.2z" />
  </svg>
)

export const Mail = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
)

export const Pin = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M12 21s7-6.3 7-11a7 7 0 10-14 0c0 4.7 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

export const Sparkle = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />
  </svg>
)
