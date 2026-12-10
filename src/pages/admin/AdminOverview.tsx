import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { useCms } from '../../store/cmsStore';

export type AdminTabKey =
  | 'overview'
  | 'articles'
  | 'xl-test'
  | 'challenges'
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

  const totalTopics = state.categories.reduce((acc, c) => acc + c.topics.length, 0);
  const unreadTickets = state.tickets.filter((t) => t.status === 'Baru').length;
  const activeMembers = state.members.filter((m) => m.status === 'Aktif').length;
  const freeProducts = state.products.filter((p) => p.isFree).length;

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
  const chartH = 190;
  const padL = 42;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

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

  const ledgerMetrics = [
    {
      idx: '01',
      label: 'KATEGORI / ARTIKEL',
      value: `${state.categories.length} / ${totalTopics}`,
      delta: '100% terindeks',
      tab: 'articles' as AdminTabKey,
    },
    {
      idx: '02',
      label: 'BANK SOAL XL-TEST',
      value: `${state.xlTestProblems.length}`,
      delta: '4 tingkat kesulitan',
      tab: 'xl-test' as AdminTabKey,
    },
    {
      idx: '03',
      label: 'CHALLENGE / SOLVER',
      value: `${state.challenges.length} / ${state.leaderboard.length}`,
      delta: 'Top 400 poin',
      tab: 'challenges' as AdminTabKey,
    },
    {
      idx: '04',
      label: 'MEMBER AKTIF / PRODUK',
      value: `${activeMembers} / ${state.products.length}`,
      delta: `${freeProducts} gratis · ${state.products.length - freeProducts} berbayar`,
      tab: 'products' as AdminTabKey,
    },
  ];

  // Combine recent XL-Test runs with top curriculum items so the ledger is always dense and informative
  const ledgerRows =
    recentXlHistory.length > 0
      ? recentXlHistory.map((h) => ({
          code: h.code,
          type: 'XL-TEST',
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
            title: 'Total Penjualan Wilayah Jakarta',
            detail: '=SUMIF(A2:A6,"Jakarta",C2:C6)',
            metric: 'Easy',
            time: 'Aktif',
            to: '/xl-test?soal=SBEE012',
          },
          {
            code: 'BEC-005',
            type: 'CHALLENGE',
            title: 'XLOOKUP Case Sensitive',
            detail: '=XLOOKUP(TRUE, EXACT(E2, A2:A20), B2:B20)',
            metric: '429 dl',
            time: 'Aktif',
            to: '/be-challenge',
          },
          {
            code: 'DOC-009',
            type: 'ARTIKEL',
            title: 'Fungsi VLOOKUP — Panduan Lengkap',
            detail: '=VLOOKUP(lookup_value, table_array, col, FALSE)',
            metric: 'Populer',
            time: 'Terbit',
            to: '/artikel/fungsi-vlookup',
          },
          {
            code: 'DOC-014',
            type: 'ARTIKEL',
            title: 'Fungsi FILTER (Dynamic Array)',
            detail: '=FILTER(array, include, [if_empty])',
            metric: 'Terbaru',
            time: 'Terbit',
            to: '/artikel/fungsi-filter',
          },
        ];

  return (
    <div className="divide-y divide-[#E4E7E5]">
      {/* Editorial Top Header (Zero Gradient Banner) */}
      <div className="flex flex-col justify-between gap-4 px-5 py-6 sm:flex-row sm:items-end sm:px-7">
        <div>
          <div className="admin-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#16804a]">
            OPERATIONAL LEDGER · BELAJAREXCEL.ID
          </div>
          <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-[#111815]">
            Ikhtisar Kurikulum &amp; Evaluasi
          </h2>
          <p className="mt-0.5 text-[13.5px] text-[#5A6560]">
            Ringkasan real-time materi dokumentasi, auto-grader XL-Test, leaderboard, dan antrean bantuan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#111815] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#16804a]"
          >
            <Plus className="h-3.5 w-3.5" /> Artikel Baru
          </button>
          <button
            type="button"
            onClick={() => onNavigate('xl-test')}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D4DBD7] bg-white px-3.5 py-2 text-xs font-semibold text-[#111815] transition hover:border-[#16804a] hover:text-[#16804a]"
          >
            <Plus className="h-3.5 w-3.5" /> Soal XL-Test
          </button>
        </div>
      </div>

      {/* Unified 4-Column Horizontal Metric Strip (Hairline Divided, Zero Floating Boxes) */}
      <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E7E5] lg:grid-cols-4 lg:divide-y-0">
        {ledgerMetrics.map((m) => (
          <button
            key={m.idx}
            type="button"
            onClick={() => onNavigate(m.tab)}
            className="group flex flex-col justify-between bg-white px-5 py-5 text-left transition-colors hover:bg-[#FAFBFB] sm:px-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="admin-mono text-[10.5px] font-semibold tracking-[0.06em] text-[#7A8680]">
                {m.idx} · {m.label}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A5B1AB] transition-transform group-hover:translate-x-0.5 group-hover:text-[#16804a]" />
            </div>
            <div className="admin-mono mt-3 text-[28px] font-bold leading-none tracking-tight text-[#111815]">
              {m.value}
            </div>
            <div className="mt-2.5 text-[11.5px] font-medium text-[#5A6560]">{m.delta}</div>
          </button>
        ))}
      </div>

      {/* Asymmetric 8 / 4 Editorial Split */}
      <div className="grid grid-cols-1 divide-y divide-[#E4E7E5] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left 8 Cols: Interactive SVG Chart + Spreadsheet Activity Table */}
        <div className="divide-y divide-[#E4E7E5] lg:col-span-8">
          {/* Precision Line/Area Chart */}
          <div className="px-5 py-6 sm:px-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-[14.5px] font-bold text-[#111815]">
                    Aktivitas Belajar (7 Hari)
                  </h3>
                  <span className="admin-mono rounded border border-[#D5E2DA] bg-[#F2F8F5] px-2 py-0.5 text-[10.5px] font-semibold text-[#16804a]">
                    {activePoint.full}: {activePoint.v.toLocaleString('id-ID')}{' '}
                    {chartMetric === 'visits' ? 'pembaca' : 'submit'}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#6B7872]">
                  Arahkan kursor pada titik grafik untuk melihat angka harian.
                </p>
              </div>

              {/* Segmented Toggle */}
              <div className="inline-flex rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-0.5 text-[11.5px]">
                <button
                  type="button"
                  onClick={() => setChartMetric('visits')}
                  className={`rounded px-2.5 py-1 font-semibold transition ${
                    chartMetric === 'visits'
                      ? 'bg-white text-[#111815] shadow-2xs'
                      : 'text-[#6B7872] hover:text-[#111815]'
                  }`}
                >
                  Kunjungan Materi
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('tests')}
                  className={`rounded px-2.5 py-1 font-semibold transition ${
                    chartMetric === 'tests'
                      ? 'bg-white text-[#111815] shadow-2xs'
                      : 'text-[#6B7872] hover:text-[#111815]'
                  }`}
                >
                  Submit XL-Test
                </button>
              </div>
            </div>

            <div className="mt-4 w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="h-48 w-full min-w-[460px]"
                role="img"
                aria-label="Grafik aktivitas mingguan"
              >
                <defs>
                  <linearGradient id="adminAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16804a" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#16804a" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Y-gridlines */}
                {yTicks.map((tick) => {
                  const y = padT + plotH - (tick / maxVal) * plotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="#EAECEB"
                        strokeDasharray={tick === 0 ? undefined : '3 3'}
                      />
                      <text
                        x={padL - 8}
                        y={y + 3.5}
                        textAnchor="end"
                        className="fill-[#839089] text-[10px]"
                        style={{ fontFamily: 'JetBrains Mono, monospace' }}
                      >
                        {tick >= 1000 ? `${(tick / 1000).toFixed(1)}k` : tick}
                      </text>
                    </g>
                  );
                })}

                {/* Area & Stroke */}
                <path d={areaPath} fill="url(#adminAreaGrad)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#16804a"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Active vertical crosshair */}
                <line
                  x1={activePoint.x}
                  y1={padT}
                  x2={activePoint.x}
                  y2={padT + plotH}
                  stroke="#16804a"
                  strokeOpacity="0.3"
                  strokeDasharray="2 2"
                />

                {/* Interactive Data Points */}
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
                        r={isActive ? 4.5 : 3}
                        fill={isActive ? '#16804a' : '#FFFFFF'}
                        stroke="#16804a"
                        strokeWidth="2"
                      />
                      <text
                        x={p.x}
                        y={chartH - 8}
                        textAnchor="middle"
                        className={`text-[10.5px] ${
                          isActive ? 'fill-[#111815] font-bold' : 'fill-[#7A8680]'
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

          {/* Spreadsheet-Native Activity Ledger */}
          <div>
            <div className="flex items-center justify-between px-5 py-3.5 sm:px-7">
              <h3 className="text-[13.5px] font-bold text-[#111815]">
                {recentXlHistory.length > 0
                  ? 'Log Pengecekan XL-Test Terbaru'
                  : 'Item Aktif & Formula Unggulan'}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('xl-test')}
                className="admin-mono text-[11px] font-semibold text-[#16804a] hover:underline"
              >
                BUKA BANK SOAL →
              </button>
            </div>

            <div className="overflow-x-auto border-t border-[#E4E7E5]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="admin-mono border-b border-[#E4E7E5] bg-[#FAFBFB] text-[10.5px] text-[#7A8680]">
                    <th className="w-10 border-r border-[#E4E7E5] px-3 py-2 text-center font-medium">
                      #
                    </th>
                    <th className="border-r border-[#E4E7E5] px-3.5 py-2 font-semibold">
                      A · KODE
                    </th>
                    <th className="border-r border-[#E4E7E5] px-3.5 py-2 font-semibold">
                      B · MATERI / RUMUS
                    </th>
                    <th className="border-r border-[#E4E7E5] px-3.5 py-2 font-semibold">
                      C · STATUS
                    </th>
                    <th className="px-3.5 py-2 text-right font-semibold">D · TAUTAN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFEF]">
                  {ledgerRows.map((row, idx) => (
                    <tr key={`${row.code}-${idx}`} className="transition-colors hover:bg-[#FAFBFB]">
                      <td className="admin-mono border-r border-[#ECEFEF] bg-[#FAFBFB] px-3 py-2.5 text-center text-[11px] text-[#8A9690]">
                        {idx + 1}
                      </td>
                      <td className="admin-mono border-r border-[#ECEFEF] px-3.5 py-2.5 font-semibold text-[#16804a]">
                        <div>{row.code}</div>
                        <div className="text-[9.5px] text-[#8A9690]">{row.type}</div>
                      </td>
                      <td className="border-r border-[#ECEFEF] px-3.5 py-2.5">
                        <div className="font-semibold text-[#111815]">{row.title}</div>
                        <div className="admin-mono mt-0.5 max-w-xs truncate text-[11px] text-[#6B7872]">
                          {row.detail}
                        </div>
                      </td>
                      <td className="admin-mono border-r border-[#ECEFEF] px-3.5 py-2.5 font-semibold text-[#111815]">
                        <span>{row.metric}</span>
                        <span className="ml-1.5 text-[10px] font-normal text-[#8A9690]">
                          · {row.time}
                        </span>
                      </td>
                      <td className="px-3.5 py-2.5 text-right">
                        <Link
                          to={row.to}
                          className="inline-flex items-center gap-0.5 font-semibold text-[#111815] hover:text-[#16804a]"
                        >
                          Buka <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Inbox Triage & Catalog Distribution */}
        <div className="divide-y divide-[#E4E7E5] lg:col-span-4">
          {/* Support Triage Queue */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-[13.5px] font-bold text-[#111815]">Antrean Inbox</h3>
                {unreadTickets > 0 && (
                  <span className="admin-mono rounded bg-[#111815] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {unreadTickets} BARU
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('inbox')}
                className="admin-mono text-[11px] font-semibold text-[#16804a] hover:underline"
              >
                SEMUA ({state.tickets.length})
              </button>
            </div>

            <ul className="mt-4 divide-y divide-[#ECEFEF] border-y border-[#ECEFEF]">
              {state.tickets.slice(0, 3).map((t) => (
                <li key={t.id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs font-bold text-[#111815]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          t.status === 'Baru'
                            ? 'bg-rose-600'
                            : t.status === 'Diproses'
                            ? 'bg-amber-500'
                            : 'bg-[#16804a]'
                        }`}
                      />
                      <span className="truncate">{t.name}</span>
                    </span>
                    <span className="admin-mono shrink-0 text-[10px] text-[#839089]">{t.id}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5A6560]">
                    {t.message}
                  </p>
                  <div className="admin-mono mt-1.5 flex items-center justify-between text-[10px] text-[#839089]">
                    <span>{t.source.toUpperCase()} · {t.status.toUpperCase()}</span>
                    <span>{t.createdAt}</span>
                  </div>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onNavigate('inbox')}
              className="mt-4 w-full rounded-md border border-[#D4DBD7] bg-[#FAFBFB] py-2 text-xs font-semibold text-[#111815] transition hover:border-[#16804a] hover:text-[#16804a]"
            >
              Kelola &amp; Balas Pesan →
            </button>
          </div>

          {/* Catalog Price Ratio & Top Items */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-[13.5px] font-bold text-[#111815]">Katalog Produk</h3>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="admin-mono text-[11px] font-semibold text-[#16804a] hover:underline"
              >
                KELOLA →
              </button>
            </div>

            {/* Clean Ratio Bar */}
            <div className="mt-3 flex h-2 w-full overflow-hidden rounded-xs bg-[#ECEFEF]">
              <div
                style={{
                  width: `${Math.round((freeProducts / Math.max(1, state.products.length)) * 100)}%`,
                }}
                className="bg-[#16804a]"
              />
              <div className="flex-1 bg-[#111815]" />
            </div>
            <div className="admin-mono mt-1.5 flex justify-between text-[10.5px] text-[#6B7872]">
              <span>GRATIS ({freeProducts})</span>
              <span>BERBAYAR ({state.products.length - freeProducts})</span>
            </div>

            <ul className="mt-4 divide-y divide-[#ECEFEF] border-t border-[#ECEFEF]">
              {state.products.slice(0, 4).map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-[#111815]">{p.title}</div>
                    <div className="admin-mono text-[10px] text-[#839089]">{p.category}</div>
                  </div>
                  <span
                    className={`admin-mono shrink-0 text-[11.5px] font-bold ${
                      p.isFree ? 'text-[#16804a]' : 'text-[#111815]'
                    }`}
                  >
                    {p.price}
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
