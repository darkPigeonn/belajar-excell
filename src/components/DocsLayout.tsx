import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Search,
  HelpCircle,
  Play,
  Headphones,
  LayoutGrid,
  X,
  MessageCircle,
} from 'lucide-react';
import { BelajarExcelLogo, ExcelSheetIcon } from './BrandLogo';
import { SearchModal } from './SearchModal';
import { useCms } from '../store/cmsStore';

const SIDEBAR_TILES = [
  {
    label: 'Belajar Excel',
    to: '/',
    bg: '#e5f8f2',
    ring: '#71d8bb',
    iconColor: '#16804a',
    type: 'excel' as const,
  },
  {
    label: 'FAQs',
    to: '/faqs',
    bg: '#d2eef1',
    ring: '#3096f1',
    iconColor: '#2589df',
    type: 'faq' as const,
  },
  {
    label: 'Tutorial Video',
    to: '/screencasts',
    bg: '#d4ead5',
    ring: '#71e1a3',
    iconColor: '#178a4c',
    type: 'video' as const,
  },
  {
    label: 'Bantuan',
    to: '/get-support',
    bg: '#e5eaf0',
    ring: '#3b82f6',
    iconColor: '#1d6ce0',
    type: 'support' as const,
  },
];

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Product', to: '/member/products' },
];

function TileIcon({ type, ring, iconColor }: { type: 'excel' | 'faq' | 'video' | 'support'; ring: string; iconColor: string }) {
  if (type === 'excel') {
    return (
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white/75"
        style={{ borderColor: ring }}
      >
        <ExcelSheetIcon size={28} />
      </div>
    );
  }
  if (type === 'faq') {
    return (
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white/75"
        style={{ borderColor: ring, color: iconColor }}
      >
        <HelpCircle className="h-6 w-6" strokeWidth={2.2} />
      </div>
    );
  }
  if (type === 'video') {
    return (
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white/75"
        style={{ borderColor: ring, color: iconColor }}
      >
        <Play className="h-5 w-5 ml-0.5" strokeWidth={2.3} />
      </div>
    );
  }
  return (
    <div
      className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white/75"
      style={{ borderColor: ring, color: iconColor }}
    >
      <Headphones className="h-6 w-6" strokeWidth={2.1} />
    </div>
  );
}

export function DocsLayout() {
  const { state } = useCms();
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

  return (
    <div className="min-h-screen bg-[#F5F6FB] text-[#2A3141]">
      {/* Mobile Header (< lg) */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-white px-4 py-3 shadow-xs lg:hidden">
        <Link to="/" aria-label="BelajarExcel.id Home">
          <BelajarExcelLogo compact />
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F6FB] text-[#2A3141] hover:text-[#03936c]"
            aria-label="Cari materi"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F6FB] text-[#2A3141] hover:text-[#03936c]"
            aria-label="Menu navigasi"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <LayoutGrid className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 shadow-md lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-[#e5f8f2] text-[#03936c]' : 'text-[#2A3141] hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/member"
              className="mt-2 rounded-full bg-[#03936c] px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#027b5a]"
            >
              Member
            </Link>
            <Link
              to="/admin"
              className="rounded-full border border-[#dce6df] px-5 py-2 text-center text-sm font-semibold text-[#173e32] hover:bg-[#f3faf5]"
            >
              Admin Panel
            </Link>
          </nav>
        </div>
      )}

      {/* Optional Announcement Banner from Admin Settings */}
      {state.settings.announcementBanner && (
        <div className="bg-[#03936c] px-4 py-2 text-center text-xs font-semibold text-white">
          {state.settings.announcementBanner}
        </div>
      )}

      {/* Main Two-Column Shell */}
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-3 py-4 sm:px-6 lg:flex-row lg:items-start lg:gap-7 lg:px-8 lg:py-6">
        {/* Left Sidebar (Desktop vertical rail / Mobile horizontal 4-col bar) */}
        <aside className="w-full shrink-0 lg:sticky lg:top-6 lg:w-[210px]">
          {/* Desktop Logo */}
          <div className="mb-7 hidden justify-center pt-2 lg:flex">
            <Link to="/" aria-label="BelajarExcel.id">
              <BelajarExcelLogo />
            </Link>
          </div>

          {/* 4 Pastel Quick-Access Tiles */}
          <nav
            aria-label="Menu Cepat"
            className="grid grid-cols-4 gap-2.5 sm:gap-3.5 lg:grid-cols-1 lg:gap-4"
          >
            {SIDEBAR_TILES.map((tile) => {
              const isActive =
                tile.to === '/'
                  ? location.pathname === '/' ||
                    location.pathname.startsWith('/docs') ||
                    location.pathname.startsWith('/artikel')
                  : location.pathname.startsWith(tile.to);

              return (
                <Link
                  key={tile.to}
                  to={tile.to}
                  style={{ backgroundColor: tile.bg }}
                  className={`group flex flex-col items-center justify-center rounded-2xl px-2 py-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md lg:px-4 lg:py-7 ${
                    isActive ? 'ring-2 ring-offset-2 ring-[#03936c]/45 shadow-sm' : ''
                  }`}
                >
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <TileIcon type={tile.type} ring={tile.ring} iconColor={tile.iconColor} />
                  </div>
                  <span className="mt-2.5 text-[12px] font-semibold leading-tight text-[#1E293B] sm:text-[13.5px] lg:mt-3 lg:text-[14.5px]">
                    {tile.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Right Main Rounded White Container */}
        <div className="min-w-0 flex-1 overflow-hidden rounded-2xl bg-white shadow-[0_2px_24px_rgba(15,23,42,0.04)]">
          {/* Desktop Top Navigation Bar */}
          <header className="hidden items-center justify-between gap-6 px-8 py-5 lg:flex xl:px-10">
            {/* Search Input Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex w-full max-w-[440px] items-center justify-between rounded-full bg-[#F3F4F6] px-5 py-2.5 text-left text-sm text-[#8A94A6] transition-colors hover:bg-[#EAECEF]"
            >
              <span className="flex items-center gap-3">
                <Search className="h-4 w-4 text-[#7C8798]" />
                <span>Search here...</span>
              </span>
              <kbd className="hidden rounded bg-white px-2 py-0.5 text-[11px] font-medium text-slate-400 shadow-2xs xl:inline">
                ⌘K
              </kbd>
            </button>

            {/* Menu Links + Member Pill */}
            <nav className="flex items-center gap-7 xl:gap-8">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `text-[14.5px] font-semibold transition-colors ${
                      isActive ? 'text-[#03936c]' : 'text-[#2A3141] hover:text-[#03936c]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/admin"
                className="text-[14px] font-semibold text-slate-500 transition-colors hover:text-[#03936c]"
              >
                Admin
              </Link>
              <Link
                to="/member"
                className="rounded-full bg-[#03936c] px-6 py-2.5 text-[14px] font-semibold text-white shadow-xs transition-all hover:bg-[#027b5a] hover:shadow-sm"
              >
                Member
              </Link>
            </nav>
          </header>

          {/* Page Content */}
          <main className="px-4 pb-8 pt-4 sm:px-7 lg:px-10 lg:pt-2">
            <Outlet context={{ openSearch: () => setSearchOpen(true) }} />
          </main>

          {/* Rounded Brand Green Footer */}
          <footer className="mx-4 mb-6 mt-6 rounded-2xl bg-[#03936c] px-6 py-8 text-white sm:mx-7 lg:mx-10 lg:mb-9 lg:px-10 lg:py-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              {/* Left Links + Copyright */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium text-white/95">
                  <Link to="/about" className="hover:underline">
                    Disclaimer
                  </Link>
                  <Link to="/about" className="hover:underline">
                    Terms
                  </Link>
                  <Link to="/about" className="hover:underline">
                    Privacy Policy
                  </Link>
                  <Link to="/faqs" className="hover:underline">
                    Sitemap
                  </Link>
                  <Link to="/member/products" className="hover:underline">
                    Member &amp; Produk
                  </Link>
                  <Link to="/admin" className="hover:underline">
                    Admin Panel
                  </Link>
                </div>
                <p className="text-[13.5px] text-white/80">
                  {state.settings.copyrightText}
                </p>
              </div>

              {/* Right Social Icon Outlines */}
              <div className="flex flex-wrap items-center gap-2.5">
                {[
                  { label: 'YouTube', short: 'YT', href: 'https://youtube.com/@andi.setiadi' },
                  { label: 'GitHub', short: 'GH', href: 'https://github.com/ba5tz' },
                  { label: 'Facebook', short: 'FB', href: 'https://facebook.com/belajarexcelindonesia' },
                  { label: 'Instagram', short: 'IG', href: 'https://instagram.com/belajarexcelid' },
                  { label: 'TikTok', short: 'TT', href: 'https://tiktok.com/@andi.setiadi' },
                  { label: 'LinkedIn', short: 'IN', href: 'https://linkedin.com/company/belajarexcel-id' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 text-[11px] font-bold tracking-tight text-white transition-all hover:bg-white hover:text-[#03936c]"
                  >
                    {social.short}
                  </a>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Floating WhatsApp Support Button */}
      {state.settings.showWhatsAppButton && (
        <div className="fixed bottom-5 right-5 z-40">
          {waOpen && (
            <div className="mb-3 w-72 overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xl">
              <div className="flex items-center justify-between bg-[#03936c] px-4 py-3 text-white">
                <div>
                  <p className="text-sm font-bold leading-tight">Tim BelajarExcel.id</p>
                  <p className="text-[11px] text-emerald-100">Biasanya membalas dalam beberapa menit</p>
                </div>
                <button
                  type="button"
                  onClick={() => setWaOpen(false)}
                  className="rounded-full p-1 hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-[#f4fbf8] p-4 text-xs text-slate-600">
                <div className="rounded-xl rounded-tl-none bg-white p-3 shadow-2xs">
                  Halo! Ada rumus Excel yang bikin bingung atau butuh bantuan soal XL-Test? Tanyakan di sini ya.
                </div>
                <Link
                  to="/get-support"
                  onClick={() => setWaOpen(false)}
                  className="mt-3 block w-full rounded-full bg-[#49E670] py-2 text-center text-xs font-bold text-[#0c4020] transition hover:brightness-95"
                >
                  Buka Pusat Bantuan
                </Link>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setWaOpen((v) => !v)}
            aria-label="Chat Bantuan WhatsApp"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#49E670] text-white shadow-[0_6px_20px_rgba(73,230,112,0.45)] transition-transform hover:scale-105"
          >
            <MessageCircle className="h-7 w-7 fill-white text-white" />
          </button>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
