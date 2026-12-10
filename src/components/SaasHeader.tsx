import { Link, NavLink } from 'react-router-dom';
import { ArrowLeft, User } from 'lucide-react';

interface SaasHeaderProps {
  badgeText: string;
  brandTitle: string;
  brandSub?: string;
}

export function SaasHeader({ badgeText, brandTitle, brandSub = 'by BelajarExcel.id' }: SaasHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#dce6df] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce6df] text-[#173e32] transition hover:bg-[#edf6f0]"
            title="Kembali ke Beranda BelajarExcel.id"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#217346] text-xs font-extrabold tracking-tight text-white shadow-xs">
              {badgeText}
            </span>
            <div className="leading-tight">
              <div className="text-[15px] font-extrabold tracking-tight text-[#173e32]">{brandTitle}</div>
              <div className="text-[11px] font-medium text-[#77847d]">{brandSub}</div>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {[
            { label: 'XL-Test', to: '/xl-test' },
            { label: 'BE-Challenge', to: '/be-challenge' },
            { label: 'Pattern Challenge', to: '/pattern-challenge' },
            { label: 'Mini-Task', to: '/mini-task' },
            { label: 'Produk', to: '/member/products' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-[13.5px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#edf6f0] text-[#217346]'
                    : 'text-[#44564d] hover:bg-[#f5faf7] hover:text-[#217346]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/member"
            className="inline-flex items-center gap-2 rounded-full border border-[#cfe2d6] bg-[#edf6f0] px-3.5 py-1.5 text-xs font-bold text-[#173e32] transition hover:border-[#217346]"
          >
            <span className="h-2 w-2 rounded-full bg-[#218549]" />
            <User className="h-3.5 w-3.5 text-[#217346]" />
            <span>Member</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
