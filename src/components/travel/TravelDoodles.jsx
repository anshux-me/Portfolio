export function TitleUnderline({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 16"
      fill="none"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M3 10.5C38 5.5 76 13 114 8C152 3 185 11.5 217 7"
        stroke="#D9784F"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FaintMountainLine({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 52"
      fill="none"
      className={className}
      preserveAspectRatio="xMidYMax slice"
    >
      <path
        d="M0 44L48 28L76 35L124 12L168 32L204 22L254 38L302 18L348 34L384 26L420 40"
        stroke="#283A42"
        strokeOpacity="0.14"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 48Q110 38 220 46T420 45"
        stroke="#3E6475"
        strokeOpacity="0.12"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SelectedCircle({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 54"
      fill="none"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M12 28C8 14 48 5 102 6C158 7 194 14 191 29C188 43 147 49 94 48C42 47 4 41 10 22"
        stroke="#D9784F"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DottedArrowHint({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 32"
      fill="none"
      className={className}
    >
      <path
        d="M4 25C22 10 48 6 78 13"
        stroke="#3E6475"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="3 5"
      />
      <path
        d="M72 7L80 13.5L70 18.5"
        stroke="#3E6475"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WishlistDoodle({ variant = 'mountains', className = '' }) {
  if (variant === 'waves') {
    return (
      <svg aria-hidden="true" viewBox="0 0 120 72" fill="none" className={className}>
        <circle cx="88" cy="20" r="10" stroke="#D9784F" strokeWidth="1.8" strokeDasharray="3 3" />
        <path d="M8 42C24 34 38 50 54 42C70 34 86 50 112 40" stroke="#3E6475" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 54C32 48 48 60 66 52C82 46 94 58 108 52" stroke="#3E6475" strokeOpacity="0.65" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M22 30L30 22L38 30" stroke="#283A42" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (variant === 'hills') {
    return (
      <svg aria-hidden="true" viewBox="0 0 120 72" fill="none" className={className}>
        <path d="M8 52C28 24 54 24 72 52" stroke="#3E6475" strokeWidth="2" strokeLinecap="round" />
        <path d="M46 52C68 18 96 20 112 52" stroke="#3E6475" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14 58H106" stroke="#283A42" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M24 22C34 18 44 18 52 22" stroke="#D9784F" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 4" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 120 72" fill="none" className={className}>
      <path d="M12 56L44 18L66 44L82 28L108 56" stroke="#3E6475" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 28L44 31L50 26" stroke="#3E6475" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="94" cy="18" r="3" fill="#D9784F" />
      <circle cx="24" cy="20" r="1.8" fill="#3E6475" fillOpacity="0.55" />
      <circle cx="62" cy="12" r="1.6" fill="#3E6475" fillOpacity="0.45" />
      <path d="M8 62H112" stroke="#283A42" strokeOpacity="0.3" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
