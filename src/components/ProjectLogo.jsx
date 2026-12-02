export default function ProjectLogo({ id, className = 'w-14 h-14' }) {
  switch (id) {
    case 'fluento':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 34c4-12 10-12 14 0s10 12 14 0 8-8 8-8"
            stroke="#EDE6DA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="50" cy="26" r="3.5" fill="#C86442" />
        </svg>
      );
    case 'wastewise':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M22 22h20l-4 24H26l-4-24Z"
            stroke="#EDE6DA"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M18 22h28M27 17h10"
            stroke="#C86442"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'process-performance-analyzer':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect
            x="14"
            y="16"
            width="36"
            height="32"
            rx="4"
            stroke="#EDE6DA"
            strokeWidth="2"
          />
          <path
            d="M20 36l7-8 6 5 11-12"
            stroke="#C86442"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'gesture-flow':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="36" r="9" stroke="#EDE6DA" strokeWidth="2.2" />
          <path
            d="M31 29l15-11m0 0h-8m8 0v8"
            stroke="#C86442"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'revive':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M44 26a14 14 0 1 0 3 11"
            stroke="#EDE6DA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="44" cy="26" r="3" fill="#C86442" />
        </svg>
      );
    case 'decibel-detect':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 36V28M26 42V22M34 46V18M42 40V24M50 35V29"
            stroke="#EDE6DA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="34" cy="18" r="2.8" fill="#C86442" />
        </svg>
      );
  }
}
