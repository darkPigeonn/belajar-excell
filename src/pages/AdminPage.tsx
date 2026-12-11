import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  PlaySquare,
  Table2,
  Trophy,
  Grid2x2,
  ShoppingBag,
  Inbox,
  Settings,
  LogOut,
  ArrowUpRight,
  Menu,
  X,
  Check,
  Terminal,
  Search,
} from 'lucide-react';
import { useCms } from '../store/cmsStore';
import { BelajarExcelLogo } from '../components/BrandLogo';
import { formatRupiah } from '../data/monetization';
import { AdminOverview, type AdminTabKey } from './admin/AdminOverview';
import { AdminArticlesTab } from './admin/AdminArticlesTab';
import { AdminMediaFaqTab } from './admin/AdminMediaFaqTab';
import { AdminChallengesTab, AdminXlTestTab } from './admin/AdminPracticeTab';
import { AdminInteractiveTab } from './admin/AdminInteractiveTab';
import { AdminInboxTab, AdminProductsMembersTab } from './admin/AdminCommerceInboxTab';
import { AdminSettingsTab } from './admin/AdminSettingsTab';

interface NavItem {
  key: AdminTabKey;
  label: string;
  cellRef: string;
  formula: string;
  keywords: string;
  color: string;
  softBg: string;
  icon: typeof LayoutDashboard;
}

interface NavGroup {
  heading: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'RINGKASAN',
    items: [
      {
        key: 'overview',
        label: 'Beranda',
        cellRef: 'A1',
        formula: '=WORKBOOK.SUMMARY("PerdalamExcel", "7D")',
        keywords: 'beranda dashboard ringkasan statistik grafik overview pendapatan',
        color: '#16A34A',
        softBg: '#ECFDF5',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    heading: 'KONTEN & KURIKULUM',
    items: [
      {
        key: 'articles',
        label: 'Materi & Kurikulum',
        cellRef: 'B1',
        formula: '=DOCS.QUERY(CATEGORIES, "PUBLISHED")',
        keywords: 'artikel panduan dokumentasi rumus kategori harga kurikulum',
        color: '#2563EB',
        softBg: '#EFF6FF',
        icon: BookOpen,
      },
      {
        key: 'media-faq',
        label: 'Video & FAQ',
        cellRef: 'B2',
        formula: '=MEDIA.SYNC(SCREENCASTS, FAQS)',
        keywords: 'screencast video tutorial youtube faq pertanyaan',
        color: '#E11D48',
        softBg: '#FFF1F2',
        icon: PlaySquare,
      },
      {
        key: 'xl-test',
        label: 'Bank Soal XL-Test',
        cellRef: 'B3',
        formula: '=XLTEST.GRADER("Easy:Championship")',
        keywords: 'soal ujian formula grader excel test',
        color: '#16A34A',
        softBg: '#ECFDF5',
        icon: Table2,
      },
      {
        key: 'challenges',
        label: 'BE-Challenge',
        cellRef: 'B4',
        formula: '=SORT(LEADERBOARD, "Points", -1)',
        keywords: 'challenge komunitas leaderboard submisi moderasi solver',
        color: '#D97706',
        softBg: '#FFFBEB',
        icon: Trophy,
      },
      {
        key: 'interactive',
        label: 'Mini-Task & Pattern',
        cellRef: 'B5',
        formula: '=GRID.VALIDATE(MINITASKS, PATTERNS_6X6)',
        keywords: 'mini task quiz pilihan ganda pattern conditional formatting grid',
        color: '#0D9488',
        softBg: '#F0FDFA',
        icon: Grid2x2,
      },
    ],
  },
  {
    heading: 'MONETISASI & OPERASIONAL',
    items: [
      {
        key: 'products',
        label: 'Produk, Paket & Member',
        cellRef: 'C1',
        formula: '=BILLING.SYNC(PLANS, ORDERS, MEMBERS)',
        keywords: 'katalog ebook kursus produk member user akun role paket subscription transaksi order',
        color: '#4F46E5',
        softBg: '#EEF2FF',
        icon: ShoppingBag,
      },
      {
        key: 'inbox',
        label: 'Inbox Bantuan',
        cellRef: 'C2',
        formula: '=FILTER(TICKETS, STATUS<>"Arsip")',
        keywords: 'tiket pesan bantuan support contact balas',
        color: '#0284C7',
        softBg: '#F0F9FF',
        icon: Inbox,
      },
    ],
  },
  {
    heading: 'SISTEM',
    items: [
      {
        key: 'settings',
        label: 'Konfigurasi & Audit',
        cellRef: 'D1',
        formula: '=CONFIG.LIVE("perdalamexcel.id", MONGODB)',
        keywords: 'pengaturan hero banner backup export import json reset audit log mongodb',
        color: '#475569',
        softBg: '#F1F5F9',
        icon: Settings,
      },
    ],
  },
];

const FLAT_NAV = NAV_GROUPS.flatMap((g) => g.items);
const VALID_TABS = new Set<AdminTabKey>(FLAT_NAV.map((n) => n.key));

export function AdminPage() {
  const { state, dbStatus } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();

  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('be_admin_authed') === '1';
    } catch {
      return false;
    }
  });
  const [email, setEmail] = useState('admin@perdalamexcel.id');
  const [password, setPassword] = useState('admin123');
  const [loginErr, setLoginErr] = useState('');

  const tabFromUrl = searchParams.get('tab') as AdminTabKey | null;
  const activeTab: AdminTabKey =
    tabFromUrl && VALID_TABS.has(tabFromUrl) ? tabFromUrl : 'overview';

  const setActiveTab = (tab: AdminTabKey) => {
    if (tab === 'overview') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tab }, { replace: true });
    }
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!authed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
        setCmdQuery('');
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authed]);

  const cmdMatches = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return FLAT_NAV;
    return FLAT_NAV.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.cellRef.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [cmdQuery]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && password.trim().length >= 4) {
      setAuthed(true);
      setLoginErr('');
      try {
        localStorage.setItem('be_admin_authed', '1');
      } catch {
        // ignore
      }
    } else {
      setLoginErr('Masukkan email dan kata sandi (minimal 4 karakter).');
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    try {
      localStorage.removeItem('be_admin_authed');
    } catch {
      // ignore
    }
  };

  const unreadCount = state.tickets.filter((t) => t.status === 'Baru').length;
  const pendingSubCount = state.challengeSubmissions.filter((s) => s.status === 'Pending').length;
  const totalArticles = state.categories.reduce((acc, c) => acc + c.topics.length, 0);
  const totalRevenue = state.orders
    .filter((o) => o.status === 'Lunas')
    .reduce((sum, o) => sum + o.amount, 0);

  // Clean Modern Colorful Split Login Gate
  if (!authed) {
    return (
      <div className="admin-console flex min-h-screen flex-col bg-white text-[#0F172A]">
        <div className="grid h-1 w-full grid-cols-4">
          <div className="bg-[#16A34A]" />
          <div className="bg-[#0D9488]" />
          <div className="bg-[#2563EB]" />
          <div className="bg-[#F59E0B]" />
        </div>

        <div className="grid flex-1 grid-cols-1 md:grid-cols-12">
          {/* Left Colorful Crisp Editorial Panel */}
          <div className="admin-cell-grid relative hidden flex-col justify-between border-r border-slate-200 bg-[#F8FAFC] p-10 md:col-span-6 md:flex lg:col-span-7 lg:p-14">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BelajarExcelLogo compact />
                <span className="admin-mono rounded-md border border-emerald-200 bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                  ADMIN CONSOLE
                </span>
              </div>
              <span className="admin-mono text-[11px] font-semibold text-slate-400">
                MONGODB CONNECTED
              </span>
            </div>

            <div className="max-w-lg space-y-6">
              <div className="admin-mono inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#1D4ED8]">
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                WORKBOOK CMS · BILLING · AUTO-GRADER
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0F172A] lg:text-[42px]">
                Kelola kurikulum, monetisasi Pro, dan komunitas dalam satu ruang kerja bersih.
              </h1>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Setiap pembaruan materi, skema harga Beli Sekali / Subscription, soal XL-Test,
                hingga transaksi member langsung tersinkronisasi ke MongoDB &amp; halaman publik.
              </p>

              {/* 3 Color-Coded Spec Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-blue-200 bg-[#EFF6FF] p-3.5">
                  <div className="admin-mono text-[10px] font-bold text-[#1D4ED8]">MATERI DOCS</div>
                  <div className="admin-mono mt-1 text-xl font-extrabold text-[#0F172A]">
                    {totalArticles}
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3.5">
                  <div className="admin-mono text-[10px] font-bold text-[#15803D]">PENDAPATAN</div>
                  <div className="admin-mono mt-1 truncate text-base font-extrabold text-[#0F172A]">
                    {formatRupiah(totalRevenue)}
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-[#FFFBEB] p-3.5">
                  <div className="admin-mono text-[10px] font-bold text-[#B45309]">LATIHAN</div>
                  <div className="admin-mono mt-1 text-xl font-extrabold text-[#0F172A]">
                    {state.xlTestProblems.length +
                      state.miniTasks.length +
                      state.patternPuzzles.length}
                  </div>
                </div>
              </div>
            </div>

            <div className="admin-mono flex items-center justify-between border-t border-slate-200 pt-5 text-[11px] text-slate-500">
              <span>fx =AUTH.VERIFY(ADMIN_ROLE)</span>
              <Link to="/" className="font-bold text-[#16A34A] hover:underline">
                ← Kembali ke Situs Publik
              </Link>
            </div>
          </div>

          {/* Right Clean Form Panel */}
          <div className="flex flex-col justify-center bg-white px-6 py-12 sm:px-12 md:col-span-6 lg:col-span-5 lg:px-16">
            <div className="mx-auto w-full max-w-sm">
              <div className="mb-8">
                <span className="admin-mono inline-block rounded-md bg-[#ECFDF5] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-widest text-[#15803D]">
                  Otentikasi Administrator
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0F172A]">
                  Masuk ke Console
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Gunakan akun pengelola untuk mengakses ruang kerja CMS &amp; Billing.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] transition focus:border-[#16A34A] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">Kata Sandi</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F172A] transition focus:border-[#16A34A] focus:bg-white focus:outline-none"
                  />
                </div>

                {loginErr && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                    {loginErr}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#16A34A] py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#15803D]"
                >
                  Masuk ke Dashboard Admin →
                </button>
              </form>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <div className="admin-mono flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-bold text-slate-700">DEMO</span>
                  <span>admin@perdalamexcel.id / admin123</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentNav = FLAT_NAV.find((n) => n.key === activeTab) ?? FLAT_NAV[0];

  return (
    <div className="admin-console flex min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-[1px] md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Clean White Navigation Rail with Color-Coded Modules */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[252px] shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-150 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* 4-Color Flat Brand Accent Top Strip */}
        <div className="grid h-1 w-full shrink-0 grid-cols-4">
          <div className="bg-[#16A34A]" />
          <div className="bg-[#0D9488]" />
          <div className="bg-[#2563EB]" />
          <div className="bg-[#F59E0B]" />
        </div>

        {/* Rail Header */}
        <div className="flex h-14 items-center justify-between border-b border-slate-100 px-4">
          <Link to="/" className="flex items-center gap-2">
            <BelajarExcelLogo compact />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 md:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading}>
              <div className="admin-mono px-2.5 pb-1.5 text-[10px] font-bold tracking-[0.09em] text-slate-400">
                {group.heading}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const active = activeTab === item.key;
                  const showInboxBadge = item.key === 'inbox' && unreadCount > 0;
                  const showChallengeBadge = item.key === 'challenges' && pendingSubCount > 0;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.key);
                        setSidebarOpen(false);
                      }}
                      style={
                        active
                          ? { backgroundColor: item.softBg, color: '#0F172A' }
                          : undefined
                      }
                      className={`group relative flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors ${
                        active
                          ? 'font-bold shadow-2xs'
                          : 'font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {active && (
                        <span
                          style={{ backgroundColor: item.color }}
                          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full"
                        />
                      )}
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={
                            active
                              ? { backgroundColor: item.color, color: '#FFFFFF' }
                              : { backgroundColor: item.softBg, color: item.color }
                          }
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors"
                        >
                          <item.icon className="h-3.5 w-3.5" strokeWidth={2.1} />
                        </span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      {showInboxBadge ? (
                        <span className="admin-mono rounded-full bg-[#E11D48] px-2 py-0.5 text-[10px] font-bold text-white">
                          {unreadCount}
                        </span>
                      ) : showChallengeBadge ? (
                        <span className="admin-mono rounded-full bg-[#F59E0B] px-2 py-0.5 text-[10px] font-bold text-[#0F172A]">
                          {pendingSubCount}
                        </span>
                      ) : (
                        <span
                          style={active ? { color: item.color } : undefined}
                          className={`admin-mono text-[10px] font-bold ${
                            active ? '' : 'text-slate-300 opacity-0 group-hover:opacity-100'
                          }`}
                        >
                          {item.cellRef}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Operator Card */}
        <div className="border-t border-slate-100 bg-slate-50/70 p-3">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#16A34A] text-xs font-extrabold text-white">
                AS
              </span>
              <div className="min-w-0 leading-tight">
                <div className="truncate text-xs font-bold text-[#0F172A]">Andi Setiadi</div>
                <div className="admin-mono truncate text-[10px] font-semibold text-[#16A34A]">
                  Super Admin
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Keluar Console"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Clean Colorful Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-700 hover:bg-slate-100 md:hidden"
              aria-label="Buka menu admin"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                style={{ backgroundColor: currentNav.softBg, color: currentNav.color }}
                className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg sm:flex"
              >
                <currentNav.icon className="h-4 w-4" strokeWidth={2.1} />
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-sm font-extrabold tracking-tight text-[#0F172A]">
                  {currentNav.label}
                </h1>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setCmdOpen(true);
                setCmdQuery('');
              }}
              className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition hover:border-[#2563EB] hover:bg-white hover:text-slate-900 sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Cari modul...</span>
              <kbd className="admin-mono rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
                Ctrl+K
              </kbd>
            </button>

            {/* Live MongoDB Status Pill */}
            <span
              className={`admin-mono hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-bold xl:inline-flex ${
                dbStatus === 'connected'
                  ? 'border-emerald-200 bg-[#ECFDF5] text-[#15803D]'
                  : dbStatus === 'syncing' || dbStatus === 'connecting'
                  ? 'border-amber-200 bg-[#FFFBEB] text-[#B45309]'
                  : 'border-slate-200 bg-slate-100 text-slate-600'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  dbStatus === 'connected'
                    ? 'bg-[#16A34A]'
                    : dbStatus === 'syncing' || dbStatus === 'connecting'
                    ? 'bg-[#F59E0B] animate-pulse'
                    : 'bg-slate-400'
                }`}
              />
              {dbStatus === 'connected'
                ? 'MONGODB LIVE'
                : dbStatus === 'syncing'
                ? 'SYNCING...'
                : dbStatus === 'connecting'
                ? 'CONNECTING...'
                : 'LOCAL CACHE'}
            </span>

            <Link
              to="/"
              className="inline-flex items-center gap-1 rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#15803D]"
            >
              Situs Publik
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {/* Color-Accented Excel Formula Bar Strip */}
        <div className="flex h-9 items-center border-b border-slate-200 bg-white text-xs">
          <div
            style={{ backgroundColor: currentNav.color }}
            className="admin-mono flex h-full w-14 shrink-0 items-center justify-center font-bold text-white"
          >
            {currentNav.cellRef}
          </div>
          <div className="flex h-full w-10 shrink-0 items-center justify-center border-r border-slate-200 bg-slate-50 font-serif italic text-slate-400">
            fx
          </div>
          <div className="admin-mono flex flex-1 items-center justify-between gap-4 overflow-hidden px-3.5 text-[11.5px] text-slate-700">
            <span className="truncate font-medium">{currentNav.formula}</span>
            <span className="hidden shrink-0 items-center gap-1.5 text-[10.5px] text-slate-400 md:inline-flex">
              <Terminal className="h-3 w-3 text-[#16A34A]" />
              {totalArticles} Docs · {state.xlTestProblems.length} XL · {state.miniTasks.length} MT ·{' '}
              {state.orders.length} Orders
            </span>
          </div>
        </div>

        {/* Active Module Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7">
          {activeTab === 'overview' && <AdminOverview onNavigate={setActiveTab} />}
          {activeTab === 'articles' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
              <AdminArticlesTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'media-faq' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
              <AdminMediaFaqTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'xl-test' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
              <AdminXlTestTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'challenges' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
              <AdminChallengesTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'interactive' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
              <AdminInteractiveTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'products' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
              <AdminProductsMembersTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'inbox' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
              <AdminInboxTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
              <AdminSettingsTab onNotify={notify} />
            </div>
          )}
        </main>
      </div>

      {/* Admin Command Palette (Ctrl+K) */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 p-4 pt-20 backdrop-blur-[1px]"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-slate-100 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#2563EB]" />
              <input
                autoFocus
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Ketik nama modul admin atau kode cell (misal: B5, Transaksi, Pattern)..."
                className="flex-1 bg-transparent text-xs font-medium text-[#0F172A] focus:outline-none"
              />
              <kbd className="admin-mono rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-bold text-slate-400">
                ESC
              </kbd>
            </div>
            <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto p-1.5">
              {cmdMatches.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab(item.key);
                      setCmdOpen(false);
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs hover:bg-slate-50"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        style={{ backgroundColor: item.softBg, color: item.color }}
                        className="flex h-7 w-7 items-center justify-center rounded-lg"
                      >
                        <item.icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-bold text-[#0F172A]">{item.label}</span>
                    </span>
                    <span
                      style={{ backgroundColor: item.softBg, color: item.color }}
                      className="admin-mono rounded px-2 py-0.5 text-[10px] font-bold"
                    >
                      {item.cellRef}
                    </span>
                  </button>
                </li>
              ))}
              {cmdMatches.length === 0 && (
                <li className="p-6 text-center text-xs text-slate-400">Modul tidak ditemukan.</li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Clean Vibrant Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-[#0F1F18] px-4 py-3 text-xs font-semibold text-white shadow-xl">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#16A34A] text-white">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
