import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Table2,
  Trophy,
  ShoppingBag,
  Inbox,
  Settings,
  LogOut,
  ArrowUpRight,
  Menu,
  X,
  Check,
  Terminal,
} from 'lucide-react';
import { useCms } from '../store/cmsStore';
import { AdminOverview, type AdminTabKey } from './admin/AdminOverview';
import { AdminArticlesTab } from './admin/AdminArticlesTab';
import { AdminChallengesTab, AdminXlTestTab } from './admin/AdminPracticeTab';
import { AdminInboxTab, AdminProductsMembersTab } from './admin/AdminCommerceInboxTab';
import { AdminSettingsTab } from './admin/AdminSettingsTab';

interface NavGroup {
  heading: string;
  items: {
    key: AdminTabKey;
    label: string;
    cellRef: string;
    formula: string;
    icon: typeof LayoutDashboard;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'RINGKASAN',
    items: [
      {
        key: 'overview',
        label: 'Ikhtisar',
        cellRef: 'A1',
        formula: '=WORKBOOK.SUMMARY("BelajarExcel.id", "7D")',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    heading: 'KONTEN & KURIKULUM',
    items: [
      {
        key: 'articles',
        label: 'Materi & Kategori',
        cellRef: 'B1',
        formula: '=DOCS.QUERY(CATEGORIES, "PUBLISHED")',
        icon: BookOpen,
      },
      {
        key: 'xl-test',
        label: 'Bank Soal XL-Test',
        cellRef: 'B2',
        formula: '=XLTEST.GRADER("Easy:Championship")',
        icon: Table2,
      },
      {
        key: 'challenges',
        label: 'BE-Challenge',
        cellRef: 'B3',
        formula: '=SORT(LEADERBOARD, "Points", -1)',
        icon: Trophy,
      },
    ],
  },
  {
    heading: 'OPERASIONAL',
    items: [
      {
        key: 'products',
        label: 'Produk & Member',
        cellRef: 'C1',
        formula: '=CATALOG.SYNC(PRODUCTS, MEMBERS)',
        icon: ShoppingBag,
      },
      {
        key: 'inbox',
        label: 'Inbox Bantuan',
        cellRef: 'C2',
        formula: '=FILTER(TICKETS, STATUS<>"Arsip")',
        icon: Inbox,
      },
    ],
  },
  {
    heading: 'SISTEM',
    items: [
      {
        key: 'settings',
        label: 'Konfigurasi Situs',
        cellRef: 'D1',
        formula: '=CONFIG.LIVE("belajarexcel.id")',
        icon: Settings,
      },
    ],
  },
];

const FLAT_NAV = NAV_GROUPS.flatMap((g) => g.items);

export function AdminPage() {
  const { state } = useCms();
  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('be_admin_authed') === '1';
    } catch {
      return false;
    }
  });
  const [email, setEmail] = useState('admin@belajarexcel.id');
  const [password, setPassword] = useState('admin123');
  const [loginErr, setLoginErr] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTabKey>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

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
  const totalArticles = state.categories.reduce((acc, c) => acc + c.topics.length, 0);

  // Split Architectural Login Gate (Anti-Slop)
  if (!authed) {
    return (
      <div className="admin-console grid min-h-screen grid-cols-1 bg-white text-[#111815] md:grid-cols-12">
        {/* Left Editorial Grid Panel */}
        <div className="admin-cell-grid relative hidden flex-col justify-between border-r border-[#E4E7E5] bg-[#FAFBFB] p-10 md:col-span-6 md:flex lg:col-span-7 lg:p-14">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#16804a] font-mono text-xs font-bold text-white">
                BE
              </span>
              <span className="text-sm font-bold tracking-tight text-[#111815]">
                BelajarExcel.id
              </span>
              <span className="admin-mono rounded border border-[#D8DFDB] bg-white px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5A6560]">
                CONSOLE
              </span>
            </div>
            <span className="admin-mono text-[11px] text-[#7A8680]">BUILD 2026.12</span>
          </div>

          <div className="max-w-lg space-y-6">
            <div className="admin-mono inline-flex items-center gap-2 border border-[#D5E2DA] bg-white px-2.5 py-1 text-[11px] font-medium text-[#16804a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16804a]" />
              WORKBOOK CMS &amp; AUTO-GRADER ENGINE
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#111815] lg:text-[44px]">
              Kendali penuh kurikulum, soal XL-Test, dan komunitas dalam satu grid.
            </h1>
            <p className="text-[15px] leading-relaxed text-[#525E58]">
              Dirancang presisi tanpa distraksi. Setiap revisi materi, kunci rumus, maupun skor
              leaderboard langsung aktif di halaman publik BelajarExcel.id.
            </p>

            {/* Spreadsheet Spec Strip */}
            <div className="grid grid-cols-3 border border-[#E4E7E5] bg-white">
              <div className="border-r border-[#E4E7E5] p-3.5">
                <div className="admin-mono text-[10px] text-[#7A8680]">CELL A1 · MATERI</div>
                <div className="admin-mono mt-1 text-lg font-bold text-[#111815]">
                  {totalArticles}
                </div>
              </div>
              <div className="border-r border-[#E4E7E5] p-3.5">
                <div className="admin-mono text-[10px] text-[#7A8680]">CELL B1 · XL-TEST</div>
                <div className="admin-mono mt-1 text-lg font-bold text-[#111815]">
                  {state.xlTestProblems.length}
                </div>
              </div>
              <div className="p-3.5">
                <div className="admin-mono text-[10px] text-[#7A8680]">CELL C1 · TIKET</div>
                <div className="admin-mono mt-1 text-lg font-bold text-[#16804a]">
                  {state.tickets.length}
                </div>
              </div>
            </div>
          </div>

          <div className="admin-mono flex items-center justify-between border-t border-[#E4E7E5] pt-5 text-[11px] text-[#7A8680]">
            <span>fx =AUTH.VERIFY(ADMIN_ROLE)</span>
            <Link to="/" className="font-semibold text-[#111815] hover:text-[#16804a]">
              ← Kembali ke Situs Publik
            </Link>
          </div>
        </div>

        {/* Right Crisp Form Panel */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 md:col-span-6 lg:col-span-5 lg:px-16">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-8">
              <span className="admin-mono text-[11px] font-semibold uppercase tracking-widest text-[#16804a]">
                Otentikasi Administrator
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.025em] text-[#111815]">
                Masuk ke Console
              </h2>
              <p className="mt-1 text-sm text-[#5A6560]">
                Gunakan akun pengelola untuk mengakses ruang kerja CMS.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#D4DBD7] bg-white px-3.5 py-2.5 text-sm text-[#111815] transition focus:border-[#16804a] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Kata Sandi</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#D4DBD7] bg-white px-3.5 py-2.5 text-sm text-[#111815] transition focus:border-[#16804a] focus:outline-none"
                />
              </div>

              {loginErr && (
                <p className="border-l-2 border-rose-600 pl-2.5 text-xs font-medium text-rose-700">
                  {loginErr}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-md bg-[#111815] py-2.5 text-sm font-semibold text-white transition hover:bg-[#16804a]"
              >
                Masuk ke Dashboard Admin
              </button>
            </form>

            <div className="mt-6 border-t border-[#ECEFEF] pt-4">
              <div className="admin-mono flex items-center justify-between text-[11px] text-[#7A8680]">
                <span>DEMO ACCESS</span>
                <span className="text-[#2E3833]">admin@belajarexcel.id / admin123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentNav = FLAT_NAV.find((n) => n.key === activeTab) ?? FLAT_NAV[0];

  return (
    <div className="admin-console flex min-h-screen bg-white text-[#111815]">
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Precision Light Rail (Hairline Border, Zero Neon Bloat) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[232px] shrink-0 flex-col border-r border-[#E4E7E5] bg-[#FAFBFB] transition-transform duration-150 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Rail Header */}
        <div className="flex h-12 items-center justify-between border-b border-[#E4E7E5] px-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-[#16804a] font-mono text-[11px] font-bold text-white">
              BE
            </span>
            <span className="text-[13.5px] font-extrabold tracking-tight text-[#111815]">
              BelajarExcel<span className="text-[#16804a]">.id</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded p-1 text-[#5A6560] hover:bg-[#ECEFEF] md:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 space-y-5 overflow-y-auto px-2.5 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading}>
              <div className="admin-mono px-2.5 pb-1.5 text-[10px] font-semibold tracking-[0.08em] text-[#839089]">
                {group.heading}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = activeTab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.key);
                        setSidebarOpen(false);
                      }}
                      className={`group relative flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-[13px] transition-colors ${
                        active
                          ? 'bg-[#EAF3EE] font-semibold text-[#111815]'
                          : 'font-medium text-[#4A5550] hover:bg-[#F0F2F1] hover:text-[#111815]'
                      }`}
                    >
                      {/* Sharp 2px Emerald Indicator */}
                      {active && (
                        <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-r bg-[#16804a]" />
                      )}
                      <span className="flex items-center gap-2.5 truncate">
                        <item.icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#16804a]' : 'text-[#7C8882] group-hover:text-[#2E3833]'
                          }`}
                          strokeWidth={1.85}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.key === 'inbox' && unreadCount > 0 ? (
                        <span className="admin-mono rounded bg-[#111815] px-1.5 py-0.5 text-[10px] font-bold text-white">
                          {unreadCount}
                        </span>
                      ) : (
                        <span
                          className={`admin-mono text-[10px] ${
                            active ? 'text-[#16804a]' : 'text-[#A2ADA7] opacity-0 group-hover:opacity-100'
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

        {/* Bottom Status & Operator */}
        <div className="border-t border-[#E4E7E5] p-3">
          <div className="flex items-center justify-between gap-2 px-1.5 py-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#D4DBD7] bg-white text-[11px] font-bold text-[#111815]">
                AS
              </span>
              <div className="min-w-0 leading-tight">
                <div className="truncate text-xs font-bold text-[#111815]">Andi Setiadi</div>
                <div className="admin-mono truncate text-[10px] text-[#7A8680]">Super Admin</div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Keluar Console"
              className="rounded-md p-1.5 text-[#6D7A74] transition hover:bg-[#ECEFEF] hover:text-[#111815]"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Precision Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Bar (48px) */}
        <header className="sticky top-0 z-30 flex h-12 items-center justify-between gap-4 border-b border-[#E4E7E5] bg-white/95 px-4 backdrop-blur-xs sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-md border border-[#E4E7E5] p-1.5 text-[#4A5550] hover:bg-[#F5F7F6] md:hidden"
              aria-label="Buka menu admin"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-xs text-[#7A8680] min-w-0">
              <span className="hidden sm:inline">Console</span>
              <span className="hidden sm:inline">/</span>
              <h1 className="truncate text-[13.5px] font-bold text-[#111815]">
                {currentNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="admin-mono hidden items-center gap-1.5 text-[11px] text-[#5A6560] lg:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16804a]" />
              SYNC AKTIF
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1 rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs font-semibold text-[#111815] transition hover:border-[#16804a] hover:text-[#16804a]"
            >
              Situs Publik
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {/* Excel-Native Formula Bar Strip (34px) */}
        <div className="flex h-9 items-center border-b border-[#E4E7E5] bg-[#FAFBFB] text-xs">
          <div className="admin-mono flex h-full w-14 shrink-0 items-center justify-center border-r border-[#E4E7E5] font-semibold text-[#16804a]">
            {currentNav.cellRef}
          </div>
          <div className="flex h-full w-10 shrink-0 items-center justify-center border-r border-[#E4E7E5] font-serif italic text-[#7A8680]">
            fx
          </div>
          <div className="admin-mono flex flex-1 items-center justify-between gap-4 overflow-hidden px-3.5 text-[11.5px] text-[#3B4741]">
            <span className="truncate">{currentNav.formula}</span>
            <span className="hidden shrink-0 items-center gap-1.5 text-[10.5px] text-[#839089] sm:inline-flex">
              <Terminal className="h-3 w-3" />
              {state.categories.length} Cat · {totalArticles} Docs · {state.xlTestProblems.length} XL-Test
            </span>
          </div>
        </div>

        {/* Active Module Canvas */}
        <main className="flex-1 bg-white">
          {activeTab === 'overview' && <AdminOverview onNavigate={setActiveTab} />}
          {activeTab === 'articles' && (
            <div className="p-5 sm:p-7">
              <AdminArticlesTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'xl-test' && (
            <div className="p-5 sm:p-7">
              <AdminXlTestTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'challenges' && (
            <div className="p-5 sm:p-7">
              <AdminChallengesTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'products' && (
            <div className="p-5 sm:p-7">
              <AdminProductsMembersTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'inbox' && (
            <div className="p-5 sm:p-7">
              <AdminInboxTab onNotify={notify} />
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="p-5 sm:p-7">
              <AdminSettingsTab onNotify={notify} />
            </div>
          )}
        </main>
      </div>

      {/* Minimalist Sharp Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-md border border-[#111815] bg-[#111815] px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-[#16804a] text-white">
            <Check className="h-3 w-3" />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
