export function BelajarExcelLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2 select-none">
      {/* Stylized green B icon matching BelajarExcel.id */}
      <svg
        width={compact ? 30 : 38}
        height={compact ? 30 : 38}
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect x="3" y="4" width="13" height="34" rx="3" fill="#16A34A" />
        <path
          d="M14 4H25.5C31.299 4 35.5 7.5 35.5 12.6C35.5 16.2 33.4 18.8 30.1 19.8C34.2 20.8 36.8 24 36.8 28.4C36.8 34.2 32.1 38 25.8 38H14V4Z"
          fill="#22C55E"
        />
        <rect x="17" y="10.5" width="9.5" height="6.5" rx="2.2" fill="#FFFFFF" />
        <rect x="17" y="23.5" width="11" height="7.5" rx="2.5" fill="#FFFFFF" />
        {/* Excel grid pixel squares on left stem */}
        <rect x="5.5" y="9" width="4" height="4" rx="0.8" fill="#BBF7D0" />
        <rect x="5.5" y="16" width="4" height="4" rx="0.8" fill="#86EFAC" />
        <rect x="5.5" y="23" width="4" height="4" rx="0.8" fill="#BBF7D0" />
        <rect x="5.5" y="30" width="4" height="4" rx="0.8" fill="#4ADE80" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-tight text-[#475569] ${
            compact ? 'text-[10px]' : 'text-[11.5px]'
          }`}
        >
          Belajar
        </span>
        <span
          className={`font-extrabold tracking-tight text-[#2A3141] ${
            compact ? 'text-[17px]' : 'text-[22px]'
          }`}
        >
          excel.id
        </span>
      </div>
    </div>
  );
}

export function ExcelSheetIcon({ size = 46 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <rect x="13" y="6" width="30" height="36" rx="4" fill="#185C37" />
      <rect x="13" y="6" width="15" height="12" rx="2" fill="#21A366" />
      <rect x="28" y="6" width="15" height="12" rx="2" fill="#33C481" />
      <rect x="13" y="18" width="15" height="12" fill="#107C41" />
      <rect x="28" y="18" width="15" height="12" fill="#21A366" />
      <rect x="13" y="30" width="15" height="12" rx="2" fill="#185C37" />
      <rect x="28" y="30" width="15" height="12" rx="2" fill="#107C41" />
      <rect x="4" y="13" width="22" height="22" rx="4" fill="#107C41" stroke="#FFFFFF" strokeWidth="1.5" />
      <path
        d="M11 19L19 29M19 19L11 29"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
