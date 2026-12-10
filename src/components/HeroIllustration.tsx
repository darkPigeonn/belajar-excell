export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 1120 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full object-cover"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroBgGrad" x1="0" y1="0" x2="1120" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9FEFC" />
          <stop offset="48%" stopColor="#F1FBF8" />
          <stop offset="100%" stopColor="#D7F5EE" />
        </linearGradient>
        <linearGradient id="mintWave1" x1="600" y1="0" x2="1120" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#65D9C4" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#35BFA8" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="mintWave2" x1="560" y1="60" x2="1120" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4F4EA" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8DE5D5" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="excelTileGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#33C481" />
          <stop offset="100%" stopColor="#107C41" />
        </linearGradient>
        <filter id="softShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0F5132" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Base gradient */}
      <rect width="1120" height="380" fill="url(#heroBgGrad)" />

      {/* Subtle left ambient wash */}
      <path
        d="M0 295C130 270 250 325 420 305C520 293 610 250 720 270L720 380H0V295Z"
        fill="#E6F9F4"
        opacity="0.7"
      />

      {/* Right pastel waves */}
      <path
        d="M620 0H1120V380H560C575 280 545 190 595 100C615 62 612 24 620 0Z"
        fill="url(#mintWave2)"
      />
      <path
        d="M715 0H1120V310C1025 320 935 305 845 275C765 248 690 210 668 135C650 72 688 28 715 0Z"
        fill="url(#mintWave1)"
      />

      {/* Decorative Dot Grid Top-Right */}
      <g fill="#FFFFFF" opacity="0.55">
        {[0, 1, 2, 3, 4].map((r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <circle key={`tr-${r}-${c}`} cx={1020 + c * 12} cy={30 + r * 12} r="2.2" />
          ))
        )}
      </g>

      {/* Decorative Dot Grid Center-Mid */}
      <g fill="#6AD5C2" opacity="0.45">
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <circle key={`cm-${r}-${c}`} cx={560 + c * 11} cy={135 + r * 11} r="2" />
          ))
        )}
      </g>

      {/* Desk surface */}
      <path
        d="M540 345C660 330 920 332 1120 355V380H540V345Z"
        fill="#FFFFFF"
        opacity="0.92"
      />

      {/* Large Desktop Monitor with Excel Spreadsheet */}
      <g transform="translate(730, 56) rotate(4)" filter="url(#softShadow)">
        {/* Stand */}
        <path d="M115 215L105 268H175L165 215H115Z" fill="#CBD5E1" />
        <rect x="82" y="264" width="116" height="10" rx="5" fill="#94A3B8" />

        {/* Monitor outer frame */}
        <rect x="0" y="0" width="286" height="218" rx="14" fill="#1E293B" />
        {/* Monitor screen */}
        <rect x="10" y="10" width="266" height="186" rx="7" fill="#FFFFFF" />

        {/* Excel green ribbon bar */}
        <rect x="10" y="10" width="266" height="28" rx="7" fill="#16804A" />
        <rect x="10" y="28" width="266" height="10" fill="#16804A" />
        <circle cx="26" cy="24" r="4" fill="#A7F3D0" />
        <rect x="38" y="20" width="52" height="8" rx="4" fill="#FFFFFF" opacity="0.85" />
        <rect x="98" y="21" width="32" height="6" rx="3" fill="#A7F3D0" opacity="0.7" />
        <rect x="138" y="21" width="32" height="6" rx="3" fill="#A7F3D0" opacity="0.7" />

        {/* Formula bar */}
        <rect x="10" y="38" width="266" height="16" fill="#F1F5F9" />
        <rect x="20" y="43" width="18" height="6" rx="2" fill="#94A3B8" />
        <rect x="46" y="43" width="110" height="6" rx="2" fill="#CBD5E1" />

        {/* Spreadsheet Grid */}
        <g stroke="#E2E8F0" strokeWidth="1">
          {[72, 92, 112, 132, 152, 172].map((y) => (
            <line key={`row-${y}`} x1="16" y1={y} x2="270" y2={y} />
          ))}
          {[50, 102, 154, 210].map((x) => (
            <line key={`col-${x}`} x1={x} y1="54" x2={x} y2="188" />
          ))}
        </g>

        {/* Highlighted data cells */}
        <rect x="52" y="74" width="48" height="16" rx="2" fill="#DCFCE7" />
        <rect x="52" y="94" width="48" height="16" rx="2" fill="#DCFCE7" />
        <rect x="52" y="114" width="48" height="16" rx="2" fill="#BBF7D0" />
        <rect x="104" y="74" width="44" height="7" rx="3" fill="#94A3B8" opacity="0.6" />
        <rect x="104" y="96" width="36" height="7" rx="3" fill="#94A3B8" opacity="0.5" />
        <rect x="104" y="118" width="42" height="7" rx="3" fill="#16804A" opacity="0.7" />

        {/* Embedded Chart Panel inside Monitor */}
        <rect x="158" y="72" width="106" height="82" rx="8" fill="#F8FAFC" stroke="#DCFCE7" strokeWidth="1.5" />
        <rect x="170" y="122" width="12" height="22" rx="3" fill="#86EFAC" />
        <rect x="188" y="106" width="12" height="38" rx="3" fill="#34D399" />
        <rect x="206" y="96" width="12" height="48" rx="3" fill="#10B981" />
        <rect x="224" y="84" width="12" height="60" rx="3" fill="#16804A" />
        <rect x="242" y="110" width="12" height="34" rx="3" fill="#48C9B8" />
        <path
          d="M176 116L194 100L212 92L230 79L248 102"
          stroke="#059669"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="230" cy="79" r="3.5" fill="#059669" />
      </g>

      {/* Floating Bar Chart Card (Top Left of Monitor) */}
      <g transform="translate(652, 54)" filter="url(#softShadow)">
        <rect width="74" height="58" rx="12" fill="#FFFFFF" />
        <rect x="14" y="34" width="8" height="14" rx="2.5" fill="#93C5FD" />
        <rect x="27" y="24" width="8" height="24" rx="2.5" fill="#38BDF8" />
        <rect x="40" y="18" width="8" height="30" rx="2.5" fill="#0284C7" />
        <rect x="53" y="12" width="8" height="36" rx="2.5" fill="#2563EB" />
      </g>

      {/* Floating Pie Chart Card (Right of Monitor) */}
      <g transform="translate(1018, 128) rotate(8)" filter="url(#softShadow)">
        <rect width="60" height="58" rx="12" fill="#FFFFFF" />
        <circle cx="30" cy="29" r="18" fill="#38BDF8" />
        <path d="M30 29V11A18 18 0 0 1 48 29H30Z" fill="#FBBF24" />
        <path d="M30 29H48A18 18 0 0 1 30 47V29Z" fill="#10B981" />
      </g>

      {/* Floating Glossy Excel X Tile (Bottom Right of Monitor) */}
      <g transform="translate(972, 206) rotate(7)" filter="url(#softShadow)">
        <rect width="76" height="72" rx="14" fill="url(#excelTileGrad)" />
        <rect x="38" y="0" width="38" height="36" rx="8" fill="#4ADE80" opacity="0.35" />
        <rect x="38" y="36" width="38" height="36" rx="8" fill="#065F46" opacity="0.3" />
        <rect x="-10" y="16" width="42" height="40" rx="8" fill="#185C37" />
        <path
          d="M2 25L20 47M20 25L2 47"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>

      {/* Stylized Instructor standing & pointing */}
      <g transform="translate(618, 120)">
        {/* Hair & Head */}
        <circle cx="52" cy="36" r="21" fill="#FCD5B5" />
        <path d="M31 32C32 14 55 10 68 18C76 23 76 34 70 36C67 27 53 26 42 29C37 30 33 34 31 32Z" fill="#1E293B" />
        {/* Eyes & Smile */}
        <circle cx="47" cy="37" r="2" fill="#1E293B" />
        <circle cx="59" cy="37" r="2" fill="#1E293B" />
        <path d="M48 45C51 48 56 48 59 45" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />

        {/* Teal Sweater Body */}
        <path d="M24 72C24 60 36 56 52 56C68 56 78 61 82 72L92 150H18L24 72Z" fill="#14B8A6" />
        <path d="M44 56L52 67L60 56" fill="#FFFFFF" />

        {/* Pointing Arm toward monitor */}
        <path d="M74 74L118 54L124 66L78 92Z" fill="#0D9488" />
        <circle cx="123" cy="59" r="7" fill="#FCD5B5" />

        {/* Left Arm holding dark tablet */}
        <path d="M26 76L8 114L24 122L38 92Z" fill="#0F766E" />
        <rect x="26" y="102" width="38" height="48" rx="6" transform="rotate(-10 26 102)" fill="#1E293B" />

        {/* Pants */}
        <path d="M26 148H86L82 225H58L54 176L48 225H26V148Z" fill="#1E3A5F" />
      </g>

      {/* Stack of Colorful Books */}
      <g transform="translate(566, 260)" filter="url(#softShadow)">
        <rect x="0" y="42" width="76" height="17" rx="4" fill="#1D4ED8" />
        <rect x="6" y="46" width="60" height="8" rx="2" fill="#DBEAFE" />
        <rect x="4" y="23" width="72" height="17" rx="4" fill="#059669" />
        <rect x="10" y="27" width="56" height="8" rx="2" fill="#D1FAE5" />
        <rect x="2" y="4" width="68" height="17" rx="4" fill="#0EA5E9" />
        <rect x="8" y="8" width="52" height="8" rx="2" fill="#E0F2FE" />
      </g>

      {/* Student 1 (Blue shirt + Laptop) */}
      <g transform="translate(658, 224)">
        {/* Head */}
        <circle cx="46" cy="24" r="19" fill="#FCD5B5" />
        <path d="M27 22C28 7 51 4 62 12C68 17 67 28 62 30C58 20 45 19 35 24Z" fill="#1E293B" />
        {/* Blue Shirt */}
        <path d="M16 56C18 44 31 40 46 40C61 40 72 46 76 58L82 124H10L16 56Z" fill="#2563EB" />
        {/* Laptop */}
        <g transform="translate(58, 60)" filter="url(#softShadow)">
          <rect x="0" y="0" width="72" height="50" rx="6" transform="skewX(-8)" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="6" y="6" width="60" height="38" rx="3" transform="skewX(-8)" fill="#FFFFFF" />
          <rect x="16" y="26" width="7" height="12" rx="1.5" fill="#60A5FA" />
          <rect x="27" y="18" width="7" height="20" rx="1.5" fill="#34D399" />
          <rect x="38" y="12" width="7" height="26" rx="1.5" fill="#059669" />
          <rect x="-12" y="50" width="94" height="8" rx="4" fill="#CBD5E1" />
        </g>
      </g>

      {/* Student 2 (Mustard Cardigan + Laptop) */}
      <g transform="translate(866, 226)">
        {/* Hair Back */}
        <path d="M22 24C22 6 66 6 66 28V66H22V24Z" fill="#1E293B" />
        <circle cx="44" cy="26" r="17" fill="#FCD5B5" />
        <path d="M26 22C30 10 56 10 61 24C51 19 37 20 26 22Z" fill="#1E293B" />
        {/* Mustard Sweater */}
        <path d="M14 58C16 46 30 42 46 42C62 42 74 48 78 60L84 124H8L14 58Z" fill="#F59E0B" />
        {/* Laptop on left */}
        <g transform="translate(-44, 64)" filter="url(#softShadow)">
          <rect x="0" y="0" width="64" height="44" rx="6" transform="skewX(8)" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="-8" y="44" width="84" height="7" rx="3.5" fill="#CBD5E1" />
        </g>
      </g>

      {/* Small Potted Plant on Far Right */}
      <g transform="translate(1038, 286)">
        <path d="M16 26C10 10 18 0 24 12C28 0 40 6 32 26Z" fill="#16A34A" />
        <path d="M22 26C26 8 42 10 38 26Z" fill="#22C55E" />
        <path d="M10 26H40L36 58H14L10 26Z" fill="#E2E8F0" />
        <rect x="8" y="24" width="34" height="6" rx="3" fill="#CBD5E1" />
      </g>
    </svg>
  );
}
