export function BelajarExcelLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Modern 4-Color Flat Spreadsheet Cell Mark */}
      <div
        className={`relative flex shrink-0 items-center justify-center rounded-lg bg-[#0F1F18] shadow-xs ${
          compact ? 'h-8 w-8' : 'h-9 w-9'
        }`}
      >
        <svg
          width={compact ? 18 : 20}
          height={compact ? 18 : 20}
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="2" width="6.8" height="6.8" rx="1.5" fill="#22C55E" />
          <rect x="11.2" y="2" width="6.8" height="6.8" rx="1.5" fill="#38BDF8" />
          <rect x="2" y="11.2" width="6.8" height="6.8" rx="1.5" fill="#FBBF24" />
          <rect x="11.2" y="11.2" width="6.8" height="6.8" rx="1.5" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-[-0.03em] text-[#0F172A] ${
            compact ? 'text-[15.5px]' : 'text-[17px]'
          }`}
        >
          Perdalam<span className="text-[#16A34A]">Excel</span>
        </span>
        {!compact && (
          <span className="be-mono mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.11em] text-[#16A34A]">
            EXCEL WORKBENCH
          </span>
        )}
      </div>
    </div>
  );
}

export function ExcelSheetIcon({ size = 42 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <rect x="5" y="5" width="38" height="38" rx="9" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
      <path d="M18 5V43M30 5V43M5 18H43M5 30H43" stroke="#D1FAE5" strokeWidth="1.2" />
      <rect x="5" y="5" width="13" height="13" rx="5" fill="#16A34A" />
      <rect x="30" y="30" width="13" height="13" rx="4" fill="#F59E0B" fillOpacity="0.25" />
      <path
        d="M21.5 21.5L28.5 28.5M28.5 21.5L21.5 28.5"
        stroke="#0F172A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
