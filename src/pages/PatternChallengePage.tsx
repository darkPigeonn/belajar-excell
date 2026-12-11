import { useState } from 'react';
import { CheckCircle2, KeyRound, Sparkles, RotateCcw } from 'lucide-react';
import { SaasHeader } from '../components/SaasHeader';
import { useCms } from '../store/cmsStore';

export function PatternChallengePage() {
  const { state } = useCms();
  const puzzles = state.patternPuzzles;
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const safeIdx = puzzles.length > 0 ? puzzleIdx % puzzles.length : 0;
  const puzzle = puzzles[safeIdx];

  const [selectedCells, setSelectedCells] = useState<Set<string>>(new Set());
  const [activeFormula, setActiveFormula] = useState<string>('');
  const [secretInput, setSecretInput] = useState<string>('');
  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

  if (!puzzle) {
    return (
      <div className="min-h-screen bg-[#f5fbf7] text-[#173e32]">
        <SaasHeader badgeText="PC" brandTitle="Pattern Challenge" />
        <div className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-slate-500">
          Belum ada Pattern Challenge aktif.
        </div>
      </div>
    );
  }

  const coords = Array.from({ length: puzzle.gridSize }, (_, i) => i + 1);
  const targetSet = new Set(puzzle.targetCells);

  const isTargetMatch = (() => {
    for (const r of coords) {
      for (const c of coords) {
        const key = `${r}-${c}`;
        if (selectedCells.has(key) !== targetSet.has(key)) return false;
      }
    }
    return true;
  })();

  const applyPreset = (formula: string, cells: string[]) => {
    setSelectedCells(new Set(cells));
    setActiveFormula(formula);
    setVerifyStatus('idle');
  };

  const toggleCell = (r: number, c: number) => {
    const key = `${r}-${c}`;
    const next = new Set(selectedCells);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setSelectedCells(next);
    setVerifyStatus('idle');
  };

  const switchPuzzle = (idx: number) => {
    setPuzzleIdx(idx);
    setSelectedCells(new Set());
    setActiveFormula('');
    setSecretInput('');
    setVerifyStatus('idle');
  };

  const handleVerifySecret = (e: React.FormEvent) => {
    e.preventDefault();
    if (secretInput.trim().toUpperCase() === puzzle.secretKey) {
      setVerifyStatus('valid');
    } else {
      setVerifyStatus('invalid');
    }
  };

  return (
    <div className="min-h-screen bg-[#f5fbf7] text-[#173e32]">
      <SaasHeader badgeText="PC" brandTitle="Pattern Challenge" />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e4f3ea] px-3.5 py-1 text-xs font-bold text-[#25816c]">
              <Sparkles className="h-3.5 w-3.5" />
              Conditional Formatting Playground
            </span>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-[#173e32] sm:text-4xl">
              Pattern Challenge
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#55695f]">
              Bentuk pola warna di grid Excel menggunakan rumus Conditional Formatting, dapatkan{' '}
              <strong>SecretKey</strong>, lalu verifikasi hasilnya!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {puzzles.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => switchPuzzle(idx)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  idx === safeIdx
                    ? 'bg-[#25816c] text-white shadow-xs'
                    : 'border border-[#cce3d3] bg-white text-[#173e32] hover:bg-[#eaf6ef]'
                }`}
              >
                {p.code}: {p.difficulty}
              </button>
            ))}
          </div>
        </div>

        {/* Main Playground */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Target Pattern */}
          <div className="rounded-2xl border border-[#cce3d3] bg-white p-6 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#25816c]">
              Target Pola · {puzzle.code}
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-[#173e32]">{puzzle.title}</h2>
            <p className="mt-1.5 text-sm text-[#5f7268]">{puzzle.description}</p>

            <div className="mt-5 grid grid-cols-6 gap-1.5 rounded-xl bg-[#f3f8f5] p-3">
              {coords.map((r) =>
                coords.map((c) => {
                  const active = targetSet.has(`${r}-${c}`);
                  return (
                    <div
                      key={`t-${r}-${c}`}
                      className={`aspect-square rounded-md border text-[10px] font-mono flex items-center justify-center ${
                        active
                          ? 'border-[#16804a] bg-[#217346] text-white font-bold'
                          : 'border-[#dce6df] bg-white text-slate-300'
                      }`}
                    >
                      {String.fromCharCode(64 + c)}
                      {r}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Interactive Grid + Formula Presets */}
          <div className="space-y-5 rounded-2xl border border-[#cce3d3] bg-white p-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#25816c]">
                  Area Latihan Interaktif
                </span>
                <p className="text-xs text-[#6a7a72]">
                  Uji rumus Conditional Formatting di bawah atau klik sel langsung untuk membentuk pola.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCells(new Set());
                  setActiveFormula('');
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {puzzle.presets.map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => applyPreset(pr.formula, pr.cells)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                    activeFormula === pr.formula
                      ? 'border-[#25816c] bg-[#e4f3ea] text-[#173e32]'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#25816c]'
                  }`}
                >
                  ={pr.label}
                </button>
              ))}
            </div>

            <div className="grid max-w-sm grid-cols-6 gap-1.5 rounded-xl bg-[#f3f8f5] p-3">
              {coords.map((r) =>
                coords.map((c) => {
                  const key = `${r}-${c}`;
                  const active = selectedCells.has(key);
                  return (
                    <button
                      key={`u-${key}`}
                      type="button"
                      onClick={() => toggleCell(r, c)}
                      className={`aspect-square rounded-md border font-mono text-[10px] transition ${
                        active
                          ? 'border-[#25816c] bg-[#30a67d] text-white font-bold shadow-2xs'
                          : 'border-[#dce6df] bg-white text-slate-400 hover:border-[#25816c]'
                      }`}
                    >
                      {String.fromCharCode(64 + c)}
                      {r}
                    </button>
                  );
                })
              )}
            </div>

            {/* SecretKey Unlock Banner */}
            {isTargetMatch && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#16804a]">
                  <CheckCircle2 className="h-5 w-5" />
                  Pola 100% Cocok! SecretKey kamu terbuka:
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <code className="rounded-lg bg-[#115b4a] px-3 py-1.5 font-mono text-sm font-bold text-[#def5e1]">
                    {puzzle.secretKey}
                  </code>
                  <button
                    type="button"
                    onClick={() => setSecretInput(puzzle.secretKey)}
                    className="text-xs font-bold text-[#16804a] underline"
                  >
                    Masukkan ke kolom verifikasi ↓
                  </button>
                </div>
              </div>
            )}

            {/* SecretKey Verification Form */}
            <form onSubmit={handleVerifySecret} className="border-t border-slate-100 pt-4">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#173e32]">
                <KeyRound className="h-3.5 w-3.5 text-[#25816c]" />
                Kirim SecretKey dari File Excel
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={secretInput}
                  onChange={(e) => setSecretInput(e.target.value)}
                  placeholder="Contoh: BE-PAT-CHKR-2026"
                  className="flex-1 rounded-xl border border-[#cce3d3] px-4 py-2.5 font-mono text-sm uppercase focus:border-[#25816c] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#25816c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#1e6c5a]"
                >
                  Cek SecretKey
                </button>
              </div>
              {verifyStatus === 'valid' && (
                <p className="mt-2 text-xs font-bold text-[#16804a]">
                  ✓ SecretKey valid! Tantangan {puzzle.code} berhasil diselesaikan.
                </p>
              )}
              {verifyStatus === 'invalid' && (
                <p className="mt-2 text-xs font-bold text-rose-600">
                  SecretKey belum sesuai. Pastikan pola warna pada grid cocok 100% terlebih dahulu.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
