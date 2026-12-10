import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, CheckCircle2, Sparkles, X, Lock } from 'lucide-react';
import { SaasHeader } from '../components/SaasHeader';
import type { MemberProduct } from '../data/practice';
import { useCms } from '../store/cmsStore';

const CATEGORIES = ['Semua produk', 'Jawaban XL-Test', 'Ebook', 'Akses PDF', 'Kursus'] as const;

export function MemberProductsPage() {
  const { state } = useCms();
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
    <div className="min-h-screen bg-[#f7faf8] text-[#173e32]">
      <SaasHeader
        badgeText="BE"
        brandTitle="Member BelajarExcel"
        brandSub="Layanan BelajarExcel.id"
      />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
        {/* Header */}
        <div className="rounded-2xl border border-[#dce6df] bg-white p-6 sm:p-9">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf6f0] px-3.5 py-1 text-xs font-bold text-[#217346]">
            <ShoppingBag className="h-3.5 w-3.5" />
            Katalog BelajarExcel
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-[#123326] sm:text-4xl">
            Pilih Materi yang Kamu Butuhkan.
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#55695f]">
            Akses kunci jawaban XL-Test, ebook panduan kerja, cheat sheet PDF, dan kelas intensif
            untuk mempercepat penguasaan Microsoft Excel.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  cat === c
                    ? 'bg-[#217346] text-white shadow-xs'
                    : 'border border-[#dce6df] bg-[#fafdfb] text-[#4c6257] hover:border-[#217346]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prod) => {
            const isOwned = claimed.includes(prod.id);
            return (
              <article
                key={prod.id}
                className="flex flex-col justify-between rounded-2xl border border-[#dce6df] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#217346]/45 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#edf6f0] px-3 py-0.5 text-[11px] font-bold text-[#217346]">
                      {prod.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {prod.code && (
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600">
                          {prod.code}
                        </span>
                      )}
                      {prod.highlight && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10.5px] font-bold text-amber-800">
                          <Sparkles className="h-3 w-3" /> {prod.highlight}
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="mt-4 text-[17px] font-extrabold leading-snug text-[#173e32]">
                    {prod.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c6f65]">{prod.description}</p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-slate-400">Harga</span>
                    <span
                      className={`text-xl font-black ${
                        prod.isFree ? 'text-[#16804a]' : 'text-[#173e32]'
                      }`}
                    >
                      {prod.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleClaim(prod)}
                    className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition ${
                      isOwned
                        ? 'border border-emerald-200 bg-emerald-50 text-[#16804a]'
                        : prod.isFree
                        ? 'bg-[#217346] text-white hover:bg-[#1a5c38]'
                        : 'bg-[#173e32] text-white hover:bg-[#217346]'
                    }`}
                  >
                    {isOwned ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> Sudah di Akun Member
                      </>
                    ) : prod.isFree ? (
                      'Masuk untuk ambil gratis'
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" /> Masuk untuk membeli
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Confirmation Modal */}
      {modalProd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setModalProd(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-[#16804a]">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <button
                type="button"
                onClick={() => setModalProd(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-[#173e32]">
              Ditambahkan ke Portal Member!
            </h3>
            <p className="mt-1.5 text-sm text-[#55695f]">
              <strong>{modalProd.title}</strong> ({modalProd.price}) sekarang tercatat di daftar
              materi akun member kamu.
            </p>
            <div className="mt-5 flex gap-2.5">
              <Link
                to="/member"
                className="flex-1 rounded-xl bg-[#217346] py-2.5 text-center text-xs font-bold text-white hover:bg-[#1a5c38]"
              >
                Buka Portal Member
              </Link>
              <button
                type="button"
                onClick={() => setModalProd(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
