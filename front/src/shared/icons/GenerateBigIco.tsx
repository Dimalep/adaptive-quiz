export default function GenerateBigIco() {
  return (
    <svg
      width="220"
      height="220"
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* background */}
      <rect x="20" y="20" width="180" height="180" rx="36" fill="#EEF2FF" />

      {/* AI circle */}
      <circle cx="110" cy="104" r="42" fill="white" />

      {/* AI text */}
      <text
        x="110"
        y="114"
        textAnchor="middle"
        fontSize="28"
        fontWeight="700"
        fill="#6366F1"
        fontFamily="Inter, sans-serif"
      >
        AI
      </text>

      {/* floating blocks */}
      <rect x="62" y="70" width="18" height="18" rx="6" fill="#C7D2FE" />

      <rect x="148" y="82" width="14" height="14" rx="5" fill="#A5B4FC" />

      <rect x="72" y="132" width="12" height="12" rx="4" fill="#818CF8" />

      <rect
        x="144"
        y="138"
        width="20"
        height="20"
        rx="7"
        fill="#6366F1"
        opacity="0.9"
      />

      {/* stars */}
      <path
        d="M162 56L165 63L172 66L165 69L162 76L159 69L152 66L159 63L162 56Z"
        fill="#6366F1"
      />

      <path
        d="M74 154L76 159L81 161L76 163L74 168L72 163L67 161L72 159L74 154Z"
        fill="#818CF8"
      />

      {/* subtle glow */}
      <circle cx="110" cy="104" r="58" fill="#6366F1" opacity="0.04" />
    </svg>
  );
}
