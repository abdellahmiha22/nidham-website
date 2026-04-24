export const GHL = ({ height = 24, width = 120, className }: { height?: number; width?: number; className?: string }) => (
  <svg height={height} width={width} className={className} viewBox="0 0 160 32" fill="currentColor">
    <rect x="0" y="4" width="24" height="24" rx="6" fill="currentColor" opacity="0.9"/>
    <text x="7" y="21" fontSize="13" fontFamily="sans-serif" fontWeight="700" fill="white">G</text>
    <text x="34" y="22" fontSize="15" fontFamily="sans-serif" fontWeight="600" fill="currentColor">GoHighLevel</text>
  </svg>
)
