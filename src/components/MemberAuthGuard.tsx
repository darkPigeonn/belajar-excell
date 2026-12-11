import type { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert, LogOut, Headphones } from 'lucide-react';
import { useCms } from '../store/cmsStore';
import { SaasHeader } from './SaasHeader';

export function MemberAuthGuard({ children }: { children: ReactNode }) {
  const { memberSession, activeMember, logoutMember } = useCms();
  const location = useLocation();

  const isSessionValid =
    Boolean(memberSession) &&
    Boolean(memberSession?.token) &&
    (typeof memberSession?.expiresAt !== 'number' || Date.now() < memberSession.expiresAt);

  if (!isSessionValid) {
    const redirectTarget = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/member/login?redirect=${redirectTarget}`} replace />;
  }

  // Real-time enforcement: if Admin sets member status to 'Nonaktif', block access immediately
  if (activeMember && activeMember.status === 'Nonaktif') {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        <SaasHeader badgeText="PE" brandTitle="Portal Member" brandSub="Akses Dibatasi" />
        <div className="mx-auto max-w-lg px-4 py-16">
          <div className="overflow-hidden rounded-2xl border border-rose-200 bg-white shadow-sm">
            <div className="h-1.5 w-full bg-[#E11D48]" />
            <div className="p-7 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#E11D48]">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <span className="be-mono mt-4 inline-block rounded-full bg-[#FFF1F2] px-3 py-0.5 text-[10.5px] font-bold uppercase text-[#E11D48]">
                AKUN DINONAKTIFKAN
              </span>
              <h1 className="mt-2.5 text-xl font-extrabold text-[#0F172A]">
                Akses Portal Member Sedang Dibatasi
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Akun <strong>{activeMember.email}</strong> saat ini berstatus{' '}
                <strong className="text-rose-600">Nonaktif</strong> oleh administrator. Hubungi tim
                bantuan PerdalamExcel untuk mengaktifkan kembali akun kamu.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                <Link
                  to="/get-support"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#15803D]"
                >
                  <Headphones className="h-4 w-4" /> Hubungi Pusat Bantuan
                </Link>
                <button
                  type="button"
                  onClick={logoutMember}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <LogOut className="h-4 w-4" /> Keluar Akun
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
