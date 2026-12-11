import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trophy,
  BookOpen,
  ShoppingBag,
  LogOut,
  CheckCircle2,
  Crown,
  Receipt,
  ShieldCheck,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { MemberMobileBottomNav, SaasHeader } from '../components/SaasHeader';
import { useCms } from '../store/cmsStore';
import { formatRupiah } from '../data/monetization';

type PortalSection = 'all' | 'subscription' | 'curriculum' | 'orders' | 'products';

const SECTION_TABS: { key: PortalSection; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'subscription', label: 'Langganan' },
  { key: 'curriculum', label: 'Kurikulum' },
  { key: 'orders', label: 'Transaksi' },
  { key: 'products', label: 'Produk' },
];

export function MemberPortalPage() {
  const { state, userAccess, memberSession, activeMember, cancelUserSubscription, logoutMember } =
    useCms();
  const navigate = useNavigate();
  const [section, setSection] = useState<PortalSection>('all');

  const displayName = activeMember?.name ?? memberSession?.name ?? 'Member PerdalamExcel';
  const displayEmail = activeMember?.email ?? memberSession?.email ?? '';
  const displayTier = activeMember?.tier ?? memberSession?.tier ?? 'Gratis';
  const displayId = activeMember?.id ?? memberSession?.memberId ?? '';

  const xlCount = (() => {
    try {
      const localCount = JSON.parse(localStorage.getItem('be_xltest_history') || '[]').length;
      return Math.max(localCount, activeMember?.xlTestsDone ?? 0);
    } catch {
      return activeMember?.xlTestsDone ?? 0;
    }
  })();

  const mtCount = (() => {
    try {
      return JSON.parse(localStorage.getItem('be_minitask_history') || '[]').length;
    } catch {
      return 0;
    }
  })();

  const claimedIds: string[] = (() => {
    try {
      return JSON.parse(localStorage.getItem('be_claimed_products') || '[]');
    } catch {
      return [];
    }
  })();

  const claimedProducts = state.products.filter((p) => claimedIds.includes(p.id));
  const ownedCategories = state.categories.filter((c) =>
    userAccess.purchasedCategorySlugs.includes(c.slug)
  );
  const myOrders = state.orders.filter(
    (o) =>
      o.buyerEmail.toLowerCase() === displayEmail.toLowerCase() ||
      o.buyerName.toLowerCase() === displayName.toLowerCase()
  );

  const handleLogout = () => {
    logoutMember();
    navigate('/member/login', { replace: true });
  };

  const showSub = section === 'all' || section === 'subscription';
  const showCurriculum = section === 'all' || section === 'curriculum';
  const showOrders = section === 'all' || section === 'orders';
  const showProducts = section === 'all' || section === 'products';

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-[#0F172A] md:pb-12">
      <SaasHeader badgeText="PE" brandTitle="Portal Member" brandSub="Layanan PerdalamExcel" />

      <div className="mx-auto max-w-5xl space-y-4 px-3.5 pt-4 sm:space-y-6 sm:px-6 sm:pt-8">
        {/* Mobile-First Profile Hero Card */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <div className="p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#16A34A] text-lg font-black text-white shadow-xs sm:h-14 sm:w-14 sm:text-xl">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="be-mono inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                      <ShieldCheck className="h-3 w-3" /> Terverifikasi
                    </span>
                    <span
                      className={`be-mono rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        displayTier === 'Pro Member'
                          ? 'bg-[#FFFBEB] text-[#B45309]'
                          : displayTier === 'Admin'
                          ? 'bg-[#EEF2FF] text-[#4338CA]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {displayTier}
                    </span>
                    {displayId && (
                      <span className="be-mono hidden text-[10px] text-slate-400 sm:inline">
                        {displayId}
                      </span>
                    )}
                  </div>
                  <h1 className="mt-1 truncate text-lg font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
                    Halo, {displayName}
                  </h1>
                  <p className="be-mono truncate text-[11px] text-slate-500 sm:text-xs">
                    {displayEmail}
                  </p>
                </div>
              </div>

              {/* Compact Logout Icon on Mobile / Full Button on Desktop */}
              <button
                type="button"
                onClick={handleLogout}
                title="Keluar Akun"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Keluar Akun</span>
              </button>
            </div>

            {/* Compact 3-Column Metric Strip (Always 3 Columns Even on Mobile!) */}
            <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
              <Link
                to="/xl-test"
                className="rounded-xl border border-emerald-200/80 bg-[#ECFDF5] p-3 transition hover:border-[#16A34A] sm:p-4"
              >
                <div className="flex items-center justify-between">
                  <Trophy className="h-4 w-4 text-[#16A34A]" />
                  <ArrowRight className="hidden h-3.5 w-3.5 text-[#16A34A] sm:block" />
                </div>
                <div className="be-mono mt-1.5 text-lg font-extrabold text-[#0F172A] sm:text-2xl">
                  {xlCount}
                </div>
                <div className="truncate text-[10.5px] font-bold text-[#15803D] sm:text-xs">
                  XL-Test
                </div>
              </Link>

              <Link
                to="/mini-task"
                className="rounded-xl border border-blue-200/80 bg-[#EFF6FF] p-3 transition hover:border-[#2563EB] sm:p-4"
              >
                <div className="flex items-center justify-between">
                  <Zap className="h-4 w-4 text-[#2563EB]" />
                  <ArrowRight className="hidden h-3.5 w-3.5 text-[#2563EB] sm:block" />
                </div>
                <div className="be-mono mt-1.5 text-lg font-extrabold text-[#0F172A] sm:text-2xl">
                  {mtCount}
                </div>
                <div className="truncate text-[10.5px] font-bold text-[#1D4ED8] sm:text-xs">
                  Mini-Task
                </div>
              </Link>

              <Link
                to="/member/products"
                className="rounded-xl border border-amber-200/80 bg-[#FFFBEB] p-3 transition hover:border-[#D97706] sm:p-4"
              >
                <div className="flex items-center justify-between">
                  <ShoppingBag className="h-4 w-4 text-[#D97706]" />
                  <ArrowRight className="hidden h-3.5 w-3.5 text-[#D97706] sm:block" />
                </div>
                <div className="be-mono mt-1.5 text-lg font-extrabold text-[#0F172A] sm:text-2xl">
                  {claimedProducts.length + ownedCategories.length}
                </div>
                <div className="truncate text-[10.5px] font-bold text-[#B45309] sm:text-xs">
                  Akses Materi
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Mobile-First Horizontal Scrollable Section Filter Tabs */}
        <div className="-mx-3.5 flex gap-1.5 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:px-0">
          {SECTION_TABS.map((tab) => {
            const active = section === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSection(tab.key)}
                className={`min-h-[38px] shrink-0 rounded-xl px-4 text-xs font-bold transition ${
                  active
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Subscription & Purchased Curricula Bento */}
        {(showSub || showCurriculum) && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {showSub && (
              <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
                <div className="h-1.5 w-full bg-[#16A34A]" />
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#15803D]">
                        <Crown className="h-4 w-4 text-amber-500" /> Status Langganan
                      </span>
                      <span
                        className={`be-mono rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                          userAccess.subscriptionPlanId
                            ? 'bg-[#ECFDF5] text-[#15803D]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {userAccess.subscriptionPlanId ? 'AKTIF' : 'GRATIS'}
                      </span>
                    </div>
                    <h2 className="mt-2.5 text-lg font-extrabold text-[#0F172A] sm:text-xl">
                      {userAccess.subscriptionPlanName ?? 'Gratis (15 Kurikulum Dasar)'}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {userAccess.subscriptionPlanId
                        ? `Berlaku hingga: ${userAccess.subscriptionExpiresAt}. Seluruh kurikulum Pro & studi kasus terbuka.`
                        : 'Upgrade ke Pro untuk membuka LAMBDA, PowerPivot, Pivot Table, dan seluruh studi kasus.'}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <Link
                      to="/pricing"
                      className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#16A34A] px-4 text-xs font-bold text-white transition hover:bg-[#15803D]"
                    >
                      {userAccess.subscriptionPlanId ? 'Ubah / Lihat Paket' : 'Upgrade ke Pro →'}
                    </Link>
                    {userAccess.subscriptionPlanId && (
                      <button
                        type="button"
                        onClick={cancelUserSubscription}
                        className="min-h-[44px] rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 hover:bg-slate-50"
                      >
                        Batalkan
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {showCurriculum && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
                <div className="h-1.5 w-full bg-[#2563EB]" />
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                      <BookOpen className="h-4 w-4" /> Kurikulum Dibeli ({ownedCategories.length})
                    </span>
                    <Link
                      to="/pricing"
                      className="be-mono text-[11px] font-bold text-[#2563EB] hover:underline"
                    >
                      Cari Modul →
                    </Link>
                  </div>
                  {ownedCategories.length === 0 ? (
                    <div className="mt-3 space-y-3">
                      <p className="text-xs leading-relaxed text-slate-500">
                        Belum ada kurikulum satuan (Beli Sekali) yang dibeli. Lihat modul premium
                        yang bisa dibeli sekali untuk akses selamanya.
                      </p>
                      <Link
                        to="/pricing"
                        className="flex min-h-[42px] w-full items-center justify-center rounded-xl border border-blue-200 bg-[#EFF6FF] text-xs font-bold text-[#1D4ED8] hover:bg-blue-100"
                      >
                        Jelajahi Kurikulum Premium →
                      </Link>
                    </div>
                  ) : (
                    <ul className="mt-3 space-y-2">
                      {ownedCategories.map((c) => (
                        <li
                          key={c.slug}
                          className="flex items-center justify-between gap-2 rounded-xl border border-blue-100 bg-[#EFF6FF]/60 px-3.5 py-3 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-bold text-[#0F172A]">{c.title}</div>
                            <div className="be-mono text-[10px] text-slate-500">
                              {c.topicCount} materi · Akses selamanya
                            </div>
                          </div>
                          <Link
                            to={`/docs/${c.slug}`}
                            className="shrink-0 rounded-lg bg-[#2563EB] px-3 py-1.5 text-[11px] font-bold text-white"
                          >
                            Buka
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Transaction History (Mobile Card Rows -> Desktop Clean Strip) */}
        {showOrders && (
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A] sm:text-base">
                <Receipt className="h-4 w-4 text-[#16A34A]" /> Riwayat Transaksi ({myOrders.length})
              </h2>
              <Link to="/pricing" className="be-mono text-[11px] font-bold text-[#16A34A] hover:underline">
                Paket Pro →
              </Link>
            </div>
            {myOrders.length === 0 ? (
              <p className="mt-2.5 text-xs text-slate-500">
                Belum ada transaksi tercatat untuk email <strong>{displayEmail}</strong>.
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5 sm:divide-y sm:divide-slate-100 sm:space-y-0">
                {myOrders.map((ord) => (
                  <li
                    key={ord.id}
                    className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="be-mono font-bold text-[#16A34A]">{ord.id}</span>
                        <span className="text-slate-300">·</span>
                        <span className="font-bold text-[#0F172A]">{ord.itemTitle}</span>
                      </div>
                      <div className="be-mono mt-0.5 text-[10.5px] text-slate-400">
                        {ord.paymentMethod} · {ord.createdAt}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 sm:justify-end">
                      <span className="be-mono text-sm font-extrabold text-[#0F172A]">
                        {formatRupiah(ord.amount)}
                      </span>
                      <span
                        className={`be-mono rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          ord.status === 'Lunas'
                            ? 'bg-[#ECFDF5] text-[#15803D]'
                            : ord.status === 'Menunggu'
                            ? 'bg-[#FFFBEB] text-[#B45309]'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {ord.status}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Claimed Digital Products */}
        {showProducts && (
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-[#0F172A] sm:text-base">
                Materi &amp; Produk Kamu ({claimedProducts.length})
              </h2>
              <Link
                to="/member/products"
                className="be-mono text-[11px] font-bold text-[#D97706] hover:underline"
              >
                Katalog →
              </Link>
            </div>
            {claimedProducts.length === 0 ? (
              <div className="mt-3 space-y-3">
                <p className="text-xs leading-relaxed text-slate-500">
                  Belum ada produk yang diklaim. Ambil Cheat Sheet PDF &amp; Kunci Jawaban XL-Test
                  gratis di Katalog Produk.
                </p>
                <Link
                  to="/member/products"
                  className="flex min-h-[42px] w-full items-center justify-center rounded-xl border border-amber-200 bg-[#FFFBEB] text-xs font-bold text-[#B45309] hover:bg-amber-100 sm:w-fit sm:px-5"
                >
                  Buka Katalog Produk →
                </Link>
              </div>
            ) : (
              <ul className="mt-3 space-y-2">
                {claimedProducts.map((p) => (
                  <li
                    key={p.id}
                    className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
                      <span className="truncate font-bold text-[#0F172A]">{p.title}</span>
                    </div>
                    <span className="be-mono w-fit shrink-0 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10.5px] font-bold text-[#15803D]">
                      {p.category}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>

      <MemberMobileBottomNav />
    </div>
  );
}
