import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Crown,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { useCms } from '../store/cmsStore';
import {
  formatRupiah,
  getAccessBadgeMeta,
  type SubscriptionPlan,
} from '../data/monetization';
import type { DocCategory } from '../data/categories';
import { CurriculumCheckoutModal } from '../components/CurriculumCheckoutModal';

export function PricingPage() {
  const { state, userAccess, hasCategoryAccess } = useCms();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutCategory, setCheckoutCategory] = useState<DocCategory | null>(null);
  const [checkoutMode, setCheckoutMode] = useState<'one_time' | 'subscription'>('subscription');
  const [checkoutPlanId, setCheckoutPlanId] = useState<string | undefined>(undefined);

  const activePlans = state.subscriptionPlans.filter((p) => p.active);
  const paidCategories = state.categories.filter((c) => (c.accessModel ?? 'free') !== 'free');
  const freeCategories = state.categories.filter((c) => (c.accessModel ?? 'free') === 'free');

  const openPlanCheckout = (plan: SubscriptionPlan) => {
    setCheckoutCategory(null);
    setCheckoutMode('subscription');
    setCheckoutPlanId(plan.id);
    setCheckoutOpen(true);
  };

  const openCategoryCheckout = (cat: DocCategory) => {
    setCheckoutCategory(cat);
    setCheckoutMode(cat.accessModel === 'subscription' ? 'subscription' : 'one_time');
    setCheckoutPlanId(undefined);
    setCheckoutOpen(true);
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-9">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="be-mono inline-flex items-center gap-1.5 rounded-md bg-[#ECFDF5] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
              <Sparkles className="h-3.5 w-3.5" />
              SKEMA AKSES FLEKSIBEL
            </span>
            <h1 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
              Belajar gratis selamanya, beli modul satuan, atau langganan Pro.
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {freeCategories.length} kurikulum dasar terbuka gratis. Untuk materi lanjutan seperti{' '}
              <strong>Pivot Table</strong>, <strong>Dynamic Array</strong>,{' '}
              <strong>LAMBDA</strong>, dan <strong>Studi Kasus</strong>, pilih cara bayar yang
              paling cocok untuk kebutuhanmu.
            </p>
          </div>

          {userAccess.subscriptionPlanId && (
            <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] px-4 py-3 text-xs">
              <div className="flex items-center gap-1.5 font-extrabold text-[#15803D]">
                <CheckCircle2 className="h-4 w-4" />
                Paket Aktif: {userAccess.subscriptionPlanName}
              </div>
              <div className="be-mono mt-0.5 text-[11px] text-slate-600">
                Berlaku hingga: {userAccess.subscriptionExpiresAt}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Subscription & Lifetime Plans */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="be-mono text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
              01 · LANGGANAN PRO &amp; ALL-ACCESS
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A]">
              Buka semua kurikulum dalam satu paket
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {activePlans.map((plan) => {
            const isCurrent = userAccess.subscriptionPlanId === plan.id;
            const isHighlighted = plan.billingCycle === 'yearly';
            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between overflow-hidden rounded-2xl border-2 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md ${
                  isHighlighted ? 'border-[#16A34A]' : 'border-slate-200'
                }`}
              >
                <div className="h-1.5 w-full" style={{ backgroundColor: plan.accentColor }} />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0F172A]">
                        <Crown className="h-4 w-4" style={{ color: plan.accentColor }} />
                        {plan.name}
                      </span>
                      {plan.badge && (
                        <span
                          style={{ backgroundColor: plan.accentColor }}
                          className="be-mono rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="be-mono text-3xl font-extrabold tracking-tight text-[#0F172A]">
                        {formatRupiah(plan.price)}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {plan.billingLabel}
                      </span>
                    </div>
                    {plan.originalPrice && (
                      <div className="be-mono mt-0.5 text-xs text-slate-400 line-through">
                        {formatRupiah(plan.originalPrice)}
                      </div>
                    )}

                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {plan.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: plan.accentColor }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    disabled={isCurrent}
                    onClick={() => openPlanCheckout(plan)}
                    style={
                      !isCurrent ? { backgroundColor: plan.accentColor } : undefined
                    }
                    className={`mt-6 w-full rounded-xl py-3 text-xs font-bold transition ${
                      isCurrent
                        ? 'cursor-default border border-emerald-200 bg-[#ECFDF5] text-[#15803D]'
                        : 'text-white shadow-xs hover:brightness-95'
                    }`}
                  >
                    {isCurrent ? '✓ Paket Aktif Kamu Saat Ini' : `Pilih ${plan.name} →`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* One-Time Curriculum Catalog */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="be-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              02 · KURIKULUM PREMIUM &amp; BELI SEKALI
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A]">
              Daftar kurikulum berbayar ({paidCategories.length} modul)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Setiap modul berbayar tetap menyediakan 1 materi preview gratis. Modul bertanda Beli
              Sekali bisa dibeli satuan untuk akses selamanya.
            </p>
          </div>
          <Link
            to="/member"
            className="be-mono text-xs font-bold text-[#16A34A] hover:underline"
          >
            Lihat Akses di Portal Member →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {paidCategories.map((cat) => {
            const unlocked = hasCategoryAccess(cat);
            const badge = getAccessBadgeMeta(cat.accessModel, cat.price);
            return (
              <div
                key={cat.slug}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
              >
                <div className="h-1 w-full" style={{ backgroundColor: cat.accentColor }} />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ backgroundColor: badge.bg, color: badge.color }}
                        className="be-mono rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
                      >
                        {badge.label}
                      </span>
                      <span className="be-mono text-[11px] font-semibold text-slate-400">
                        {cat.topicCount} materi
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-extrabold text-[#0F172A]">{cat.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <Link
                      to={`/docs/${cat.slug}`}
                      className="text-xs font-bold text-slate-600 hover:text-[#16A34A]"
                    >
                      Lihat Silabus →
                    </Link>

                    {unlocked ? (
                      <Link
                        to={`/docs/${cat.slug}`}
                        className="be-mono inline-flex items-center gap-1 rounded-lg bg-[#ECFDF5] px-3 py-1.5 text-[11px] font-bold text-[#15803D]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Terbuka
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openCategoryCheckout(cat)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#16A34A]"
                      >
                        {cat.accessModel === 'subscription' ? (
                          <>
                            <Lock className="h-3 w-3" /> Buka via Pro
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3 w-3" /> Beli {formatRupiah(cat.price ?? 49000)}
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Comparison Strip */}
      <section className="rounded-2xl border border-slate-200 bg-[#0F1F18] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-extrabold">Ingin pelatihan untuk tim atau perusahaan?</h3>
            <p className="mt-1 text-xs text-slate-300">
              Kami menyediakan paket lisensi corporate untuk 10–200 karyawan lengkap dengan laporan
              evaluasi XL-Test.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#0F172A] transition hover:bg-amber-400"
          >
            Hubungi Tim Corporate <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <CurriculumCheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        category={checkoutCategory}
        initialMode={checkoutMode}
        initialPlanId={checkoutPlanId}
      />
    </div>
  );
}
