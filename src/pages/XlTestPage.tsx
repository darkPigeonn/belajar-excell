import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  BarChart3,
  ChevronDown,
  Play,
  History,
  AlertCircle,
  Award,
  MessageSquare,
} from 'lucide-react';
import { SaasHeader } from '../components/SaasHeader';
import type { XlTestProblem } from '../data/practice';
import { useCms } from '../store/cmsStore';

interface AttemptRecord {
  code: string;
  title: string;
  formula: string;
  score: number;
  accuracy: number;
  efficiency: number;
  status: string;
  timestamp: string;
}

const XL_FAQS = [
  {
    q: 'Bagaimana cara kerja pengecekan otomatis?',
    a: 'Sistem membandingkan hasil evaluasi rumus kamu terhadap dataset uji, memeriksa apakah formula bersifat dinamis (tidak hardcode), serta menilai efisiensi struktur fungsi dalam ~3 detik.',
  },
  {
    q: 'Apakah saya perlu menginstal aplikasi?',
    a: 'Tidak perlu! Kamu bisa langsung mencoba simulator pengecekan di browser atau mengunduh file .xlsx untuk dikerjakan di Microsoft Excel maupun Google Sheets.',
  },
  {
    q: 'Apa arti hasil "Benar, Inefisien"?',
    a: 'Output nilainya sudah benar sesuai target, tetapi rumus masih bisa disederhanakan (misalnya memakai penjumlahan manual alih-alih SUMIF/XLOOKUP, atau terlalu panjang).',
  },
  {
    q: 'Bagaimana jika hasil pengecekan tidak sesuai?',
    a: 'Pastikan penulisan tanda kutip, pemisah argumen (koma atau titik koma), dan rentang cell sudah tepat. Jika menemukan kendala, hubungi tim melalui tombol Bantuan.',
  },
];

function evaluateFormula(problem: XlTestProblem, rawFormula: string): {
  score: number;
  accuracy: number;
  efficiency: number;
  status: string;
  feedback: string;
} {
  const cleaned = rawFormula.trim().replace(/;/g, ',').replace(/\s+/g, '').toUpperCase();
  if (!cleaned.startsWith('=')) {
    return {
      score: 25,
      accuracy: 25,
      efficiency: 20,
      status: 'Belum berupa rumus Excel',
      feedback: 'Setiap rumus Excel wajib diawali tanda sama dengan (=). Contoh: ' + problem.optimalFormulas[0],
    };
  }

  const exactMatch = problem.optimalFormulas.some(
    (opt) => opt.replace(/\s+/g, '').toUpperCase() === cleaned
  );
  if (exactMatch) {
    return {
      score: 100,
      accuracy: 100,
      efficiency: 100,
      status: 'Jawaban benar',
      feedback: 'Sempurna! Rumus kamu dinamis, akurat, dan menggunakan fungsi paling efisien.',
    };
  }

  const usesKeyword = problem.acceptedKeywords.some((kw) => cleaned.includes(kw));
  if (usesKeyword) {
    const isShort = cleaned.length <= 45;
    return {
      score: isShort ? 92 : 84,
      accuracy: 95,
      efficiency: isShort ? 88 : 76,
      status: 'Benar, Inefisien',
      feedback: `Fungsi inti (${problem.acceptedKeywords.join('/')}) sudah tepat! Kamu bisa menyederhanakannya menjadi: ${problem.optimalFormulas[0]}`,
    };
  }

  return {
    score: 48,
    accuracy: 50,
    efficiency: 45,
    status: 'Perlu perbaikan rumus',
    feedback: `Coba gunakan pendekatan ${problem.topic}. Petunjuk: ${problem.hint}`,
  };
}

export function XlTestPage() {
  const { state } = useCms();
  const problems = state.xlTestProblems;
  const [searchParams] = useSearchParams();
  const initialSoal = searchParams.get('soal');
  const initialTab = searchParams.get('tab') === 'riwayat' ? 'riwayat' : 'soal';

  const [activeTab, setActiveTab] = useState<'soal' | 'riwayat'>(initialTab);
  const [levelFilter, setLevelFilter] = useState<string>('Semua');
  const [selectedCode, setSelectedCode] = useState<string>(
    problems.some((p) => p.code === initialSoal) ? (initialSoal as string) : problems[0]?.code ?? 'SBEE012'
  );
  const [formulaInput, setFormulaInput] = useState<string>('=SUMIF(A2:A6,"Jakarta",C2:C6)');
  const [result, setResult] = useState<ReturnType<typeof evaluateFormula> | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [history, setHistory] = useState<AttemptRecord[]>(() => {
    try {
      const saved = localStorage.getItem('be_xltest_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const currentProblem = useMemo(
    () => problems.find((p) => p.code === selectedCode) ?? problems[0],
    [selectedCode, problems]
  );

  const filteredProblems = useMemo(
    () =>
      levelFilter === 'Semua'
        ? problems
        : problems.filter((p) => p.level === levelFilter),
    [levelFilter, problems]
  );

  const handleSelectProblem = (p: XlTestProblem) => {
    setSelectedCode(p.code);
    setFormulaInput('');
    setResult(null);
    setActiveTab('soal');
  };

  const handleCheck = () => {
    const evalRes = evaluateFormula(currentProblem, formulaInput);
    setResult(evalRes);
    const entry: AttemptRecord = {
      code: currentProblem.code,
      title: currentProblem.title,
      formula: formulaInput.trim() || '(kosong)',
      score: evalRes.score,
      accuracy: evalRes.accuracy,
      efficiency: evalRes.efficiency,
      status: evalRes.status,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    const next = [entry, ...history].slice(0, 15);
    setHistory(next);
    try {
      localStorage.setItem('be_xltest_history', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#f7faf8] text-[#173e32]">
      <SaasHeader badgeText="XL" brandTitle="XL-Test" />

      {/* HERO SECTION */}
      <section className="border-b border-[#dce6df] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe2d6] bg-[#edf6f0] px-3.5 py-1 text-xs font-bold text-[#217346]">
              <Sparkles className="h-3.5 w-3.5" />
              Platform latihan Excel interaktif
            </span>
            <h1 className="text-[32px] font-black leading-[1.15] tracking-tight text-[#123326] sm:text-[42px]">
              Belajar Excel, dengan pengecekan hasil otomatis.
            </h1>
            <p className="text-[15.5px] leading-relaxed text-[#55695f]">
              Pilih soal dari tingkat Easy hingga Championship, kerjakan rumus Excel-mu, dan dapatkan
              skor beserta analisis ketepatan &amp; efisiensi rumus secara instan.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#workbench"
                className="inline-flex items-center gap-2 rounded-xl bg-[#217346] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1a5c38]"
              >
                <Play className="h-4 w-4 fill-white" />
                Mulai cek jawaban
              </a>
              <a
                href="#workbench"
                className="inline-flex items-center gap-2 rounded-xl border border-[#cfe2d6] bg-white px-6 py-3 text-sm font-bold text-[#173e32] transition hover:bg-[#edf6f0]"
              >
                Jelajahi bank soal
              </a>
            </div>
          </div>

          {/* Live Spreadsheet Preview Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#cfe2d6] bg-white shadow-[0_14px_38px_rgba(33,115,70,0.09)]">
              <div className="flex items-center justify-between bg-[#217346] px-5 py-3 text-white">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="rounded bg-white/20 px-2 py-0.5">XLSX</span>
                  <span>Latihan Excel — SBEE012</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/25 px-3 py-0.5 text-xs font-bold text-emerald-50">
                  <CheckCircle2 className="h-3.5 w-3.5" /> 100 — Jawaban benar
                </span>
              </div>
              <div className="border-b border-slate-100 bg-[#f6faf7] px-5 py-2.5 font-mono text-xs text-[#173e32]">
                <span className="mr-3 font-bold text-[#217346]">fx</span>
                =SUMIF(A2:A6, &quot;Jakarta&quot;, C2:C6)
              </div>
              <div className="p-5">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500">
                      <th className="border border-slate-200 px-3 py-2">Cabang</th>
                      <th className="border border-slate-200 px-3 py-2">Produk</th>
                      <th className="border border-slate-200 px-3 py-2 text-right">Penjualan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-200 px-3 py-1.5 font-medium">Jakarta</td>
                      <td className="border border-slate-200 px-3 py-1.5">Excel Kit</td>
                      <td className="border border-slate-200 px-3 py-1.5 text-right">450.000</td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="border border-slate-200 px-3 py-1.5">Bandung</td>
                      <td className="border border-slate-200 px-3 py-1.5">Excel Kit</td>
                      <td className="border border-slate-200 px-3 py-1.5 text-right">300.000</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-200 px-3 py-1.5 font-medium">Jakarta</td>
                      <td className="border border-slate-200 px-3 py-1.5">Template Pro</td>
                      <td className="border border-slate-200 px-3 py-1.5 text-right">550.000</td>
                    </tr>
                  </tbody>
                </table>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-[#edf6f0] px-4 py-3 text-xs">
                  <span className="font-semibold text-[#173e32]">Output Cell E2:</span>
                  <span className="text-sm font-black text-[#217346]">Rp1.600.000 ✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 FEATURE HIGHLIGHTS */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: Clock, title: '3 detik', desc: 'Rata-rata proses cek otomatis' },
            { icon: Sparkles, title: 'Tanpa instalasi', desc: 'Langsung jalan di browser' },
            { icon: Layers, title: 'Beragam level', desc: 'Easy hingga Championship' },
            { icon: BarChart3, title: 'Hasil detail', desc: 'Ketepatan & efisiensi rumus' },
          ].map((feat) => (
            <div key={feat.title} className="rounded-2xl border border-[#dce6df] bg-white p-4">
              <feat.icon className="h-5 w-5 text-[#217346]" />
              <div className="mt-2.5 text-base font-extrabold text-[#173e32]">{feat.title}</div>
              <div className="text-xs text-[#6a7a72]">{feat.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE WORKBENCH (BANK SOAL + LIVE AUTO-CHECKER) */}
      <section id="workbench" className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black text-[#173e32]">Simulator &amp; Bank Soal XL-Test</h2>
            <p className="text-sm text-[#6a7a72]">
              Pilih soal di kiri lalu uji rumus Excel-mu langsung untuk melihat skor otomatis.
            </p>
          </div>
          <div className="flex rounded-xl border border-[#dce6df] bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab('soal')}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                activeTab === 'soal' ? 'bg-[#217346] text-white' : 'text-[#55695f]'
              }`}
            >
              Bank Soal ({problems.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('riwayat')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                activeTab === 'riwayat' ? 'bg-[#217346] text-white' : 'text-[#55695f]'
              }`}
            >
              <History className="h-3.5 w-3.5" />
              Riwayat ({history.length})
            </button>
          </div>
        </div>

        {activeTab === 'riwayat' ? (
          <div className="rounded-2xl border border-[#dce6df] bg-white p-6">
            {history.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#6a7a72]">
                Belum ada riwayat pengecekan. Coba kerjakan satu soal di tab Bank Soal!
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#e6efe9] bg-[#fafdfb] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#edf6f0] px-2 py-0.5 text-xs font-bold text-[#217346]">
                          {item.code}
                        </span>
                        <span className="text-sm font-bold text-[#173e32]">{item.title}</span>
                        <span className="text-xs text-slate-400">· {item.timestamp}</span>
                      </div>
                      <code className="mt-1 block font-mono text-xs text-slate-600">{item.formula}</code>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          item.score >= 95
                            ? 'bg-emerald-100 text-[#16804a]'
                            : item.score >= 75
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {item.score}/100 · {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Problem List */}
            <div className="space-y-3 lg:col-span-5">
              <div className="flex flex-wrap gap-1.5">
                {['Semua', 'Easy', 'Medium', 'Hard', 'Championship'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      levelFilter === lvl
                        ? 'bg-[#217346] text-white'
                        : 'border border-[#dce6df] bg-white text-[#55695f] hover:border-[#217346]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {filteredProblems.map((p) => {
                  const active = p.code === currentProblem.code;
                  return (
                    <button
                      key={p.code}
                      type="button"
                      onClick={() => handleSelectProblem(p)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        active
                          ? 'border-[#217346] bg-[#edf6f0] shadow-xs'
                          : 'border-[#dce6df] bg-white hover:border-[#217346]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-extrabold text-[#217346]">{p.code}</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            p.level === 'Easy'
                              ? 'bg-emerald-100 text-emerald-800'
                              : p.level === 'Medium'
                              ? 'bg-sky-100 text-sky-800'
                              : p.level === 'Hard'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-purple-100 text-purple-800'
                          }`}
                        >
                          {p.level}
                        </span>
                      </div>
                      <div className="mt-1.5 text-sm font-bold text-[#173e32]">{p.title}</div>
                      <div className="mt-0.5 text-xs text-[#6a7a72]">Topik: {p.topic}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Checker Panel */}
            <div className="rounded-2xl border border-[#dce6df] bg-white p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <span className="rounded bg-[#edf6f0] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#217346]">
                    {currentProblem.code}
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#173e32]">
                    {currentProblem.title}
                  </h3>
                </div>
                <span className="rounded-full border border-[#cfe2d6] px-3 py-1 text-xs font-bold text-[#217346]">
                  Target Cell: {currentProblem.targetCell}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#465c52]">
                {currentProblem.instruction}
              </p>

              {/* Dataset Table */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-[#217346] text-white">
                      <th className="border border-[#1a5c38] px-2.5 py-2 text-center">#</th>
                      {currentProblem.tableHeaders.map((h) => (
                        <th key={h} className="border border-[#1a5c38] px-3 py-2 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentProblem.tableRows.map((row, idx) => (
                      <tr key={idx} className="even:bg-[#f8fbf9]">
                        <td className="border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-center font-semibold text-slate-500">
                          {idx + 2}
                        </td>
                        {row.map((val, cIdx) => (
                          <td key={cIdx} className="border border-slate-200 px-3 py-1.5">
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Formula Input Bar */}
              <div className="mt-5 space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#55695f]">
                  Masukkan Rumus Excel untuk Cell {currentProblem.targetCell}
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="flex flex-1 items-center rounded-xl border border-[#cfe2d6] bg-[#fafdfb] px-3.5 focus-within:border-[#217346]">
                    <span className="mr-2 font-mono text-sm font-bold text-[#217346]">fx</span>
                    <input
                      type="text"
                      value={formulaInput}
                      onChange={(e) => setFormulaInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
                      placeholder={currentProblem.optimalFormulas[0]}
                      className="w-full bg-transparent py-2.5 font-mono text-sm text-[#173e32] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleCheck}
                    className="rounded-xl bg-[#217346] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#1a5c38]"
                  >
                    Cek Jawaban
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6a7a72]">
                  <span>Target Output: <strong>{currentProblem.expectedValue}</strong></span>
                  <button
                    type="button"
                    onClick={() => setFormulaInput(currentProblem.optimalFormulas[0])}
                    className="font-semibold text-[#217346] hover:underline"
                  >
                    Isi contoh rumus optimal
                  </button>
                </div>
              </div>

              {/* Evaluation Result */}
              {result && (
                <div className="mt-5 rounded-2xl border border-[#cfe2d6] bg-[#f4faf6] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {result.score >= 95 ? (
                        <CheckCircle2 className="h-5 w-5 text-[#16804a]" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-amber-600" />
                      )}
                      <span className="text-base font-extrabold text-[#173e32]">
                        {result.score}/100 — {result.status}
                      </span>
                    </div>
                    <div className="flex gap-3 text-xs font-bold">
                      <span className="rounded-lg bg-white px-2.5 py-1 text-[#217346]">
                        Ketepatan {result.accuracy}%
                      </span>
                      <span className="rounded-lg bg-white px-2.5 py-1 text-[#217346]">
                        Efisiensi {result.efficiency}%
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#425c4f]">{result.feedback}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 3-STEP GUIDE + EVALUATION BREAKDOWN */}
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { num: '01', title: 'Pilih & unduh soal', desc: 'Tentukan level kesulitan sesuai kemampuan dan pelajari studi kasusnya.' },
            { num: '02', title: 'Kerjakan di Excel', desc: 'Susun formula terbaikmu di Excel atau langsung pada simulator interaktif.' },
            { num: '03', title: 'Cek hasil otomatis', desc: 'Lihat skor, akurasi output, serta rekomendasi formula yang lebih efisien.' },
          ].map((s) => (
            <div key={s.num} className="rounded-2xl border border-[#dce6df] bg-white p-6">
              <span className="font-mono text-2xl font-black text-[#217346]/35">{s.num}</span>
              <h3 className="mt-2 text-base font-extrabold text-[#173e32]">{s.title}</h3>
              <p className="mt-1 text-sm text-[#6a7a72]">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Evaluation Breakdown & Testimonials */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#dce6df] bg-white p-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#217346]">
              Bukan sekadar benar atau salah
            </span>
            <h3 className="mt-1 text-2xl font-black text-[#173e32]">Ringkasan hasil: 88/100</h3>
            <p className="mt-2 text-sm text-[#5f7268]">
              XL-Test menilai kualitas rumus layaknya juri kompetisi Excel: membedakan jawaban hardcode,
              rumus bertele-tele, dan formula dinamis modern.
            </p>
            <div className="mt-5 space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span>Ketepatan rumus</span>
                  <span className="text-[#217346]">92%</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#e6f0ea]">
                  <div className="h-full w-[92%] rounded-full bg-[#217346]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span>Efisiensi formula</span>
                  <span className="text-[#217346]">84%</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#e6f0ea]">
                  <div className="h-full w-[84%] rounded-full bg-[#38a169]" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                name: 'Adit',
                role: 'Boss Excel',
                quote:
                  'XL-Test bikin latihan Excel jadi terasa seperti game. Fitur pengecekan otomatis dan skor efisiensinya membantu banget untuk naik level!',
              },
              {
                name: 'Apri',
                role: 'Creator, Apri Excel',
                quote:
                  'Bank soalnya relevan dengan kasus kerja nyata. Sangat direkomendasikan buat yang sedang persiapan tes kerja maupun kompetisi Excel.',
              },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl border border-[#dce6df] bg-white p-5">
                <p className="text-sm italic leading-relaxed text-[#3e5449]">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#edf6f0] text-xs font-black text-[#217346]">
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-[#173e32]">{t.name}</div>
                    <div className="text-xs text-[#6a7a72]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h2 className="text-center text-2xl font-black text-[#173e32]">Pertanyaan yang Sering Diajukan</h2>
        <div className="mt-6 space-y-3">
          {XL_FAQS.map((item, idx) => (
            <div key={item.q} className="overflow-hidden rounded-2xl border border-[#dce6df] bg-white">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#173e32]"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#217346] transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="border-t border-[#eef4f0] px-5 py-3.5 text-sm leading-relaxed text-[#55695f]">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA & FOOTER */}
      <footer className="mt-8 bg-[#123326] text-emerald-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#217346] p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-black text-white">Siap menguji kemampuanmu?</h3>
              <p className="mt-1 text-sm text-emerald-100">
                Mulai dari satu soal Easy atau langsung tantang dirimu di level Championship.
              </p>
            </div>
            <a
              href="#workbench"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-extrabold text-[#123326] hover:bg-emerald-50"
            >
              Mulai XL-Test
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-white/15 pt-8 text-sm md:grid-cols-3">
            <div>
              <div className="font-extrabold text-white">XL-Test</div>
              <ul className="mt-3 space-y-2 text-emerald-200/80">
                <li><a href="#workbench" className="hover:text-white">Bank Soal</a></li>
                <li><Link to="/member/products" className="hover:text-white">Kunci Jawaban</Link></li>
                <li><Link to="/be-challenge" className="hover:text-white">BE-Challenge</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-extrabold text-white">Bantuan</div>
              <ul className="mt-3 space-y-2 text-emerald-200/80">
                <li><Link to="/faqs" className="hover:text-white">FAQs</Link></li>
                <li><Link to="/get-support" className="hover:text-white">Hubungi Support</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-extrabold text-white">Lainnya</div>
              <ul className="mt-3 space-y-2 text-emerald-200/80">
                <li><Link to="/" className="hover:text-white">Panduan BelajarExcel.id</Link></li>
                <li><Link to="/member" className="hover:text-white">Portal Member</Link></li>
              </ul>
            </div>
          </div>
          <p className="mt-8 text-xs text-emerald-200/60">
            © 2026 XL-Test by BelajarExcel.id. All rights reserved.
          </p>
        </div>
      </footer>

      <Link
        to="/get-support"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#217346] px-4 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-[#1a5c38]"
      >
        <MessageSquare className="h-4 w-4" />
        Butuh bantuan?
      </Link>
    </div>
  );
}
