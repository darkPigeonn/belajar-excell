import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  UserPlus,
  LogIn,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { BelajarExcelLogo } from '../components/BrandLogo';
import { useCms } from '../store/cmsStore';

export function MemberLoginPage() {
  const { memberSession, activeMember, loginMember, registerMember } = useCms();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const redirectTo = searchParams.get('redirect') || '/member';
  const initialTab = searchParams.get('mode') === 'register' ? 'register' : 'login';

  const [mode, setMode] = useState<'login' | 'register'>(initialTab);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Already logged in & active -> go directly to destination
  if (memberSession && (!activeMember || activeMember.status === 'Aktif')) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (password !== confirmPassword) {
        setError('Konfirmasi kata sandi tidak cocok.');
        return;
      }
      setSubmitting(true);
      const res = await registerMember(name, email, password);
      setSubmitting(false);
      if (!res.ok) {
        setError(res.error ?? 'Gagal mendaftar.');
        return;
      }
      navigate(redirectTo, { replace: true });
      return;
    }

    setSubmitting(true);
    const res = await loginMember(email, password);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? 'Email atau kata sandi tidak valid.');
      return;
    }
    navigate(redirectTo, { replace: true });
  };

  const fillDemo = (demoEmail: string) => {
    setMode('login');
    setEmail(demoEmail);
    setPassword('member123');
    setError('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* 4-Color Brand Top Ribbon */}
      <div className="grid h-1 w-full grid-cols-4">
        <div className="bg-[#16A34A]" />
        <div className="bg-[#0D9488]" />
        <div className="bg-[#2563EB]" />
        <div className="bg-[#F59E0B]" />
      </div>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Left Informational Panel */}
        <div className="be-sheet-bg hidden flex-col justify-between border-r border-slate-200 bg-white p-10 lg:col-span-6 lg:flex xl:p-14">
          <div className="flex items-center justify-between">
            <Link to="/">
              <BelajarExcelLogo />
            </Link>
            <span className="be-mono inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#ECFDF5] px-3 py-1 text-[10.5px] font-bold text-[#15803D]">
              <ShieldCheck className="h-3.5 w-3.5" /> PORTAL TERLINDUNGI
            </span>
          </div>

          <div className="max-w-md space-y-6">
            <span className="be-mono inline-block rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
              AKSES MEMBER PERDALAMEXCEL
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0F172A]">
              Satu akun aman untuk seluruh progres, langganan Pro, dan kurikulum kamu.
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              Halaman Portal Member dilindungi otentikasi akun dan verifikasi status real-time
              sehingga riwayat latihan XL-Test, modul yang sudah dibeli, dan invoice kamu tetap
              aman.
            </p>

            <ul className="space-y-3 border-t border-slate-100 pt-5 text-xs font-semibold text-slate-700">
              {[
                'Akses penuh kurikulum Beli Sekali & Langganan Pro yang sudah aktif',
                'Sinkronisasi riwayat transaksi & status paket secara real-time',
                'Perlindungan sesi otomatis dengan verifikasi status akun member',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-5 text-xs">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-bold text-slate-600 hover:text-[#16A34A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Beranda
            </Link>
            <Link to="/pricing" className="be-mono font-bold text-[#16A34A] hover:underline">
              Lihat Paket Pro →
            </Link>
          </div>
        </div>

        {/* Right Login / Register Card */}
        <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-6 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <Link to="/">
                <BelajarExcelLogo compact />
              </Link>
              <Link to="/" className="text-xs font-bold text-slate-500 hover:text-[#16A34A]">
                ← Beranda
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Mode Switcher */}
              <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                    mode === 'login'
                      ? 'bg-[#16A34A] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LogIn className="h-3.5 w-3.5" /> Masuk Member
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError('');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                    mode === 'register'
                      ? 'bg-[#2563EB] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <UserPlus className="h-3.5 w-3.5" /> Daftar Gratis
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="mb-5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
                    <Lock className="h-3.5 w-3.5" />
                    {mode === 'login' ? 'Otentikasi Portal Member' : 'Buat Akun Member Baru'}
                  </div>
                  <h2 className="mt-1 text-xl font-extrabold text-[#0F172A]">
                    {mode === 'login'
                      ? 'Masuk ke Akun PerdalamExcel'
                      : 'Mulai Belajar Gratis Sekarang'}
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode === 'register' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700">Nama Lengkap</label>
                      <input
                        required
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Andi Pratama"
                        className="mt-1 min-h-[46px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700">Email</label>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base text-[#0F172A] focus:border-[#16A34A] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">Kata Sandi</label>
                    <div className="relative mt-1">
                      <input
                        required
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={mode === 'register' ? 'Minimal 6 karakter' : 'Masukkan kata sandi'}
                        className="min-h-[46px] w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-3.5 pr-11 text-base text-[#0F172A] focus:border-[#16A34A] focus:bg-white focus:outline-none sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label="Tampilkan kata sandi"
                        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {mode === 'register' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Konfirmasi Kata Sandi
                      </label>
                      <input
                        required
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Ulangi kata sandi"
                        className="mt-1 min-h-[46px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                  )}

                  {error && (
                    <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-[#FFF1F2] p-3 text-xs font-semibold text-rose-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`min-h-[48px] w-full rounded-xl text-sm font-bold text-white shadow-xs transition disabled:opacity-60 ${
                      mode === 'login'
                        ? 'bg-[#16A34A] hover:bg-[#15803D]'
                        : 'bg-[#2563EB] hover:bg-blue-700'
                    }`}
                  >
                    {submitting
                      ? 'Memverifikasi...'
                      : mode === 'login'
                      ? 'Masuk ke Portal Member →'
                      : 'Daftar & Masuk Sekarang →'}
                  </button>
                </form>

                {/* Quick Demo Credentials */}
                {mode === 'login' && (
                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    <div className="be-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      AKUN DEMO CEPAT (SANDI: member123)
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                      <button
                        type="button"
                        onClick={() => fillDemo('ibnu.solver@gmail.com')}
                        className="rounded-lg border border-emerald-200 bg-[#ECFDF5] px-2.5 py-1.5 text-left transition hover:border-[#16A34A]"
                      >
                        <div className="text-[11px] font-bold text-[#15803D]">Pro Member</div>
                        <div className="be-mono truncate text-[9.5px] text-slate-500">
                          ibnu.solver@…
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => fillDemo('salsa.putri@gmail.com')}
                        className="rounded-lg border border-blue-200 bg-[#EFF6FF] px-2.5 py-1.5 text-left transition hover:border-[#2563EB]"
                      >
                        <div className="text-[11px] font-bold text-[#1D4ED8]">Member Gratis</div>
                        <div className="be-mono truncate text-[9.5px] text-slate-500">
                          salsa.putri@…
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => fillDemo('bagus.setiawan@company.id')}
                        className="rounded-lg border border-rose-200 bg-[#FFF1F2] px-2.5 py-1.5 text-left transition hover:border-[#E11D48]"
                      >
                        <div className="text-[11px] font-bold text-[#E11D48]">Akun Nonaktif</div>
                        <div className="be-mono truncate text-[9.5px] text-slate-500">
                          Uji blokir akses
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
