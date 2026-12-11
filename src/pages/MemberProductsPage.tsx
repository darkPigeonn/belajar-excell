import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, CheckCircle2, Sparkles, X, Lock } from 'lucide-react';
import { MemberMobileBottomNav, SaasHeader } from '../components/SaasHeader';
import type { MemberProduct } from '../data/practice';
import { useCms } from '../store/cmsStore';

const CATEGORIES = ['Semua produk', 'Jawaban XL-Test', 'Ebook', 'Akses PDF', 'Kursus'] as const;

export function MemberProductsPage() {
  const { state, memberSession } = useCms();
  const navigate = useNavigate();
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('Semua produk');
  const [modalProd, setModalProd] = useState<MemberProduct | null>(null);
  const [claimed, setClaimed] = useState<string[]>(() => {
    try {
      const s = localStorage.getItem('be_claimed_products');
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  const filtered =
    cat === 'Semua produk'
      ? state.products
      : state.products.filter((p) => p.category === cat);

  const handleClaim = (prod: MemberProduct) => {
    if (!memberSession) {
      navigate('/member/login?redirect=/member/products');
      return;
    }
    if (!claimed.includes(prod.id)) {
      const next = [...claimed, prod.id];
      setClaimed(next);
      try {
        localStorage.setItem('be_claimed_products', JSON.stringify(next));
      } catch {
        // ignore
      }
    }
    setModalProd(prod);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-[#0F172A] md:pb-12">
      <SaasHeader
        badgeText="PE"
        brandTitle="Katalog Member"
        brandSub="Layanan PerdalamExcel"
      />

      <div className="mx-auto max-w-6xl space-y-5 px-3.5 pt-4 sm:space-y-8 sm:px-6 sm:pt-8">
        {/* Mobile-First Header Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-8">
          <span className="be-mono inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[11px] font-bold text-[#15803D]">
            <ShoppingBag className="h-3.5 w-3.5" />
            Katalog PerdalamExcel
          </span>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Pilih Materi yang Kamu Butuhkan.
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">
            Akses kunci jawaban XL-Test, ebook panduan kerja, cheat sheet PDF, dan kelas intensif
            untuk mempercepat penguasaan Microsoft Excel.
          </p>

          {/* Horizontal Scrollable Category Pills on Mobile */}
          <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-6 sm:flex-wrap sm:px-0">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`min-h-[38px] shrink-0 rounded-xl px-4 text-xs font-bold transition ${
                  cat === c
                    ? 'bg-[#16A34A] text-white shadow-xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-[#16A34A] hover:text-[#15803D]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prod) => {
            const isOwned = Boolean(memberSession) && claimed.includes(prod.id);
            return (
              <article
                key={prod.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: prod.isFree ? '#16A34A' : '#2563EB' }}
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="be-mono rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10.5px] font-bold text-[#15803D]">
                        {prod.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {prod.code && (
                          <span className="be-mono rounded bg-slate-100 px-2 py-0.5 text-[10.5px] font-bold text-slate-600">
                            {prod.code}
                          </span>
                        )}
                        {prod.highlight && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-bold text-[#B45309]">
                            <Sparkles className="h-3 w-3" /> {prod.highlight}
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="mt-3.5 text-base font-extrabold leading-snug text-[#0F172A]">
                      {prod.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {prod.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-medium text-slate-400">Harga</span>
                      <span
                        className={`be-mono text-lg font-extrabold ${
                          prod.isFree ? 'text-[#16A34A]' : 'text-[#0F172A]'
                        }`}
                      >
                        {prod.price}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleClaim(prod)}
                      className={`mt-3.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-xs font-bold transition ${
                        isOwned
                          ? 'border border-emerald-200 bg-[#ECFDF5] text-[#15803D]'
                          : prod.isFree
                          ? 'bg-[#16A34A] text-white hover:bg-[#15803D]'
                          : 'bg-[#0F172A] text-white hover:bg-[#16A34A]'
                      }`}
                    >
                      {isOwned ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" /> Sudah di Akun Member
                        </>
                      ) : !memberSession ? (
                        <>
                          <Lock className="h-3.5 w-3.5" /> Masuk untuk {prod.isFree ? 'ambil gratis' : 'membeli'}
                        </>
                      ) : prod.isFree ? (
                        'Klaim Gratis Sekarang'
                      ) : (
                        'Tambahkan ke Akun Member'
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile Bottom Sheet / Desktop Centered Modal */}
      {modalProd && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-0 sm:items-center sm:p-4"
          onClick={() => setModalProd(null)}
        >
          <div
            className="w-full max-w-md rounded-t-2xl bg-white p-6 pb-8 shadow-2xl sm:rounded-2xl sm:pb-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200 sm:hidden" />
            <div className="flex items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#16A34A]">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <button
                type="button"
                onClick={() => setModalProd(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-[#0F172A]">
              Ditambahkan ke Portal Member!
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              <strong>{modalProd.title}</strong> ({modalProd.price}) sekarang tercatat di daftar
              materi akun member kamu.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Link
                to="/member"
                className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#16A34A] text-xs font-bold text-white hover:bg-[#15803D]"
              >
                Buka Portal Member
              </Link>
              <button
                type="button"
                onClick={() => setModalProd(null)}
                className="min-h-[44px] rounded-xl border border-slate-200 px-5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <MemberMobileBottomNav />
    </div>
  );
}
