import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowLeft, User, Home, ShoppingBag, Crown, Table2 } from 'lucide-react';
import { useCms } from '../store/cmsStore';

interface SaasHeaderProps {
  badgeText: string;
  brandTitle: string;
  brandSub?: string;
}

const NAV_ITEMS = [
  { label: 'XL-Test', to: '/xl-test' },
  { label: 'BE-Challenge', to: '/be-challenge' },
  { label: 'Pattern', to: '/pattern-challenge' },
  { label: 'Mini-Task', to: '/mini-task' },
  { label: 'Paket Pro', to: '/pricing' },
  { label: 'Produk', to: '/member/products' },
];

export function SaasHeader({
  badgeText,
  brandTitle,
  brandSub = 'by PerdalamExcel',
}: SaasHeaderProps) {
  const { memberSession } = useCms();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* 4-Color Thin Brand Strip */}
      <div className="grid h-1 w-full grid-cols-4">
        <div className="bg-[#16A34A]" />
        <div className="bg-[#0D9488]" />
        <div className="bg-[#2563EB]" />
        <div className="bg-[#F59E0B]" />
      </div>

      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-15 sm:gap-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-[#16A34A] hover:bg-[#ECFDF5] hover:text-[#16A34A]"
            title="Kembali ke Beranda PerdalamExcel"
            aria-label="Kembali ke Beranda"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <span className="be-mono flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#16A34A] text-xs font-extrabold tracking-tight text-white shadow-xs">
              {badgeText}
            </span>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[14px] font-extrabold tracking-tight text-[#0F172A] sm:text-[15px]">
                {brandTitle}
              </div>
              <div className="truncate text-[10.5px] font-medium text-slate-500 sm:text-[11px]">
                {brandSub}
              </div>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-[13px] font-bold transition-colors ${
                  isActive
                    ? 'bg-[#ECFDF5] text-[#15803D]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Member Pill */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to={memberSession ? '/member' : '/member/login'}
            className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition ${
              memberSession
                ? 'border border-emerald-200 bg-[#ECFDF5] text-[#15803D] hover:border-[#16A34A]'
                : 'bg-[#16A34A] text-white hover:bg-[#15803D]'
            }`}
          >
            {memberSession ? (
              <>
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                <span className="max-w-[78px] truncate sm:max-w-[120px]">
                  {memberSession.name.split(' ')[0]}
                </span>
              </>
            ) : (
              <>
                <User className="h-3.5 w-3.5" />
                <span>Masuk</span>
              </>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Horizontal Scrollable Quick Links */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 bg-slate-50/70 px-3.5 py-2 md:hidden">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `shrink-0 rounded-lg px-3 py-1.5 text-[11.5px] font-bold transition ${
                isActive
                  ? 'bg-[#16A34A] text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </header>
  );
}

export function MemberMobileBottomNav() {
  const location = useLocation();
  const { memberSession } = useCms();

  const items = [
    { label: 'Beranda', to: '/', icon: Home, match: (p: string) => p === '/' },
    {
      label: 'Portal',
      to: memberSession ? '/member' : '/member/login',
      icon: User,
      match: (p: string) => p === '/member' || p === '/member/login',
    },
    {
      label: 'Katalog',
      to: '/member/products',
      icon: ShoppingBag,
      match: (p: string) => p.startsWith('/member/products'),
    },
    {
      label: 'Paket Pro',
      to: '/pricing',
      icon: Crown,
      match: (p: string) => p.startsWith('/pricing'),
    },
    {
      label: 'XL-Test',
      to: '/xl-test',
      icon: Table2,
      match: (p: string) => p.startsWith('/xl-test'),
    },
  ];

  return (
    <nav
      aria-label="Navigasi Member Mobile"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      {items.map((item) => {
        const active = item.match(location.pathname);
        return (
          <Link
            key={item.label}
            to={item.to}
            className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[10px] font-bold transition ${
              active ? 'text-[#16A34A]' : 'text-slate-500'
            }`}
          >
            <span
              className={`flex h-7 w-10 items-center justify-center rounded-xl transition ${
                active ? 'bg-[#ECFDF5] text-[#16A34A]' : ''
              }`}
            >
              <item.icon className="h-4 w-4" strokeWidth={active ? 2.3 : 1.9} />
            </span>
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
