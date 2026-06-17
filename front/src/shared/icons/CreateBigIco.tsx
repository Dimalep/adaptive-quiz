export default function CreateBigIco() {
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

      {/* paper */}
      <rect x="58" y="52" width="92" height="124" rx="12" fill="white" />

      {/* checkboxes */}
      <rect x="74" y="78" width="14" height="14" rx="4" fill="#6366F1" />
      <rect x="74" y="108" width="14" height="14" rx="4" fill="#6366F1" />
      <rect x="74" y="138" width="14" height="14" rx="4" fill="#6366F1" />

      {/* lines */}
      <rect x="96" y="80" width="38" height="6" rx="3" fill="#D4D4E8" />
      <rect x="96" y="110" width="48" height="6" rx="3" fill="#D4D4E8" />
      <rect x="96" y="140" width="42" height="6" rx="3" fill="#D4D4E8" />

      {/* magic wand */}
      <rect
        x="126"
        y="156"
        width="62"
        height="10"
        rx="5"
        transform="rotate(-45 126 156)"
        fill="#6366F1"
      />

      {/* stars */}
      <path
        d="M168 78L171 85L178 88L171 91L168 98L165 91L158 88L165 85L168 78Z"
        fill="#6366F1"
      />

      <path
        d="M184 96L186 101L191 103L186 105L184 110L182 105L177 103L182 101L184 96Z"
        fill="#818CF8"
      />
    </svg>
  );
}
