import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Zap, CheckCircle2, XCircle, Clock, History, ArrowRight } from 'lucide-react';
import { SaasHeader } from '../components/SaasHeader';
import { useCms } from '../store/cmsStore';

interface MiniHistory {
  code: string;
  title: string;
  correct: boolean;
  time: string;
}

export function MiniTaskPage() {
  const { state } = useCms();
  const tasks = state.miniTasks;
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<'latihan' | 'riwayat'>(
    searchParams.get('tab') === 'riwayat' ? 'riwayat' : 'latihan'
  );
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [history, setHistory] = useState<MiniHistory[]>(() => {
    try {
      const s = localStorage.getItem('be_minitask_history');
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  const safeIndex = tasks.length > 0 ? index % tasks.length : 0;
  const task = tasks[safeIndex];

  const handleAnswer = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    const isCorrect = optIdx === task.correctIndex;
    const entry: MiniHistory = {
      code: task.code,
      title: task.title,
      correct: isCorrect,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    const next = [entry, ...history].slice(0, 20);
    setHistory(next);
    try {
      localStorage.setItem('be_minitask_history', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const nextTask = () => {
    setPicked(null);
    setIndex((prev) => (tasks.length > 0 ? (prev + 1) % tasks.length : 0));
  };

  return (
    <div className="min-h-screen bg-[#f6f9fc] text-[#173e32]">
      <SaasHeader badgeText="MT" brandTitle="Mini-Task" />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf1f8] px-3.5 py-1 text-xs font-bold text-[#397eaa]">
              <Zap className="h-3.5 w-3.5" />
              Latihan Singkat &amp; Terarah
            </span>
            <h1 className="mt-2 text-3xl font-black text-[#173e32]">Mini-Task Excel</h1>
            <p className="mt-1 text-sm text-[#5c6d64]">
              Pahami satu konsep penting Excel setiap kali latihan hanya dalam 2 menit.
            </p>
          </div>
          <div className="flex rounded-xl border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setTab('latihan')}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold ${
                tab === 'latihan' ? 'bg-[#397eaa] text-white' : 'text-slate-600'
              }`}
            >
              Latihan ({tasks.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('riwayat')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-bold ${
                tab === 'riwayat' ? 'bg-[#397eaa] text-white' : 'text-slate-600'
              }`}
            >
              <History className="h-3.5 w-3.5" />
              Riwayat ({history.length})
            </button>
          </div>
        </div>

        {tab === 'riwayat' ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            {history.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                Belum ada riwayat Mini-Task. Mulai kerjakan latihan pertamamu!
              </p>
            ) : (
              <div className="space-y-2.5">
                {history.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-sm"
                  >
                    <div>
                      <span className="mr-2 font-mono text-xs font-bold text-[#397eaa]">{h.code}</span>
                      <span className="font-semibold text-[#173e32]">{h.title}</span>
                      <span className="ml-2 text-xs text-slate-400">· {h.time}</span>
                    </div>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                        h.correct ? 'bg-emerald-100 text-[#16804a]' : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {h.correct ? 'Benar' : 'Perlu Ulang'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : !task ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Belum ada soal Mini-Task tersedia.
          </div>
        ) : (
          <div className="space-y-5">
            {/* Task Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {tasks.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setIndex(i);
                    setPicked(null);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    i === safeIndex
                      ? 'bg-[#397eaa] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-[#397eaa]'
                  }`}
                >
                  {t.code} · {t.topic}
                </button>
              ))}
            </div>

            {/* Active Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#eaf1f8] px-3 py-0.5 text-xs font-bold text-[#397eaa]">
                  {task.code} · {task.topic}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                  <Clock className="h-3.5 w-3.5" /> {task.duration}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-extrabold text-[#173e32]">{task.title}</h2>
              <p className="mt-2 text-[15px] text-[#3d5248]">{task.prompt}</p>

              <div className="mt-4 rounded-xl bg-[#115b4a] px-4 py-3 font-mono text-xs text-[#def5e1]">
                Data contoh: {task.sampleData}
              </div>

              <div className="mt-5 space-y-2.5">
                {task.options.map((opt, optIdx) => {
                  const isSelected = picked === optIdx;
                  const isCorrect = optIdx === task.correctIndex;
                  let btnStyle = 'border-slate-200 bg-white hover:border-[#397eaa] hover:bg-[#f5faff]';
                  if (picked !== null) {
                    if (isCorrect) btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                    else if (isSelected) btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                    else btnStyle = 'border-slate-100 bg-slate-50 opacity-60';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswer(optIdx)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left font-mono text-sm font-semibold transition ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {picked !== null && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                      )}
                      {picked !== null && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-[#dce6df] bg-[#f7fbf8] p-4 sm:flex-row sm:items-center">
                  <div className="text-sm text-[#2d4a3c]">
                    <strong className="font-bold">Pembahasan: </strong>
                    {task.explanation}
                  </div>
                  <button
                    type="button"
                    onClick={nextTask}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#397eaa] px-5 py-2.5 text-xs font-bold text-white hover:brightness-95"
                  >
                    Soal Berikutnya <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
