import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Crown,
  Grid2x2,
  Inbox,
  Plus,
  Receipt,
  Trophy,
  Wallet,
} from 'lucide-react';
import { useCms } from '../../store/cmsStore';
import { formatRupiah } from '../../data/monetization';

export type AdminTabKey =
  | 'overview'
  | 'articles'
  | 'media-faq'
  | 'xl-test'
  | 'challenges'
  | 'interactive'
  | 'products'
  | 'inbox'
  | 'settings';

interface AdminOverviewProps {
  onNavigate: (tab: AdminTabKey) => void;
}

const WEEKLY_DATA = [
  { day: 'Sen', full: 'Senin', visits: 1240, tests: 185 },
  { day: 'Sel', full: 'Selasa', visits: 1580, tests: 230 },
  { day: 'Rab', full: 'Rabu', visits: 1490, tests: 210 },
  { day: 'Kam', full: 'Kamis', visits: 1920, tests: 295 },
  { day: 'Jum', full: 'Jumat', visits: 1740, tests: 264 },
  { day: 'Sab', full: 'Sabtu', visits: 1320, tests: 190 },
  { day: 'Min', full: 'Minggu', visits: 1650, tests: 248 },
];

export function AdminOverview({ onNavigate }: AdminOverviewProps) {
  const { state } = useCms();
  const [chartMetric, setChartMetric] = useState<'visits' | 'tests'>('visits');
  const [hoverIdx, setHoverIdx] = useState<number | null>(3);
  const [ledgerTab, setLedgerTab] = useState<'activity' | 'audit'>('activity');

  const totalTopics = state.categories.reduce((acc, c) => acc + c.topics.length, 0);
  const unreadTickets = state.tickets.filter((t) => t.status === 'Baru').length;
  const pendingSubmissions = state.challengeSubmissions.filter((s) => s.status === 'Pending').length;
  const activeMembers = state.members.filter((m) => m.status === 'Aktif').length;
  const paidOrders = state.orders.filter((o) => o.status === 'Lunas');
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.amount, 0);
  const freeCategories = state.categories.filter((c) => (c.accessModel ?? 'free') === 'free').length;
  const oneTimeCategories = state.categories.filter(
    (c) => c.accessModel === 'one_time' || c.accessModel === 'both'
  ).length;
  const subOnlyCategories = state.categories.filter((c) => c.accessModel === 'subscription').length;

  const recentXlHistory: {
    code: string;
    title: string;
    formula?: string;
    score: number;
    status: string;
    timestamp: string;
  }[] = (() => {
    try {
      return JSON.parse(localStorage.getItem('be_xltest_history') || '[]').slice(0, 5);
    } catch {
      return [];
    }
  })();

  // SVG Chart Geometry
  const chartW = 620;
  const chartH = 195;
  const padL = 42;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const chartColor = chartMetric === 'visits' ? '#16A34A' : '#2563EB';
  const chartSoftBg = chartMetric === 'visits' ? '#ECFDF5' : '#EFF6FF';
  const values = WEEKLY_DATA.map((d) => (chartMetric === 'visits' ? d.visits : d.tests));
  const maxVal = chartMetric === 'visits' ? 2200 : 350;
  const yTicks = chartMetric === 'visits' ? [0, 1100, 2200] : [0, 175, 350];

  const points = values.map((v, i) => ({
    x: padL + (i / (values.length - 1)) * plotW,
    y: padT + plotH - (v / maxVal) * plotH,
    v,
    day: WEEKLY_DATA[i].day,
    full: WEEKLY_DATA[i].full,
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const activePoint = hoverIdx !== null ? points[hoverIdx] : points[points.length - 1];

  const kpiCards = [
    {
      label: 'PENDAPATAN LUNAS',
      value: formatRupiah(totalRevenue),
      delta: `${paidOrders.length} transaksi lunas · ${state.subscriptionPlans.length} paket Pro`,
      tab: 'products' as AdminTabKey,
      color: '#16A34A',
      softBg: '#ECFDF5',
      icon: Wallet,
    },
    {
      label: 'MATERI · VIDEO · FAQ',
      value: `${totalTopics} / ${state.screencasts.length} / ${state.faqs.length}`,
      delta: `${state.categories.length} kurikulum (${state.categories.length - freeCategories} premium)`,
      tab: 'articles' as AdminTabKey,
      color: '#2563EB',
      softBg: '#EFF6FF',
      icon: BookOpen,
    },
    {
      label: 'XL-TEST · MINI · PATTERN',
      value: `${state.xlTestProblems.length} / ${state.miniTasks.length} / ${state.patternPuzzles.length}`,
      delta: 'Auto-grader & grid 6×6 aktif',
      tab: 'interactive' as AdminTabKey,
      color: '#0D9488',
      softBg: '#F0FDFA',
      icon: Grid2x2,
    },
    {
      label: 'CHALLENGE & MEMBER',
      value: `${state.challenges.length} / ${activeMembers}`,
      delta:
        pendingSubmissions > 0
          ? `${pendingSubmissions} submisi menunggu review`
          : `Top ${state.leaderboard[0]?.points ?? 0} poin solver`,
      tab: 'challenges' as AdminTabKey,
      color: '#D97706',
      softBg: '#FFFBEB',
      icon: Trophy,
    },
  ];

  const ledgerRows =
    recentXlHistory.length > 0
      ? recentXlHistory.map((h) => ({
          code: h.code,
          type: 'XL-TEST',
          typeBg: '#ECFDF5',
          typeColor: '#15803D',
          title: h.title,
          detail: h.formula || h.status,
          metric: `${h.score}/100`,
          time: h.timestamp,
          to: `/xl-test?soal=${h.code}`,
        }))
      : [
          {
            code: 'SBEE012',
            type: 'XL-TEST',
            typeBg: '#ECFDF5',
            typeColor: '#15803D',
            title: 'Total Penjualan Wilayah Jakarta',
            detail: '=SUMIF(A2:A6,"Jakarta",C2:C6)',
            metric: 'Easy',
            time: 'Aktif',
            to: '/xl-test?soal=SBEE012',
          },
          {
            code: 'BEC-005',
            type: 'CHALLENGE',
            typeBg: '#FFFBEB',
            typeColor: '#B45309',
            title: 'XLOOKUP Case Sensitive',
            detail: '=XLOOKUP(TRUE, EXACT(E2, A2:A20), B2:B20)',
            metric: '429 dl',
            time: 'Aktif',
            to: '/be-challenge',
          },
          {
            code: 'PAT-01',
            type: 'PATTERN',
            typeBg: '#F0FDFA',
            typeColor: '#0F766E',
            title: 'Pola Papan Catur (Checkerboard)',
            detail: '=MOD(ROW()+COLUMN(),2)=0',
            metric: '6x6 Grid',
            time: 'Aktif',
            to: '/pattern-challenge',
          },
          {
            code: 'MT-01',
            type: 'MINI-TASK',
            typeBg: '#EFF6FF',
            typeColor: '#1D4ED8',
            title: 'Ambil 3 Huruf Pertama Kode Divisi',
            detail: '=LEFT(A2, 3)',
            metric: '2 menit',
            time: 'Aktif',
            to: '/mini-task',
          },
        ];

  return (
    <div className="space-y-6">
      {/* Clean Header Band */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:flex-row sm:items-center sm:p-6">
        <div>
          <span className="admin-mono inline-flex items-center gap-1.5 rounded-md bg-[#ECFDF5] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#15803D]">
            OPERATIONAL OVERVIEW · PERDALAMEXCEL
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#0F172A]">
            Beranda Kurikulum, Monetisasi &amp; Evaluasi
          </h2>
          <p className="mt-0.5 text-[13.5px] text-slate-500">
            Pantau pendapatan langganan, progres kurikulum, auto-grader XL-Test, dan antrean
            komunitas secara real-time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#15803D]"
          >
            <Plus className="h-3.5 w-3.5" /> Materi Baru
          </button>
          <button
            type="button"
            onClick={() => onNavigate('interactive')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-[#F0FDFA] px-3.5 py-2.5 text-xs font-bold text-[#0F766E] transition hover:border-[#0D9488]"
          >
            <Plus className="h-3.5 w-3.5" /> Mini-Task / Pattern
          </button>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-[#EEF2FF] px-3.5 py-2.5 text-xs font-bold text-[#4338CA] transition hover:border-[#4F46E5]"
          >
            <Crown className="h-3.5 w-3.5" /> Paket &amp; Order
          </button>
        </div>
      </div>

      {/* 4 Vibrant Flat Color-Coded KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onNavigate(card.tab)}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
          >
            <div className="h-1.5 w-full" style={{ backgroundColor: card.color }} />
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ backgroundColor: card.softBg, color: card.color }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                >
                  <card.icon className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <ArrowRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-700" />
              </div>
              <div className="admin-mono mt-3.5 text-[10.5px] font-bold tracking-wider text-slate-400">
                {card.label}
              </div>
              <div className="admin-mono mt-1 text-[22px] font-extrabold tracking-tight text-[#0F172A]">
                {card.value}
              </div>
              <div className="mt-2 text-xs font-medium text-slate-500">{card.delta}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Main 8 / 4 Asymmetric Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 8 Cols: Interactive Chart + Activity/Audit Table */}
        <div className="space-y-6 lg:col-span-8">
          {/* Interactive Chart Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[15px] font-extrabold text-[#0F172A]">
                    Aktivitas Belajar (7 Hari)
                  </h3>
                  <span
                    style={{ backgroundColor: chartSoftBg, color: chartColor }}
                    className="admin-mono rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  >
                    {activePoint.full}: {activePoint.v.toLocaleString('id-ID')}{' '}
                    {chartMetric === 'visits' ? 'pembaca' : 'submit'}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  Arahkan kursor pada titik grafik untuk melihat detail harian.
                </p>
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setChartMetric('visits')}
                  className={`rounded-lg px-3 py-1 font-bold transition ${
                    chartMetric === 'visits'
                      ? 'bg-[#16A34A] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Kunjungan
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('tests')}
                  className={`rounded-lg px-3 py-1 font-bold transition ${
                    chartMetric === 'tests'
                      ? 'bg-[#2563EB] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Submit XL-Test
                </button>
              </div>
            </div>

            <div className="mt-4 w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="h-52 w-full min-w-[460px]"
                role="img"
                aria-label="Grafik aktivitas mingguan"
              >
                {yTicks.map((tick) => {
                  const y = padT + plotH - (tick / maxVal) * plotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray={tick === 0 ? undefined : '4 4'}
                      />
                      <text
                        x={padL - 8}
                        y={y + 3.5}
                        textAnchor="end"
                        className="fill-slate-400 text-[10px]"
                        style={{ fontFamily: 'JetBrains Mono, monospace' }}
                      >
                        {tick >= 1000 ? `${(tick / 1000).toFixed(1)}k` : tick}
                      </text>
                    </g>
                  );
                })}

                <path d={areaPath} fill={chartColor} fillOpacity="0.09" />
                <path
                  d={linePath}
                  fill="none"
                  stroke={chartColor}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                <line
                  x1={activePoint.x}
                  y1={padT}
                  x2={activePoint.x}
                  y2={padT + plotH}
                  stroke={chartColor}
                  strokeOpacity="0.3"
                  strokeDasharray="3 3"
                />

                {points.map((p, idx) => {
                  const isActive = idx === (hoverIdx ?? points.length - 1);
                  return (
                    <g
                      key={p.day}
                      onMouseEnter={() => setHoverIdx(idx)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={p.x - 24}
                        y={padT}
                        width={48}
                        height={plotH + 24}
                        fill="transparent"
                      />
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={isActive ? 5 : 3.5}
                        fill={isActive ? chartColor : '#FFFFFF'}
                        stroke={chartColor}
                        strokeWidth="2.2"
                      />
                      <text
                        x={p.x}
                        y={chartH - 8}
                        textAnchor="middle"
                        className={`text-[10.5px] ${
                          isActive ? 'fill-slate-900 font-bold' : 'fill-slate-400'
                        }`}
                        style={{ fontFamily: 'JetBrains Mono, monospace' }}
                      >
                        {p.day}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Activity & Audit Ledger Card */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4">
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setLedgerTab('activity')}
                  className={`rounded-lg px-3 py-1 font-bold transition ${
                    ledgerTab === 'activity'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {recentXlHistory.length > 0 ? 'Log XL-Test Terbaru' : 'Item Aktif & Formula'}
                </button>
                <button
                  type="button"
                  onClick={() => setLedgerTab('audit')}
                  className={`rounded-lg px-3 py-1 font-bold transition ${
                    ledgerTab === 'audit'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Audit Log ({state.auditLogs.length})
                </button>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(ledgerTab === 'activity' ? 'xl-test' : 'settings')}
                className="admin-mono text-[11px] font-bold text-[#16A34A] hover:underline"
              >
                {ledgerTab === 'activity' ? 'BUKA BANK SOAL →' : 'SEMUA LOG →'}
              </button>
            </div>

            {ledgerTab === 'activity' ? (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="admin-mono border-b border-slate-100 bg-slate-50 text-[10.5px] text-slate-400">
                      <th className="px-4 py-2.5 font-bold">KODE &amp; TIPE</th>
                      <th className="px-4 py-2.5 font-bold">MATERI / RUMUS</th>
                      <th className="px-4 py-2.5 font-bold">STATUS</th>
                      <th className="px-4 py-2.5 text-right font-bold">AKSI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ledgerRows.map((row, idx) => (
                      <tr key={`${row.code}-${idx}`} className="transition hover:bg-slate-50/70">
                        <td className="admin-mono px-4 py-3">
                          <div className="font-bold text-[#0F172A]">{row.code}</div>
                          <span
                            style={{ backgroundColor: row.typeBg, color: row.typeColor }}
                            className="mt-0.5 inline-block rounded px-1.5 py-0.5 text-[9.5px] font-bold"
                          >
                            {row.type}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#0F172A]">{row.title}</div>
                          <code className="admin-mono mt-0.5 block max-w-xs truncate text-[11px] text-slate-500">
                            {row.detail}
                          </code>
                        </td>
                        <td className="admin-mono px-4 py-3 font-bold text-slate-700">
                          {row.metric}
                          <span className="ml-1.5 text-[10px] font-normal text-slate-400">
                            · {row.time}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link
                            to={row.to}
                            className="inline-flex items-center gap-0.5 font-bold text-[#16A34A] hover:underline"
                          >
                            Buka <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {state.auditLogs.slice(0, 6).map((log) => (
                  <li
                    key={log.id}
                    className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs hover:bg-slate-50/70"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="admin-mono shrink-0 rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                        {log.module.toUpperCase()}
                      </span>
                      <span className="truncate font-medium text-slate-700">{log.detail}</span>
                    </div>
                    <span className="admin-mono shrink-0 text-[10.5px] text-slate-400">
                      {log.timestamp}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right 4 Cols: Inbox, Submissions & Monetization Mix */}
        <div className="space-y-5 lg:col-span-4">
          {/* Inbox Triage Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0F9FF] text-[#0284C7]">
                  <Inbox className="h-3.5 w-3.5" />
                </span>
                <h3 className="text-sm font-extrabold text-[#0F172A]">Antrean Inbox</h3>
                {unreadTickets > 0 && (
                  <span className="admin-mono rounded-full bg-[#E11D48] px-2 py-0.5 text-[10px] font-bold text-white">
                    {unreadTickets} BARU
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('inbox')}
                className="admin-mono text-[11px] font-bold text-[#0284C7] hover:underline"
              >
                SEMUA
              </button>
            </div>

            <ul className="mt-4 divide-y divide-slate-100">
              {state.tickets.slice(0, 3).map((t) => (
                <li key={t.id} className="py-3 first:pt-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          t.status === 'Baru'
                            ? 'bg-[#E11D48]'
                            : t.status === 'Diproses'
                            ? 'bg-[#F59E0B]'
                            : 'bg-[#16A34A]'
                        }`}
                      />
                      <span className="truncate">{t.name}</span>
                    </span>
                    <span className="admin-mono shrink-0 text-[10px] text-slate-400">{t.id}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {t.message}
                  </p>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onNavigate('inbox')}
              className="mt-3 w-full rounded-xl bg-[#F0F9FF] py-2 text-xs font-bold text-[#0369A1] transition hover:bg-[#0284C7] hover:text-white"
            >
              Kelola &amp; Balas Pesan →
            </button>
          </div>

          {/* Pending Challenge Submissions */}
          {pendingSubmissions > 0 && (
            <div className="rounded-2xl border border-amber-200 bg-[#FFFBEB] p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-extrabold text-[#0F172A]">Submisi BE-Challenge</h3>
                  <span className="admin-mono rounded-full bg-[#F59E0B] px-2 py-0.5 text-[10px] font-extrabold text-[#0F172A]">
                    {pendingSubmissions} PENDING
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('challenges')}
                  className="admin-mono text-[11px] font-bold text-[#B45309] hover:underline"
                >
                  REVIEW →
                </button>
              </div>
              <ul className="mt-3 space-y-2">
                {state.challengeSubmissions
                  .filter((s) => s.status === 'Pending')
                  .slice(0, 2)
                  .map((s) => (
                    <li
                      key={s.id}
                      className="rounded-xl border border-amber-200/70 bg-white p-3 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#0F172A]">{s.solverName}</span>
                        <span className="admin-mono font-bold text-[#B45309]">
                          {s.challengeCode}
                        </span>
                      </div>
                      <code className="admin-mono mt-1 block truncate text-[10.5px] text-slate-500">
                        {s.formula}
                      </code>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {/* Curriculum Monetization Mix & Recent Orders */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                  <Receipt className="h-3.5 w-3.5" />
                </span>
                <h3 className="text-sm font-extrabold text-[#0F172A]">Distribusi &amp; Order</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="admin-mono text-[11px] font-bold text-[#4F46E5] hover:underline"
              >
                KELOLA →
              </button>
            </div>

            {/* 3-Color Curriculum Mix Bar */}
            <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                style={{
                  width: `${Math.round((freeCategories / Math.max(1, state.categories.length)) * 100)}%`,
                }}
                className="bg-[#16A34A]"
              />
              <div
                style={{
                  width: `${Math.round((oneTimeCategories / Math.max(1, state.categories.length)) * 100)}%`,
                }}
                className="bg-[#2563EB]"
              />
              <div className="flex-1 bg-[#F59E0B]" />
            </div>
            <div className="admin-mono mt-2 flex flex-wrap justify-between gap-2 text-[10px] font-bold">
              <span className="text-[#15803D]">● GRATIS ({freeCategories})</span>
              <span className="text-[#1D4ED8]">● BELI/PRO ({oneTimeCategories})</span>
              <span className="text-[#B45309]">● PRO ({subOnlyCategories})</span>
            </div>

            <ul className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
              {state.orders.slice(0, 3).map((ord) => (
                <li key={ord.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                  <div className="min-w-0">
                    <div className="truncate font-bold text-[#0F172A]">{ord.itemTitle}</div>
                    <div className="admin-mono text-[10px] text-slate-400">
                      {ord.buyerName} · {ord.paymentMethod}
                    </div>
                  </div>
                  <span
                    className={`admin-mono shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                      ord.status === 'Lunas'
                        ? 'bg-[#ECFDF5] text-[#15803D]'
                        : ord.status === 'Menunggu'
                        ? 'bg-[#FFFBEB] text-[#B45309]'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {formatRupiah(ord.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
