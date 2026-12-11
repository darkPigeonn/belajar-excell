import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Search,
  Menu,
  X,
  MessageCircle,
  Home,
  Table2,
  PlaySquare,
  User,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import { BelajarExcelLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';
import { useCms } from '../store/cmsStore';

const PRIMARY_NAV = [
  { label: 'Panduan', to: '/', exact: true, dot: '#16A34A' },
  { label: 'XL-Test', to: '/xl-test', exact: false, dot: '#16A34A' },
  { label: 'Challenge', to: '/be-challenge', exact: false, dot: '#F59E0B' },
  { label: 'Video', to: '/screencasts', exact: false, dot: '#E11D48' },
  { label: 'Paket Pro', to: '/pricing', exact: false, dot: '#D97706' },
  { label: 'Produk', to: '/member/products', exact: false, dot: '#0D9488' },
];

const SECONDARY_MOBILE_NAV = [
  { label: 'Panduan & Kurikulum', to: '/', dot: '#16A34A' },
  { label: 'Paket Pro & Beli Kurikulum', to: '/pricing', dot: '#D97706' },
  { label: 'XL-Test Auto-Grader', to: '/xl-test', dot: '#16A34A' },
  { label: 'BE-Challenge & Leaderboard', to: '/be-challenge', dot: '#F59E0B' },
  { label: 'Pattern Challenge (6×6)', to: '/pattern-challenge', dot: '#0D9488' },
  { label: 'Mini-Task Quiz', to: '/mini-task', dot: '#2563EB' },
  { label: 'Tutorial Video', to: '/screencasts', dot: '#E11D48' },
  { label: 'Pusat FAQ', to: '/faqs', dot: '#2563EB' },
  { label: 'Katalog Produk', to: '/member/products', dot: '#0D9488' },
  { label: 'Pusat Bantuan', to: '/get-support', dot: '#64748B' },
  { label: 'Tentang & Kontak', to: '/about', dot: '#64748B' },
];

export function DocsLayout() {
  const { state, memberSession } = useCms();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [waOpen, setWaOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isHomeActive =
    location.pathname === '/' ||
    location.pathname.startsWith('/docs') ||
    location.pathname.startsWith('/artikel');

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Thin Multi-Color Brand Ribbon (Flat Color Blocks, Zero Gradient) */}
      <div className="grid h-1 w-full grid-cols-4">
        <div className="bg-[#16A34A]" />
        <div className="bg-[#0D9488]" />
        <div className="bg-[#2563EB]" />
        <div className="bg-[#F59E0B]" />
      </div>

      {/* Optional Announcement Strip from Admin CMS */}
      {state.settings.announcementBanner && (
        <div className="bg-[#0F1F18] px-4 py-2 text-center text-xs font-medium text-emerald-100">
          <span className="be-mono mr-2 rounded bg-[#F59E0B] px-1.5 py-0.5 text-[10px] font-bold text-[#0F172A]">
            BARU
          </span>
          {state.settings.announcementBanner}
        </div>
      )}

      {/* Modern Crisp Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Mark */}
          <Link to="/" aria-label="PerdalamExcel Home" className="shrink-0">
            <span className="hidden sm:inline-flex">
              <BelajarExcelLogo />
            </span>
            <span className="inline-flex sm:hidden">
              <BelajarExcelLogo compact />
            </span>
          </Link>

          {/* Center: Clean Horizontal Nav (Desktop lg+) */}
          <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV.map((item) => {
              const active = item.exact
                ? isHomeActive
                : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#ECFDF5] text-[#15803D]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: item.dot }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Command Search + Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Desktop Command Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500 transition hover:border-[#16A34A] hover:bg-white hover:text-slate-900 md:flex lg:w-52 xl:w-60"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="truncate">Cari rumus, materi...</span>
              </span>
              <kbd className="be-mono shrink-0 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                ⌘K
              </kbd>
            </button>

            {/* Mobile Search Icon */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari materi"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 md:hidden"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Desktop Admin & Member */}
            <Link
              to="/admin"
              title="Console Admin"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-400 hover:text-slate-900 sm:inline-flex"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Admin</span>
            </Link>

            <Link
              to={memberSession ? '/member' : '/member/login'}
              className="hidden items-center gap-1.5 rounded-lg bg-[#16A34A] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#15803D] sm:inline-flex"
            >
              {memberSession ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-[#FEF08A]" />
                  {memberSession.name.split(' ')[0]}
                </>
              ) : (
                'Masuk Member'
              )}
            </Link>

            {/* Mobile Menu Drawer Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Buka menu navigasi"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden">
            <div className="mx-auto max-w-[1280px] space-y-4">
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {SECONDARY_MOBILE_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-[#ECFDF5] text-[#15803D]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.dot }}
                      />
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-40" />
                  </NavLink>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                <Link
                  to="/member"
                  className="rounded-lg bg-[#16A34A] px-4 py-2.5 text-center text-xs font-bold text-white"
                >
                  Portal Member
                </Link>
                <Link
                  to="/admin"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-center text-xs font-bold text-slate-800"
                >
                  Console Admin
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Canvas */}
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pb-24 pt-6 sm:px-6 md:pb-16 lg:px-8 lg:pt-8">
        <Outlet context={{ openSearch: () => setSearchOpen(true) }} />
      </main>

      {/* Modern Multi-Column Architectural Footer */}
      <footer className="border-t-4 border-[#16A34A] bg-[#0F1F18] pb-20 text-slate-300 md:pb-0">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="space-y-4 lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="2" width="6.8" height="6.8" rx="1.5" fill="#22C55E" />
                    <rect x="11.2" y="2" width="6.8" height="6.8" rx="1.5" fill="#38BDF8" />
                    <rect x="2" y="11.2" width="6.8" height="6.8" rx="1.5" fill="#FBBF24" />
                    <rect x="11.2" y="11.2" width="6.8" height="6.8" rx="1.5" fill="#FFFFFF" />
                  </svg>
                </div>
                <div>
                  <div className="text-[15px] font-extrabold tracking-tight text-white">
                    {state.settings.siteName}
                  </div>
                  <div className="be-mono text-[10px] uppercase tracking-widest text-emerald-400">
                    EXCEL MASTERY WORKBENCH
                  </div>
                </div>
              </div>
              <p className="max-w-sm text-[13.5px] leading-relaxed text-slate-400">
                Kurikulum Microsoft Excel berbahasa Indonesia yang terstruktur dari dasar hingga
                Dynamic Array, dilengkapi auto-grader rumus dan tantangan komunitas.
              </p>
              <div className="be-mono inline-flex items-center gap-2 rounded-md border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                {state.settings.championHighlight}
              </div>
            </div>

            {/* Arena Latihan */}
            <div className="space-y-3 lg:col-span-3">
              <div className="be-mono text-[11px] font-bold uppercase tracking-[0.1em] text-emerald-400">
                ARENA LATIHAN
              </div>
              <ul className="space-y-2 text-[13.5px]">
                <li>
                  <Link to="/xl-test" className="transition hover:text-white">
                    XL-Test Auto-Grader
                  </Link>
                </li>
                <li>
                  <Link to="/be-challenge" className="transition hover:text-white">
                    BE-Challenge &amp; Leaderboard
                  </Link>
                </li>
                <li>
                  <Link to="/pattern-challenge" className="transition hover:text-white">
                    Pattern Challenge (Grid 6×6)
                  </Link>
                </li>
                <li>
                  <Link to="/mini-task" className="transition hover:text-white">
                    Mini-Task Quiz 2 Menit
                  </Link>
                </li>
              </ul>
            </div>

            {/* Sumber Belajar */}
            <div className="space-y-3 lg:col-span-3">
              <div className="be-mono text-[11px] font-bold uppercase tracking-[0.1em] text-sky-400">
                SUMBER BELAJAR
              </div>
              <ul className="space-y-2 text-[13.5px]">
                <li>
                  <Link to="/docs/pengenalan-excel" className="transition hover:text-white">
                    Mulai dari Nol
                  </Link>
                </li>
                <li>
                  <Link to="/screencasts" className="transition hover:text-white">
                    Tutorial Video ({state.screencasts.length})
                  </Link>
                </li>
                <li>
                  <Link to="/faqs" className="transition hover:text-white">
                    Pusat FAQ ({state.faqs.length})
                  </Link>
                </li>
                <li>
                  <Link to="/member/products" className="transition hover:text-white">
                    Katalog Ebook &amp; Kunci Soal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Platform */}
            <div className="space-y-3 lg:col-span-2">
              <div className="be-mono text-[11px] font-bold uppercase tracking-[0.1em] text-amber-400">
                PLATFORM
              </div>
              <ul className="space-y-2 text-[13.5px]">
                <li>
                  <Link to="/get-support" className="transition hover:text-white">
                    Pusat Bantuan
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition hover:text-white">
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition hover:text-white">
                    Kontak &amp; Kerja Sama
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="font-semibold text-emerald-400 hover:text-emerald-300">
                    Admin Console →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>{state.settings.copyrightText}</p>
            <div className="be-mono flex flex-wrap items-center gap-3 text-[11px]">
              {[
                { label: 'YT', href: 'https://youtube.com/@andi.setiadi' },
                { label: 'GH', href: 'https://github.com/ba5tz' },
                { label: 'IG', href: 'https://instagram.com/perdalamexcel' },
                { label: 'IN', href: 'https://linkedin.com/company/perdalamexcel' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-slate-300 transition hover:border-emerald-400 hover:text-white"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Navigation Bar (Vibrant App Feel) */}
      <nav
        aria-label="Navigasi Cepat Mobile"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
      >
        <Link
          to="/"
          className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10.5px] font-bold ${
            isHomeActive ? 'text-[#16A34A]' : 'text-slate-500'
          }`}
        >
          <Home className="h-4 w-4" strokeWidth={isHomeActive ? 2.3 : 1.9} />
          <span>Beranda</span>
        </Link>
        <Link
          to="/xl-test"
          className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10.5px] font-bold ${
            location.pathname.startsWith('/xl-test') ? 'text-[#16A34A]' : 'text-slate-500'
          }`}
        >
          <Table2 className="h-4 w-4" strokeWidth={1.9} />
          <span>XL-Test</span>
        </Link>
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-[10.5px] font-bold text-white"
        >
          <span className="flex h-8 w-11 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-xs">
            <Search className="h-4 w-4" />
          </span>
          <span className="sr-only">Cari</span>
        </button>
        <Link
          to="/screencasts"
          className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10.5px] font-bold ${
            location.pathname.startsWith('/screencasts') ? 'text-[#E11D48]' : 'text-slate-500'
          }`}
        >
          <PlaySquare className="h-4 w-4" strokeWidth={1.9} />
          <span>Video</span>
        </Link>
        <Link
          to="/member"
          className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10.5px] font-bold ${
            location.pathname.startsWith('/member') ? 'text-[#2563EB]' : 'text-slate-500'
          }`}
        >
          <User className="h-4 w-4" strokeWidth={1.9} />
          <span>Member</span>
        </Link>
      </nav>

      {/* Vibrant Flat Support Widget (respects Admin Setting) */}
      {state.settings.showWhatsAppButton && (
        <div className="fixed bottom-18 right-4 z-40 md:bottom-5 md:right-5">
          {waOpen && (
            <div className="mb-2.5 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between bg-[#16A34A] px-4 py-3 text-white">
                <div>
                  <p className="text-xs font-bold leading-tight">Bantuan PerdalamExcel</p>
                  <p className="be-mono text-[10px] text-emerald-100">RESPON CEPAT VIA INBOX</p>
                </div>
                <button
                  type="button"
                  onClick={() => setWaOpen(false)}
                  className="rounded p-1 hover:bg-white/15"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-3 p-4 text-xs text-slate-600">
                <p className="leading-relaxed">
                  Ada rumus Excel yang error atau kendala pengecekan XL-Test? Kirim pertanyaanmu
                  langsung ke tim kami.
                </p>
                <Link
                  to="/get-support"
                  onClick={() => setWaOpen(false)}
                  className="block w-full rounded-lg bg-[#0F1F18] py-2 text-center text-xs font-bold text-white transition hover:bg-[#16A34A]"
                >
                  Buka Pusat Bantuan →
                </Link>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setWaOpen((v) => !v)}
            aria-label="Chat Bantuan"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-md transition hover:scale-105 hover:bg-[#15803D]"
          >
            <MessageCircle className="h-5 w-5" />
          </button>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
