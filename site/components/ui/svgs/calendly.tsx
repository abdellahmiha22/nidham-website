export const Calendly = ({ height = 24, width = 90, className }: { height?: number; width?: number; className?: string }) => (
  <svg height={height} width={width} className={className} viewBox="0 0 120 32" fill="currentColor">
    <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 6v10l6 3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <text x="38" y="22" fontSize="16" fontFamily="sans-serif" fontWeight="500" fill="currentColor">Calendly</text>
  </svg>
)
