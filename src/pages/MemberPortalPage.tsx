import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Trophy, BookOpen, ShoppingBag, LogOut, CheckCircle2 } from 'lucide-react';
import { SaasHeader } from '../components/SaasHeader';
import { MEMBER_PRODUCTS } from '../data/practice';

export function MemberPortalPage() {
  const [userName, setUserName] = useState<string>(() => localStorage.getItem('be_member_name') ?? '');
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');

  const xlCount = (() => {
    try {
      return JSON.parse(localStorage.getItem('be_xltest_history') || '[]').length;
    } catch {
      return 0;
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

  const claimedProducts = MEMBER_PRODUCTS.filter((p) => claimedIds.includes(p.id));

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = nameInput.trim() || 'Member BelajarExcel';
    setUserName(clean);
    try {
      localStorage.setItem('be_member_name', clean);
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setUserName('');
    try {
      localStorage.removeItem('be_member_name');
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#f7faf8] text-[#173e32]">
      <SaasHeader badgeText="BE" brandTitle="Portal Member" brandSub="Layanan BelajarExcel.id" />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {!userName ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[#dce6df] bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf6f0] text-[#217346]">
              <User className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-2xl font-black text-[#173e32]">Masuk ke Akun Member</h1>
            <p className="mt-1 text-sm text-[#5c6f65]">
              Simpan progres latihan XL-Test, Mini-Task, dan akses materi katalog BelajarExcel.id.
            </p>
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#173e32]">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Contoh: Andi Pratama"
                  className="mt-1 w-full rounded-xl border border-[#cfe2d6] px-4 py-2.5 text-sm focus:border-[#217346] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#173e32]">Email</label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="nama@email.com"
                  className="mt-1 w-full rounded-xl border border-[#cfe2d6] px-4 py-2.5 text-sm focus:border-[#217346] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#217346] py-3 text-sm font-bold text-white transition hover:bg-[#1a5c38]"
              >
                Masuk Sekarang
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dce6df] bg-white p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#217346] text-xl font-black text-white">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-[#16804a]">
                    Member Aktif
                  </span>
                  <h1 className="mt-1 text-2xl font-black text-[#173e32]">Halo, {userName}!</h1>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                <LogOut className="h-3.5 w-3.5" /> Keluar
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#dce6df] bg-white p-5">
                <Trophy className="h-5 w-5 text-[#217346]" />
                <div className="mt-2 text-2xl font-black text-[#173e32]">{xlCount}</div>
                <div className="text-xs text-[#6a7a72]">Percobaan XL-Test tersimpan</div>
                <Link to="/xl-test" className="mt-3 inline-block text-xs font-bold text-[#217346] hover:underline">
                  Lanjut latihan →
                </Link>
              </div>
              <div className="rounded-2xl border border-[#dce6df] bg-white p-5">
                <BookOpen className="h-5 w-5 text-[#397eaa]" />
                <div className="mt-2 text-2xl font-black text-[#173e32]">{mtCount}</div>
                <div className="text-xs text-[#6a7a72]">Mini-Task dikerjakan</div>
                <Link to="/mini-task" className="mt-3 inline-block text-xs font-bold text-[#397eaa] hover:underline">
                  Buka Mini-Task →
                </Link>
              </div>
              <div className="rounded-2xl border border-[#dce6df] bg-white p-5">
                <ShoppingBag className="h-5 w-5 text-[#a87927]" />
                <div className="mt-2 text-2xl font-black text-[#173e32]">{claimedProducts.length}</div>
                <div className="text-xs text-[#6a7a72]">Produk &amp; Kunci Jawaban</div>
                <Link to="/member/products" className="mt-3 inline-block text-xs font-bold text-[#a87927] hover:underline">
                  Lihat Katalog →
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-[#dce6df] bg-white p-6">
              <h2 className="text-lg font-extrabold text-[#173e32]">Materi &amp; Produk Kamu</h2>
              {claimedProducts.length === 0 ? (
                <p className="mt-2 text-sm text-[#6a7a72]">
                  Belum ada produk yang diklaim. Kunjungi{' '}
                  <Link to="/member/products" className="font-bold text-[#217346] underline">
                    Katalog Produk
                  </Link>{' '}
                  untuk mengambil Cheat Sheet PDF dan Kunci Jawaban gratis!
                </p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {claimedProducts.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center justify-between rounded-xl border border-[#e6efe9] bg-[#fafdfb] px-4 py-3 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[#16804a]" />
                        <span className="font-bold text-[#173e32]">{p.title}</span>
                      </div>
                      <span className="rounded-full bg-[#edf6f0] px-3 py-0.5 text-xs font-bold text-[#217346]">
                        {p.category}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
