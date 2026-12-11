import { useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Crown,
  Grid2x2,
  Lock,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  Table2,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { useCms } from '../store/cmsStore';
import { getAccessBadgeMeta } from '../data/monetization';
import type { DocCategory } from '../data/categories';
import { CurriculumCheckoutModal } from '../components/CurriculumCheckoutModal';

interface OutletCtx {
  openSearch?: () => void;
}

interface SandboxDemo {
  id: 'sumif' | 'xlookup' | 'filter';
  label: string;
  cellRef: string;
  formula: string;
  outputLabel: string;
  outputValue: string;
  highlightRows: number[];
  highlightCols: ('A' | 'B' | 'C')[];
  xlTestCode: string;
  articleSlug: string;
  note: string;
  color: string;
  softBg: string;
  textColor: string;
  ringColor: string;
}

const SANDBOX_ROWS = [
  { row: 2, a: 'Jakarta', b: 'XL-Kit', c: '450.000' },
  { row: 3, a: 'Bandung', b: 'XL-Kit', c: '300.000' },
  { row: 4, a: 'Jakarta', b: 'Dash-Pro', c: '550.000' },
  { row: 5, a: 'Surabaya', b: 'XL-Kit', c: '250.000' },
];

const SANDBOX_DEMOS: SandboxDemo[] = [
  {
    id: 'sumif',
    label: 'SUMIF',
    cellRef: 'E2',
    formula: '=SUMIF(A2:A5,"Jakarta",C2:C5)',
    outputLabel: 'Total Cabang Jakarta',
    outputValue: 'Rp1.000.000',
    highlightRows: [2, 4],
    highlightCols: ['A', 'C'],
    xlTestCode: 'SBEE012',
    articleSlug: 'fungsi-sumif',
    note: 'Menjumlahkan kolom C khusus baris yang kolom A-nya bernilai "Jakarta".',
    color: '#16A34A',
    softBg: '#DCFCE7',
    textColor: '#15803D',
    ringColor: '#16A34A',
  },
  {
    id: 'xlookup',
    label: 'XLOOKUP',
    cellRef: 'E2',
    formula: '=XLOOKUP("Dash-Pro",B2:B5,C2:C5)',
    outputLabel: 'Harga Dash-Pro',
    outputValue: 'Rp550.000',
    highlightRows: [4],
    highlightCols: ['B', 'C'],
    xlTestCode: 'SBEE002',
    articleSlug: 'fungsi-vlookup',
    note: 'Mencari "Dash-Pro" di kolom B dan langsung mengembalikan harga di kolom C.',
    color: '#2563EB',
    softBg: '#DBEAFE',
    textColor: '#1D4ED8',
    ringColor: '#2563EB',
  },
  {
    id: 'filter',
    label: 'FILTER',
    cellRef: 'E2',
    formula: '=FILTER(A2:C5,C2:C5>=450000)',
    outputLabel: 'Dynamic Spill (2 Baris)',
    outputValue: 'Jakarta 450k · Jakarta 550k',
    highlightRows: [2, 4],
    highlightCols: ['A', 'B', 'C'],
    xlTestCode: 'SBEH004',
    articleSlug: 'fungsi-filter',
    note: 'Dynamic Array Excel 365 menyaring otomatis seluruh baris dengan omzet ≥ 450.000.',
    color: '#D97706',
    softBg: '#FEF3C7',
    textColor: '#B45309',
    ringColor: '#D97706',
  },
];

type TrackKey = 'all' | 'dasar' | 'rumus' | 'analisis' | 'modern';

const TRACK_SLUGS: Record<Exclude<TrackKey, 'all'>, Set<string>> = {
  dasar: new Set([
    'pengenalan-excel',
    'excel-dasar',
    'format-cells',
    'formula-dasar',
    'conditional-formating',
  ]),
  rumus: new Set([
    'fungsi-matematika-dan-trigonometri',
    'fungsi-statistik',
    'fungsi-logika',
    'fungsi-text',
    'fungsi-lookup-dan-referensi',
    'fungsi-tanggal-dan-waktu',
    'fungsi-web',
    'fungsi-keuangan',
  ]),
  analisis: new Set(['pivot-table', 'powerpivot', 'chart', 'studi-kasus', 'soal-latihan-excel']),
  modern: new Set(['formula-baru', 'fungsi-lambda', 'google-sheet', 'libreoffice', 'custom-ui', 'blog']),
};

const TRACK_TABS: { key: TrackKey; label: string; dot: string }[] = [
  { key: 'all', label: 'Semua Jalur', dot: '#0F172A' },
  { key: 'dasar', label: 'Fundamental', dot: '#16A34A' },
  { key: 'rumus', label: 'Rumus & Fungsi', dot: '#2563EB' },
  { key: 'analisis', label: 'Analisis & Pivot', dot: '#D97706' },
  { key: 'modern', label: 'Excel 365 & Lainnya', dot: '#0D9488' },
];

export function HomePage() {
  const { state, hasCategoryAccess } = useCms();
  const outletCtx = useOutletContext<OutletCtx | undefined>();
  const { settings } = state;

  const [activeDemoId, setActiveDemoId] = useState<SandboxDemo['id']>('sumif');
  const [track, setTrack] = useState<TrackKey>('all');
  const [accessFilter, setAccessFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [catQuery, setCatQuery] = useState('');
  const [showAllDocs, setShowAllDocs] = useState(false);
  const [checkoutCat, setCheckoutCat] = useState<DocCategory | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Instant 10-second homepage mini-quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPick, setQuizPick] = useState<number | null>(null);

  const activeDemo = SANDBOX_DEMOS.find((d) => d.id === activeDemoId) ?? SANDBOX_DEMOS[0];
  const totalArticles = state.categories.reduce((acc, c) => acc + c.topics.length, 0);
  const quickTask = state.miniTasks[quizIdx % Math.max(1, state.miniTasks.length)];

  const filteredCategories = useMemo(() => {
    const q = catQuery.trim().toLowerCase();
    return state.categories.filter((cat) => {
      const matchTrack =
        track === 'all' ||
        TRACK_SLUGS[track].has(cat.slug) ||
        (track === 'modern' &&
          !TRACK_SLUGS.dasar.has(cat.slug) &&
          !TRACK_SLUGS.rumus.has(cat.slug) &&
          !TRACK_SLUGS.analisis.has(cat.slug));
      const model = cat.accessModel ?? 'free';
      const matchAccess =
        accessFilter === 'all' ||
        (accessFilter === 'free' && model === 'free') ||
        (accessFilter === 'paid' && model !== 'free');
      const matchQ =
        !q ||
        cat.title.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.topics.some((t) => t.title.toLowerCase().includes(q));
      return matchTrack && matchAccess && matchQ;
    });
  }, [state.categories, track, accessFilter, catQuery]);

  const visibleCategories =
    showAllDocs || track !== 'all' || accessFilter !== 'all' || catQuery.trim()
      ? filteredCategories
      : filteredCategories.slice(0, 9);

  const practiceModes = [
    {
      idx: '01',
      title: 'XL-Test Auto-Grader',
      tag: `${state.xlTestProblems.length} soal aktif`,
      desc: 'Tulis rumus dari level Easy hingga Championship, cek skor & efisiensi formula otomatis.',
      to: '/xl-test',
      cta: 'Mulai Uji Rumus',
      secondaryTo: '/xl-test?tab=riwayat',
      secondaryLabel: 'Riwayat',
      icon: Table2,
      solid: '#16A34A',
      softBg: '#ECFDF5',
      softText: '#15803D',
      borderHover: 'hover:border-[#16A34A]',
    },
    {
      idx: '02',
      title: 'BE-Challenge',
      tag: `${state.challenges.length} studi kasus`,
      desc: 'Pecahkan kasus formula nyata bersama komunitas, bagikan solusi, dan raih poin Leaderboard.',
      to: '/be-challenge',
      cta: 'Lihat Tantangan',
      icon: Trophy,
      solid: '#D97706',
      softBg: '#FFFBEB',
      softText: '#B45309',
      borderHover: 'hover:border-[#D97706]',
    },
    {
      idx: '03',
      title: 'Pattern Challenge',
      tag: `${state.patternPuzzles.length} pola 6×6`,
      desc: 'Asah logika Conditional Formatting dengan membentuk pola matriks warna lalu cek SecretKey.',
      to: '/pattern-challenge',
      cta: 'Mainkan Grid',
      icon: Grid2x2,
      solid: '#0D9488',
      softBg: '#F0FDFA',
      softText: '#0F766E',
      borderHover: 'hover:border-[#0D9488]',
    },
    {
      idx: '04',
      title: 'Mini-Task 2 Menit',
      tag: `${state.miniTasks.length} kuis cepat`,
      desc: 'Kuasai satu konsep penting Excel setiap hari lewat latihan pilihan ganda singkat & jelas.',
      to: '/mini-task',
      cta: 'Kerjakan Kuis',
      secondaryTo: '/mini-task?tab=riwayat',
      secondaryLabel: 'Riwayat',
      icon: Zap,
      solid: '#2563EB',
      softBg: '#EFF6FF',
      softText: '#1D4ED8',
      borderHover: 'hover:border-[#2563EB]',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* SECTION 1: MODERN COLORFUL BENTO HERO + INTERACTIVE FORMULA SANDBOX */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left 7 Cols: Crisp Editorial Hero Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-7">
          <div className="p-6 sm:p-9 lg:p-10">
            {/* Vibrant Flat Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#15803D]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              {settings.heroBadge}
            </div>

            <h1 className="mt-5 text-[32px] font-extrabold leading-[1.09] tracking-[-0.035em] text-[#0F172A] sm:text-[44px] lg:text-[48px]">
              {settings.heroTitleLine1}{' '}
              <span className="relative inline-block text-[#16A34A]">
                <span className="relative z-10">{settings.heroTitleLine2}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 z-0 h-2.5 rounded-xs bg-[#FEF08A]"
                />
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
              {settings.heroDescription}
            </p>

            {/* Energetic Flat CTA Buttons */}
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/xl-test"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#15803D] sm:text-[13.5px]"
              >
                Mulai XL-Test Gratis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#kurikulum"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-xs font-bold text-white transition hover:bg-slate-800 sm:text-[13.5px]"
              >
                Jelajahi {state.categories.length} Kurikulum
              </a>
              {outletCtx?.openSearch && (
                <button
                  type="button"
                  onClick={outletCtx.openSearch}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 transition hover:border-[#16A34A] hover:text-[#16A34A] sm:hidden"
                >
                  <Search className="h-3.5 w-3.5" />
                  Cari Rumus / Topik
                </button>
              )}
            </div>
          </div>

          {/* 3-Color Flat Stat Chips Strip */}
          <div className="grid grid-cols-3 gap-2.5 border-t border-slate-100 bg-slate-50/80 p-4 sm:gap-3 sm:px-9 sm:py-5">
            <div className="rounded-xl border border-emerald-200/80 bg-[#ECFDF5] px-3 py-2.5 sm:px-4">
              <div className="be-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                PANDUAN
              </div>
              <div className="be-mono mt-0.5 text-lg font-extrabold text-[#0F172A] sm:text-xl">
                {totalArticles}+
              </div>
            </div>
            <div className="rounded-xl border border-blue-200/80 bg-[#EFF6FF] px-3 py-2.5 sm:px-4">
              <div className="be-mono text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                XL-TEST
              </div>
              <div className="be-mono mt-0.5 text-lg font-extrabold text-[#0F172A] sm:text-xl">
                {state.xlTestProblems.length} Soal
              </div>
            </div>
            <div className="rounded-xl border border-amber-200/80 bg-[#FFFBEB] px-3 py-2.5 sm:px-4">
              <div className="be-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                CHALLENGE
              </div>
              <div className="be-mono mt-0.5 text-lg font-extrabold text-[#0F172A] sm:text-xl">
                {state.challenges.length} Aktif
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Color-Coded Interactive Live Formula Sandbox */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-5">
          {/* Top Bar + Multi-Color Formula Switcher */}
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F172A]">
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                Coba Klik Rumus Langsung
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-[11px]">
                {SANDBOX_DEMOS.map((demo) => {
                  const isActive = activeDemo.id === demo.id;
                  return (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => setActiveDemoId(demo.id)}
                      style={isActive ? { backgroundColor: demo.color, color: '#FFFFFF' } : undefined}
                      className={`be-mono rounded-md px-2.5 py-1 font-bold transition ${
                        isActive ? 'shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {demo.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div className="space-y-3.5">
              {/* Crisp Solid Formula Bar */}
              <div className="flex items-center overflow-hidden rounded-lg bg-[#0F1F18] text-xs">
                <span
                  style={{ backgroundColor: activeDemo.color }}
                  className="be-mono flex h-10 w-11 shrink-0 items-center justify-center font-bold text-white"
                >
                  {activeDemo.cellRef}
                </span>
                <span className="flex h-10 w-8 shrink-0 items-center justify-center border-r border-white/10 font-serif italic text-emerald-300/80">
                  fx
                </span>
                <code className="be-mono flex-1 truncate px-3 text-[11.5px] font-semibold text-emerald-100">
                  {activeDemo.formula}
                </code>
              </div>

              {/* Live Data Grid A1:C5 */}
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[12px]">
                    <thead>
                      <tr className="be-mono border-b border-slate-200 bg-slate-50 text-[10px] text-slate-500">
                        <th className="w-8 border-r border-slate-200 py-2 text-center font-semibold">
                          #
                        </th>
                        <th className="border-r border-slate-200 px-3 py-2 font-bold">A · Cabang</th>
                        <th className="border-r border-slate-200 px-3 py-2 font-bold">B · Produk</th>
                        <th className="px-3 py-2 text-right font-bold">C · Omzet</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {SANDBOX_ROWS.map((r) => {
                        const rowHit = activeDemo.highlightRows.includes(r.row);
                        const hitA = rowHit && activeDemo.highlightCols.includes('A');
                        const hitB = rowHit && activeDemo.highlightCols.includes('B');
                        const hitC = rowHit && activeDemo.highlightCols.includes('C');
                        return (
                          <tr key={r.row} className="bg-white">
                            <td className="be-mono border-r border-slate-100 bg-slate-50 py-2 text-center text-[10.5px] text-slate-400">
                              {r.row}
                            </td>
                            <td
                              style={
                                hitA
                                  ? {
                                      backgroundColor: activeDemo.softBg,
                                      color: activeDemo.textColor,
                                      boxShadow: `inset 0 0 0 1.5px ${activeDemo.ringColor}`,
                                    }
                                  : undefined
                              }
                              className={`border-r border-slate-100 px-3 py-2 font-semibold transition-colors ${
                                hitA ? '' : 'text-slate-700'
                              }`}
                            >
                              {r.a}
                            </td>
                            <td
                              style={
                                hitB
                                  ? {
                                      backgroundColor: activeDemo.softBg,
                                      color: activeDemo.textColor,
                                      boxShadow: `inset 0 0 0 1.5px ${activeDemo.ringColor}`,
                                    }
                                  : undefined
                              }
                              className={`border-r border-slate-100 px-3 py-2 font-medium transition-colors ${
                                hitB ? 'font-semibold' : 'text-slate-600'
                              }`}
                            >
                              {r.b}
                            </td>
                            <td
                              style={
                                hitC
                                  ? {
                                      backgroundColor: activeDemo.softBg,
                                      color: activeDemo.textColor,
                                      boxShadow: `inset 0 0 0 1.5px ${activeDemo.ringColor}`,
                                    }
                                  : undefined
                              }
                              className={`be-mono px-3 py-2 text-right transition-colors ${
                                hitC ? 'font-bold' : 'text-slate-700'
                              }`}
                            >
                              {r.c}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Computed Result Banner (Solid Flat Color Tint) */}
              <div
                style={{
                  backgroundColor: activeDemo.softBg,
                  borderColor: `${activeDemo.color}40`,
                }}
                className="flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ color: activeDemo.textColor }}
                      className="be-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      CELL {activeDemo.cellRef} · {activeDemo.outputLabel}
                    </span>
                    <span className="be-mono hidden rounded bg-[#16A34A] px-1.5 py-0.5 text-[9.5px] font-bold text-white sm:inline">
                      ✓ SKOR 100
                    </span>
                  </div>
                  <div className="be-mono mt-0.5 truncate text-sm font-extrabold text-[#0F172A]">
                    {activeDemo.outputValue}
                  </div>
                </div>
                <Link
                  to={`/xl-test?soal=${activeDemo.xlTestCode}`}
                  style={{ backgroundColor: activeDemo.color }}
                  className="be-mono inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-bold text-white transition hover:brightness-95"
                >
                  Uji Soal ↗
                </Link>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs">
              <p className="text-[12px] leading-snug text-slate-600">{activeDemo.note}</p>
              <Link
                to={`/artikel/${activeDemo.articleSlug}`}
                style={{ color: activeDemo.textColor }}
                className="be-mono shrink-0 text-[11px] font-bold hover:underline"
              >
                Panduan →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4 ARENA LATIHAN — COLORFUL FLAT BENTO CARDS */}
      <section id="be-learning" className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="be-mono inline-block rounded-md bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
              01 · ARENA PRAKTIK
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[30px]">
              Pilih cara latihan paling seru hari ini
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] text-slate-500">
            Empat mode latihan interaktif dengan warna &amp; tantangan berbeda — semua bisa langsung
            dicoba di browser.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {practiceModes.map((mode) => (
            <div
              key={mode.idx}
              className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${mode.borderHover}`}
            >
              {/* Crisp Flat Top Accent Bar */}
              <div className="h-1.5 w-full" style={{ backgroundColor: mode.solid }} />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: mode.solid }}
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-xs"
                    >
                      <mode.icon className="h-5 w-5" strokeWidth={2.1} />
                    </span>
                    <span
                      style={{ backgroundColor: mode.softBg, color: mode.softText }}
                      className="be-mono rounded-full px-2.5 py-1 text-[10.5px] font-bold"
                    >
                      {mode.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[17.5px] font-extrabold tracking-[-0.02em] text-[#0F172A]">
                    {mode.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{mode.desc}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-bold">
                  <Link
                    to={mode.to}
                    style={{ color: mode.softText }}
                    className="inline-flex items-center gap-1 transition group-hover:gap-1.5"
                  >
                    {mode.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {mode.secondaryTo && (
                    <Link
                      to={mode.secondaryTo}
                      className="be-mono text-[11px] font-semibold text-slate-400 hover:text-slate-700"
                    >
                      {mode.secondaryLabel}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: INSTANT INTERACTIVE HOOK — TANTANGAN CEPAT 10 DETIK */}
      {quickTask && (
        <section className="overflow-hidden rounded-2xl border border-[#1E3A2F] bg-[#0F1F18] p-6 text-white shadow-sm sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Question Prompt */}
            <div className="space-y-3 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="be-mono inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#0F172A]">
                  <Zap className="h-3 w-3 fill-[#0F172A]" />
                  UJI INSTAN 10 DETIK
                </span>
                <span className="be-mono rounded-md bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-300">
                  {quickTask.code} · {quickTask.topic}
                </span>
              </div>

              <h2 className="text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                {quickTask.title}
              </h2>
              <p className="text-[13.5px] leading-relaxed text-slate-300">{quickTask.prompt}</p>

              <div className="be-mono inline-block rounded-lg border border-emerald-500/30 bg-black/35 px-3.5 py-2 text-xs text-emerald-200">
                {quickTask.sampleData}
              </div>
            </div>

            {/* Right Interactive Formula Options */}
            <div className="space-y-3 lg:col-span-7">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {quickTask.options.map((opt, idx) => {
                  const picked = quizPick === idx;
                  const isCorrect = idx === quickTask.correctIndex;
                  let cls =
                    'border-white/15 bg-white/5 text-slate-100 hover:border-[#22C55E] hover:bg-white/10';
                  if (quizPick !== null) {
                    if (isCorrect) cls = 'border-[#22C55E] bg-[#16A34A] text-white';
                    else if (picked) cls = 'border-rose-400 bg-rose-600 text-white';
                    else cls = 'border-white/10 bg-white/5 text-slate-400 opacity-65';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (quizPick === null) setQuizPick(idx);
                      }}
                      className={`be-mono flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${cls}`}
                    >
                      <span className="truncate">{opt}</span>
                      {quizPick !== null && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
                      )}
                      {quizPick !== null && picked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-white" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {quizPick !== null ? (
                  <p className="text-xs leading-relaxed text-emerald-200">
                    <strong className="font-bold text-white">
                      {quizPick === quickTask.correctIndex ? '✓ Benar! ' : '✕ Hampir! '}
                    </strong>
                    {quickTask.explanation}
                  </p>
                ) : (
                  <span className="text-xs text-slate-400">
                    Pilih salah satu rumus di atas untuk langsung melihat pembahasan.
                  </span>
                )}

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizPick(null);
                      setQuizIdx((prev) => (prev + 1) % state.miniTasks.length);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Soal Lain
                  </button>
                  <Link
                    to="/mini-task"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#22C55E] px-3.5 py-1.5 text-xs font-bold text-[#0F1F18] transition hover:bg-[#4ADE80]"
                  >
                    Semua Mini-Task →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: KURIKULUM DIRECTORY — COLORFUL MODERN 3-COLUMN CARDS */}
      <section id="kurikulum" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="be-mono rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                02 · KURIKULUM TERSTRUKTUR
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFFBEB] px-2.5 py-1 text-[11px] font-bold text-[#B45309]">
                <Trophy className="h-3 w-3" />
                {settings.championHighlight}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[32px]">
              Panduan Excel langkah demi langkah
            </h2>
          </div>

          {/* Inline Search */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={catQuery}
              onChange={(e) => setCatQuery(e.target.value)}
              placeholder="Saring kategori atau rumus..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-[#16A34A] focus:outline-none"
            />
          </div>
        </div>

        {/* Colorful Track Filter Pills + Access Filter */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {TRACK_TABS.map((t) => {
              const active = track === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTrack(t.key)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: active ? '#4ADE80' : t.dot }}
                  />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex w-fit shrink-0 rounded-xl border border-slate-200 bg-white p-1 text-xs">
            {(
              [
                { k: 'all', label: 'Semua' },
                { k: 'free', label: 'Gratis' },
                { k: 'paid', label: 'Berbayar / Pro' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.k}
                type="button"
                onClick={() => setAccessFilter(opt.k)}
                className={`rounded-lg px-3 py-1.5 font-bold transition ${
                  accessFilter === opt.k
                    ? 'bg-[#16A34A] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Color-Accented Category Grid */}
        {visibleCategories.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleCategories.map((cat, idx) => {
              const isPaid = (cat.accessModel ?? 'free') !== 'free';
              const unlocked = hasCategoryAccess(cat);
              const badge = getAccessBadgeMeta(cat.accessModel, cat.price);
              return (
              <article
                key={cat.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                {/* Solid 4px Color Accent Strip per Category */}
                <div className="h-1 w-full" style={{ backgroundColor: cat.accentColor }} />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="be-mono text-[11px] font-bold text-slate-400">
                        MODUL {String(idx + 1).padStart(2, '0')} · {cat.topicCount} MATERI
                      </span>
                      {isPaid && unlocked ? (
                        <span className="be-mono inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">
                          <CheckCircle2 className="h-3 w-3" /> Terbuka
                        </span>
                      ) : (
                        <span
                          style={{ backgroundColor: badge.bg, color: badge.color }}
                          className="be-mono inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                        >
                          {isPaid && <Lock className="h-2.5 w-2.5" />}
                          {badge.label}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-[17.5px] font-extrabold leading-snug tracking-[-0.02em] text-[#0F172A]">
                      <Link to={`/docs/${cat.slug}`} className="transition hover:text-[#16A34A]">
                        {cat.title}
                      </Link>
                    </h3>

                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5">
                      {cat.topics.slice(0, 4).map((topic, tIdx) => {
                        const topicLocked = isPaid && !unlocked && tIdx >= (cat.previewCount ?? 1);
                        return (
                          <li key={topic.slug}>
                            <Link
                              to={`/artikel/${topic.slug}`}
                              className="group/link flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-slate-600 transition hover:bg-slate-50 hover:text-[#15803D]"
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <span
                                  className="h-1.5 w-1.5 shrink-0 rounded-full opacity-50 transition group-hover/link:opacity-100"
                                  style={{ backgroundColor: cat.accentColor }}
                                />
                                <span className="truncate">{topic.title}</span>
                              </span>
                              {topicLocked ? (
                                <Lock className="h-3 w-3 shrink-0 text-amber-500" />
                              ) : (
                                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition group-hover/link:text-[#16A34A]" />
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <Link
                      to={`/docs/${cat.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] transition hover:text-[#16A34A]"
                    >
                      Buka {cat.topicCount} materi
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {isPaid && !unlocked && (
                      <button
                        type="button"
                        onClick={() => {
                          setCheckoutCat(cat);
                          setCheckoutOpen(true);
                        }}
                        className="be-mono inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1 text-[10.5px] font-bold text-white transition hover:bg-[#16A34A]"
                      >
                        <Crown className="h-3 w-3 text-amber-400" /> Buka Akses
                      </button>
                    )}
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-xs text-slate-500">
            Tidak ada kategori yang cocok dengan &quot;{catQuery}&quot;.
          </div>
        )}

        {/* Expand/Collapse Control */}
        {track === 'all' && accessFilter === 'all' && !catQuery.trim() && filteredCategories.length > 9 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAllDocs((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0F172A] bg-white px-6 py-2.5 text-xs font-bold text-[#0F172A] transition hover:bg-[#0F172A] hover:text-white"
            >
              {showAllDocs ? (
                <>
                  Ringkas Kurikulum
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Tampilkan Semua {filteredCategories.length} Kategori
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </section>

      {/* SECTION 5: SPOTLIGHT VIDEO + LIVE TOP 5 LEADERBOARD */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left 7 Cols: Video Screencasts */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-7 lg:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="be-mono rounded-md bg-[#FFF1F2] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#E11D48]">
                03 · TUTORIAL VIDEO
              </span>
              <h2 className="mt-2 text-xl font-extrabold tracking-[-0.025em] text-[#0F172A]">
                Praktik langsung rumus modern
              </h2>
            </div>
            <Link
              to="/screencasts"
              className="be-mono text-xs font-bold text-[#E11D48] hover:underline"
            >
              Semua Video ({state.screencasts.length}) →
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {state.screencasts.slice(0, 3).map((vid) => (
              <Link
                key={vid.id}
                to="/screencasts"
                className="group flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-rose-200 hover:bg-[#FFF1F2]/40 sm:flex-row sm:items-center"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E11D48] text-white shadow-xs transition group-hover:scale-105">
                  <Play className="ml-0.5 h-4 w-4 fill-white" />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="be-mono flex flex-wrap items-center gap-2 text-[10.5px] text-slate-500">
                    <span className="rounded bg-white px-2 py-0.5 font-bold text-[#E11D48]">
                      {vid.tag}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {vid.duration}
                    </span>
                    <span>· {vid.views}</span>
                  </div>
                  <h3 className="text-[14.5px] font-bold text-[#0F172A] group-hover:text-[#E11D48]">
                    {vid.title}
                  </h3>
                  <code className="be-mono block truncate text-[11px] text-slate-500">
                    {vid.formulaPreview}
                  </code>
                </div>
                <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#E11D48] sm:block" />
              </Link>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Live Top 5 Leaderboard */}
        <div className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-[#FFFBEB]/60 p-6 shadow-2xs sm:p-7 lg:col-span-5">
          <div>
            <div className="flex items-end justify-between gap-2">
              <div>
                <span className="be-mono rounded-md bg-[#FEF3C7] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#B45309]">
                  04 · TOP SOLVER
                </span>
                <h2 className="mt-2 text-xl font-extrabold tracking-[-0.025em] text-[#0F172A]">
                  Leaderboard Komunitas
                </h2>
              </div>
              <Link
                to="/be-challenge"
                className="be-mono text-xs font-bold text-[#B45309] hover:underline"
              >
                Ikut →
              </Link>
            </div>

            <ol className="mt-5 space-y-2">
              {state.leaderboard.slice(0, 5).map((solver) => {
                const rankBg =
                  solver.rank === 1
                    ? 'bg-[#F59E0B] text-white'
                    : solver.rank === 2
                    ? 'bg-slate-600 text-white'
                    : solver.rank === 3
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-white text-slate-600 border border-slate-200';
                return (
                  <li
                    key={solver.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-amber-200/60 bg-white px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`be-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold ${rankBg}`}
                      >
                        #{solver.rank}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-bold text-[#0F172A]">{solver.name}</div>
                        <div className="be-mono text-[10px] text-slate-500">
                          {solver.badge} · {solver.challenges} challenge
                        </div>
                      </div>
                    </div>
                    <span className="be-mono shrink-0 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-extrabold text-[#15803D]">
                      {solver.points} pt
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <Link
            to="/be-challenge"
            className="mt-5 block w-full rounded-xl bg-[#D97706] py-2.5 text-center text-xs font-bold text-white shadow-xs transition hover:bg-[#B45309]"
          >
            Kirim Rumus &amp; Masuk Leaderboard →
          </Link>
        </div>
      </section>

      {/* SECTION 6: SOLID FLAT EMERALD CONVERSION BANNER (ZERO GRADIENT) */}
      <section className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#16A34A] p-6 text-white shadow-sm sm:p-9 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-2">
          <span className="be-mono inline-block rounded-md bg-[#FEF08A] px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#0F172A]">
            GRATIS SELAMANYA
          </span>
          <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] sm:text-3xl">
            Siap naik level dari pemula jadi andalan Excel di kantor?
          </h2>
          <p className="text-sm text-emerald-50">
            Mulai dari soal XL-Test Easy pertama kamu atau simpan progres latihan lewat Portal
            Member gratis.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
          <Link
            to="/xl-test"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1F18] px-6 py-3 text-xs font-bold text-white transition hover:bg-black sm:text-[13px]"
          >
            Coba XL-Test Sekarang
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/pricing"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-xs font-bold text-[#15803D] transition hover:bg-emerald-50 sm:text-[13px]"
          >
            Lihat Paket Pro &amp; Harga
          </Link>
        </div>
      </section>

      <CurriculumCheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        category={checkoutCat}
      />
    </div>
  );
}
