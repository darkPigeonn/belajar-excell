import { useMemo, useState } from 'react';
import {
  Search,
  Trophy,
  Download,
  ArrowUpRight,
  Star,
  X,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { SaasHeader } from '../components/SaasHeader';
import type { BeChallenge } from '../data/practice';
import { useCms } from '../store/cmsStore';

export function BeChallengePage() {
  const { state, addChallengeSubmission } = useCms();
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState<string>('Semua level');
  const [selected, setSelected] = useState<BeChallenge | null>(null);
  const [solverName, setSolverName] = useState<string>(
    () => localStorage.getItem('be_member_name') ?? ''
  );
  const [userFormula, setUserFormula] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const filtered = useMemo(() => {
    return state.challenges.filter((c) => {
      const matchLevel = level === 'Semua level' || c.level === level;
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q));
      return matchLevel && matchQuery;
    });
  }, [search, level, state.challenges]);

  const handleSubmitSolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userFormula.trim() || !selected) return;
    addChallengeSubmission({
      challengeId: selected.id,
      challengeCode: selected.code,
      challengeTitle: selected.title,
      solverName: solverName.trim() || 'Solver Komunitas',
      formula: userFormula.trim(),
    });
    setSubmittedNotice(true);
    setUserFormula('');
  };

  return (
    <div className="min-h-screen bg-[#f7faf8] text-[#173e32]">
      <SaasHeader badgeText="PE" brandTitle="BE-Challenge" />

      {/* HERO */}
      <section className="border-b border-[#dce6df] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-block rounded-full bg-[#faf2e2] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#a87927]">
              PERDALAMEXCEL CHALLENGE
            </span>
            <h1 className="text-[32px] font-black leading-[1.15] tracking-tight text-[#123326] sm:text-[42px]">
              Satu challenge. Banyak cara menyelesaikan.
            </h1>
            <p className="max-w-xl text-[15.5px] leading-relaxed text-[#55695f]">
              Uji kreativitas formula Excel-mu bersama komunitas, bandingkan berbagai teknik rumus
              (klasik hingga Dynamic Array &amp; LAMBDA), dan kumpulkan poin di Leaderboard.
            </p>
          </div>

          {/* Tilted "=YOU()" Spreadsheet Card */}
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-sm rotate-2 rounded-2xl border-2 border-[#cfe2d6] bg-gradient-to-br from-white to-[#edf6f0] p-6 shadow-[0_18px_40px_rgba(33,115,70,0.12)] transition-transform hover:rotate-0">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-widest text-[#217346]">
                <span>YOUR NEXT CHALLENGE</span>
                <span className="rounded bg-[#217346] px-2 py-0.5 text-white">XLSX</span>
              </div>
              <div className="my-6 rounded-xl border border-[#cfe2d6] bg-white p-5 text-center">
                <div className="font-mono text-4xl font-black tracking-tight text-[#217346]">
                  =YOU()
                </div>
                <p className="mt-2 text-xs font-semibold text-[#6a7a72]">
                  Think outside the cell.
                </p>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#55695f]">
                <span>{state.challenges.length} challenge aktif</span>
                <span className="text-[#a87927]">Top Solver Leaderboard →</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Strip */}
        <div className="border-t border-[#e8f0ea] bg-[#fafdfb]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#e8f0ea] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
            {[
              { n: '01', t: 'Pilih & unduh challenge' },
              { n: '02', t: 'Temukan rumus terbaik' },
              { n: '03', t: 'Submit solusi kamu' },
            ].map((s) => (
              <div key={s.n} className="flex items-center gap-3 py-4 sm:px-5 first:sm:pl-0">
                <span className="font-mono text-sm font-black text-[#217346]">{s.n}</span>
                <span className="text-sm font-bold text-[#173e32]">{s.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO-COLUMN BODY: CHALLENGE LIBRARY + LEADERBOARD */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12">
        {/* Left: Challenge Library */}
        <div className="space-y-5 lg:col-span-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#217346]">
                CHALLENGE LIBRARY
              </p>
              <h2 className="text-2xl font-black text-[#173e32]">
                Pilih tantanganmu · {state.challenges.length} file tersedia
              </h2>
            </div>
          </div>

          {/* Search & Level Filter */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari judul atau formula..."
                className="w-full rounded-xl border border-[#dce6df] bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#217346] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['Semua level', 'Pemula', 'Menengah', 'Lanjutan'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    level === lvl
                      ? 'bg-[#217346] text-white'
                      : 'border border-[#dce6df] bg-white text-[#55695f] hover:border-[#217346]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            {filtered.map((ch) => (
              <article
                key={ch.id}
                className="rounded-2xl border border-[#dce6df] bg-white p-5 transition hover:border-[#217346]/50 hover:shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        ch.level === 'Pemula'
                          ? 'bg-emerald-100 text-emerald-800'
                          : ch.level === 'Menengah'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {ch.level}
                    </span>
                    <span className="rounded bg-[#edf6f0] px-2 py-0.5 font-mono text-[11px] font-bold text-[#217346]">
                      XLSX
                    </span>
                    <span className="font-mono text-xs text-slate-400">{ch.code}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6a7a72]">
                    <Download className="h-3.5 w-3.5" />
                    {ch.downloads} unduhan
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-extrabold text-[#173e32]">{ch.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#55695f]">{ch.description}</p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {ch.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(ch);
                      setSubmittedNotice(false);
                    }}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#217346] hover:underline"
                  >
                    Lihat challenge <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right: Community Leaderboard */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 rounded-2xl border border-[#dce6df] bg-white p-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#a87927]">
                  COMMUNITY LEADERBOARD
                </p>
                <h3 className="mt-0.5 flex items-center gap-1.5 text-lg font-black text-[#173e32]">
                  Top Score Solver <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                </h3>
              </div>
              <Trophy className="h-6 w-6 text-[#a87927]" />
            </div>

            <ol className="mt-4 space-y-2.5">
              {state.leaderboard.map((solver) => (
                <li
                  key={solver.rank}
                  className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 ${
                    solver.rank === 1
                      ? 'border border-amber-200 bg-amber-50/70'
                      : solver.rank <= 3
                      ? 'bg-[#f4faf6]'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                        solver.rank === 1
                          ? 'bg-amber-400 text-amber-950'
                          : solver.rank === 2
                          ? 'bg-slate-300 text-slate-800'
                          : solver.rank === 3
                          ? 'bg-amber-700/80 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {solver.rank}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[#173e32]">{solver.name}</div>
                      <div className="text-[11px] text-[#6a7a72]">
                        {solver.challenges} challenge · {solver.badge}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-extrabold text-[#217346]">
                    {solver.points} poin
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>

      {/* Challenge Detail & Submit Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#217346] px-6 py-4 text-white">
              <div>
                <span className="text-xs font-bold text-emerald-200">{selected.code} · {selected.level}</span>
                <h3 className="text-lg font-extrabold">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <p className="text-sm leading-relaxed text-[#465c52]">{selected.description}</p>
              <div className="rounded-xl bg-[#f4faf6] p-4 text-xs">
                <div className="font-bold text-[#217346]">Target Challenge:</div>
                <p className="mt-1 text-[#334e40]">{selected.sampleGoal}</p>
              </div>
              <div className="rounded-xl bg-[#115b4a] p-4 text-[#def5e1]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/80">
                  Contoh Solusi Populer Komunitas
                </div>
                <code className="mt-1 block break-all font-mono text-xs">{selected.topSolution}</code>
              </div>

              {submittedNotice ? (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-[#16804a]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  Solusi kamu berhasil dikirim untuk review komunitas (+50 poin estimasi)!
                </div>
              ) : (
                <form onSubmit={handleSubmitSolution} className="space-y-3">
                  <label className="block text-xs font-bold text-[#173e32]">
                    Bagikan Versi Rumus Terbaikmu
                  </label>
                  <input
                    type="text"
                    value={solverName}
                    onChange={(e) => setSolverName(e.target.value)}
                    placeholder="Nama kamu (untuk Leaderboard)"
                    className="w-full rounded-xl border border-[#cfe2d6] px-4 py-2 text-sm focus:border-[#217346] focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={userFormula}
                    onChange={(e) => setUserFormula(e.target.value)}
                    placeholder="=XLOOKUP(...)"
                    className="w-full rounded-xl border border-[#cfe2d6] px-4 py-2.5 font-mono text-sm focus:border-[#217346] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#217346] py-2.5 text-sm font-bold text-white hover:bg-[#1a5c38]"
                  >
                    <Send className="h-4 w-4" />
                    Submit Solusi Komunitas
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
