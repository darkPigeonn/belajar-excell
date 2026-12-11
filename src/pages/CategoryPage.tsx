import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  FileText,
  Search,
  ArrowLeft,
  ArrowRight,
  Lock,
  CheckCircle2,
  Crown,
  ShoppingBag,
} from 'lucide-react';
import { ExcelSheetIcon } from '../components/BrandLogo';
import { useCms } from '../store/cmsStore';
import { formatRupiah, getAccessBadgeMeta } from '../data/monetization';
import { CurriculumCheckoutModal } from '../components/CurriculumCheckoutModal';

export function CategoryPage() {
  const { state, hasCategoryAccess, hasArticleAccess } = useCms();
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [filter, setFilter] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState<'one_time' | 'subscription'>('one_time');

  const category =
    state.categories.find((c) => c.slug === categorySlug) ?? state.categories[0];

  const isPaid = (category.accessModel ?? 'free') !== 'free';
  const unlocked = hasCategoryAccess(category);
  const badge = getAccessBadgeMeta(category.accessModel, category.price);

  const filteredTopics = category.topics
    .map((topic, originalIdx) => ({ topic, originalIdx }))
    .filter(({ topic }) => topic.title.toLowerCase().includes(filter.trim().toLowerCase()));

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-[13px] text-slate-500">
        <Link to="/" className="hover:text-[#16A34A]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#16A34A]">{category.title}</span>
      </nav>

      {/* Category Hero Header */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="h-1.5 w-full" style={{ backgroundColor: category.accentColor }} />
        <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <ExcelSheetIcon size={54} />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="be-mono inline-block rounded-full px-3 py-0.5 text-[11px] font-bold text-white"
                  style={{ backgroundColor: category.accentColor }}
                >
                  {category.topicCount} Materi
                </span>
                {isPaid && unlocked ? (
                  <span className="be-mono inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-3 py-0.5 text-[11px] font-bold text-[#15803D]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Akses Penuh Terbuka
                  </span>
                ) : (
                  <span
                    style={{ backgroundColor: badge.bg, color: badge.color }}
                    className="be-mono inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-bold"
                  >
                    {isPaid && <Lock className="h-3 w-3" />}
                    {badge.label}
                  </span>
                )}
              </div>
              <h1 className="mt-2 text-[26px] font-extrabold leading-tight text-[#0F172A] sm:text-[32px]">
                {category.title}
              </h1>
              <p className="mt-1.5 max-w-2xl text-[14.5px] text-slate-600">
                {category.description}
              </p>
            </div>
          </div>
          <Link
            to="/"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#16A34A] hover:text-[#16A34A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Semua Kurikulum
          </Link>
        </div>

        {/* Paid Curriculum Unlock Banner */}
        {isPaid && !unlocked && (
          <div className="flex flex-col justify-between gap-4 border-t border-slate-200 bg-[#0F1F18] px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
            <div className="space-y-1">
              <div className="be-mono inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-amber-300">
                <Crown className="h-3.5 w-3.5" />
                KURIKULUM PREMIUM · {category.previewCount ?? 1} MATERI PERTAMA GRATIS PREVIEW
              </div>
              <p className="text-xs text-slate-300 sm:text-sm">
                {category.accessModel === 'one_time'
                  ? `Beli kurikulum ini satu kali (${formatRupiah(category.price ?? 49000)}) untuk akses selamanya ke seluruh ${category.topicCount} materi.`
                  : category.accessModel === 'subscription'
                  ? 'Materi ini tersedia khusus untuk anggota Langganan Pro (mulai Rp49.000/bulan) atau All-Access Lifetime.'
                  : `Pilih Beli Sekali (${formatRupiah(category.price ?? 69000)}) khusus modul ini, atau berlangganan Pro untuk membuka semua kurikulum sekaligus.`}
              </p>
            </div>
            <div className="flex flex-wrap shrink-0 gap-2">
              {(category.accessModel === 'one_time' || category.accessModel === 'both') && (
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutMode('one_time');
                    setCheckoutOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Beli Sekali · {formatRupiah(category.price ?? 49000)}
                </button>
              )}
              {(category.accessModel === 'subscription' || category.accessModel === 'both') && (
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutMode('subscription');
                    setCheckoutOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#15803D]"
                >
                  <Crown className="h-3.5 w-3.5" />
                  Langganan Pro
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Filter & Topics List */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={`Cari materi di ${category.title}...`}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-[#0F172A] focus:border-[#16A34A] focus:outline-none"
            />
          </div>

          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {filteredTopics.map(({ topic, originalIdx }) => {
              const canRead = hasArticleAccess(category, originalIdx);
              const isPreview = isPaid && !unlocked && canRead;
              return (
                <Link
                  key={topic.slug}
                  to={`/artikel/${topic.slug}`}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-slate-50"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`be-mono flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        canRead
                          ? 'bg-[#ECFDF5] text-[#15803D]'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {canRead ? originalIdx + 1 : <Lock className="h-3.5 w-3.5" />}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="truncate text-[15px] font-bold text-[#0F172A] group-hover:text-[#16A34A]">
                          {topic.title}
                        </h2>
                        {isPreview && (
                          <span className="be-mono rounded bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                            PREVIEW GRATIS
                          </span>
                        )}
                        {!canRead && (
                          <span className="be-mono rounded bg-[#FFFBEB] px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                            TERKUNCI
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">
                        Panduan lengkap · Contoh tabel &amp; rumus siap pakai
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-[#16A34A]" />
                </Link>
              );
            })}

            {filteredTopics.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-500">
                Tidak ada topik yang cocok dengan &quot;{filter}&quot;.
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Other Categories */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0F172A]">
              Kategori Lainnya
            </h3>
            <ul className="mt-3 space-y-1.5">
              {state.categories.slice(0, 12).map((other) => {
                const otherPaid = (other.accessModel ?? 'free') !== 'free';
                const otherUnlocked = hasCategoryAccess(other);
                return (
                  <li key={other.slug}>
                    <Link
                      to={`/docs/${other.slug}`}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                        other.slug === category.slug
                          ? 'bg-[#ECFDF5] font-bold text-[#15803D]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[#16A34A]'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        {otherPaid && !otherUnlocked ? (
                          <Lock className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                        ) : (
                          <FileText className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        )}
                        <span className="truncate">{other.title}</span>
                      </span>
                      <span className="be-mono text-xs text-slate-400">{other.topicCount}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>

      <CurriculumCheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        category={category}
        initialMode={checkoutMode}
      />
    </div>
  );
}
