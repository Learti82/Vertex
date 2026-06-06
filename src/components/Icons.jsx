// Lightweight inline SVG icon set (Tabler-style stroke icons).
const S = ({ children, size = 20, className = '', stroke = 1.75, ...p }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...p}
  >
    {children}
  </svg>
)

export const Hexagon = ({ size = 22, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z"
      fill="var(--accent)"
      stroke="var(--accent-light)"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M12 7L16 9.3V14.3L12 16.6L8 14.3V9.3L12 7Z" fill="var(--bg)" />
  </svg>
)

export const Arrow = (p) => (
  <S {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </S>
)
export const ChevronDown = (p) => (
  <S {...p}>
    <path d="M6 9l6 6 6-6" />
  </S>
)
export const ChevronLeft = (p) => (
  <S {...p}>
    <path d="M15 6l-6 6 6 6" />
  </S>
)
export const ChevronRight = (p) => (
  <S {...p}>
    <path d="M9 6l6 6-6 6" />
  </S>
)
export const Check = (p) => (
  <S {...p}>
    <path d="M5 12l5 5L20 7" />
  </S>
)
export const X = (p) => (
  <S {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </S>
)
export const Plus = (p) => (
  <S {...p}>
    <path d="M12 5v14M5 12h14" />
  </S>
)
export const Search = (p) => (
  <S {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </S>
)
export const Menu = (p) => (
  <S {...p}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </S>
)
export const Play = (p) => (
  <S {...p} fill="currentColor" stroke="none">
    <path d="M8 5v14l11-7z" />
  </S>
)
export const Star = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#fbbf24" className={className}>
    <path d="M12 2l2.9 6.3 6.8.7-5.1 4.6 1.4 6.7L12 17.8 6 20.6l1.4-6.7L2.3 9l6.8-.7z" />
  </svg>
)
export const Bolt = (p) => (
  <S {...p}>
    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
  </S>
)
export const Heart = (p) => (
  <S {...p}>
    <path d="M12 21s-7-4.5-9.5-9A5 5 0 0112 5a5 5 0 019.5 7c-2.5 4.5-9.5 9-9.5 9z" />
  </S>
)
export const Eye = (p) => (
  <S {...p}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </S>
)
export const Book = (p) => (
  <S {...p}>
    <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" />
    <path d="M19 17H6a2 2 0 00-2 2" />
  </S>
)
export const Sparkles = (p) => (
  <S {...p}>
    <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15l-1.8-4.2L5.5 9l4.7-1.3z" />
    <path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z" />
  </S>
)
export const Calendar = (p) => (
  <S {...p}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M3 9h18M8 2v4M16 2v4" />
  </S>
)
export const Users = (p) => (
  <S {...p}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20a6 6 0 0112 0M16 6a3 3 0 010 6M21 20a6 6 0 00-4-5.6" />
  </S>
)
export const Chart = (p) => (
  <S {...p}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </S>
)
export const Pen = (p) => (
  <S {...p}>
    <path d="M14 4l6 6L9 21H3v-6z" />
    <path d="M13 5l6 6" />
  </S>
)
export const Linkedin = (p) => (
  <S {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4M12 12v5" />
  </S>
)
export const Twitter = (p) => (
  <S {...p}>
    <path d="M22 5.8a8 8 0 01-2.4.7 4 4 0 001.8-2.2 8 8 0 01-2.5 1A4 4 0 0012 9a11 11 0 01-8-4 4 4 0 001.2 5.3 4 4 0 01-1.8-.5 4 4 0 003.2 4 4 4 0 01-1.8.1 4 4 0 003.7 2.8A8 8 0 012 18.6a11 11 0 006 1.8c7.2 0 11.2-6 11.2-11.3v-.5A8 8 0 0022 5.8z" />
  </S>
)
export const Github = (p) => (
  <S {...p}>
    <path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-3.9a3.4 3.4 0 00-1-2.6c3.3-.4 6.8-1.6 6.8-7.3A5.7 5.7 0 0019.4 4a5.3 5.3 0 00-.1-4S17.9-.4 15 1.5a13 13 0 00-6 0C6-.4 4.6 0 4.6 0a5.3 5.3 0 00-.1 4A5.7 5.7 0 003 8.2c0 5.7 3.5 6.9 6.8 7.3a3.4 3.4 0 00-1 2.6V22" />
  </S>
)
export const Quote = ({ size = 48, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M7 7h4v4c0 2.2-1.8 4-4 4v-2a2 2 0 002-2H7zM15 7h4v4c0 2.2-1.8 4-4 4v-2a2 2 0 002-2h-2z" />
  </svg>
)
export const Shield = (p) => (
  <S {...p}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </S>
)
export const Globe = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
  </S>
)

export default S
