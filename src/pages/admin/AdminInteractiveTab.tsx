import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, ArrowUpRight, X, Check, RotateCcw } from 'lucide-react';
import { useCms, type CmsPatternPuzzle } from '../../store/cmsStore';
import type { MiniTaskItem } from '../../data/practice';

const GRID_COORDS = [1, 2, 3, 4, 5, 6];

function generateCellsByFormula(
  kind: 'checkerboard' | 'diagonal' | 'frame' | 'upper-triangle' | 'stripe-row' | 'clear'
): string[] {
  const cells: string[] = [];
  for (const r of GRID_COORDS) {
    for (const c of GRID_COORDS) {
      let active = false;
      if (kind === 'checkerboard') active = (r + c) % 2 === 0;
      else if (kind === 'diagonal') active = r === c || r + c === 7;
      else if (kind === 'frame') active = r === 1 || r === 6 || c === 1 || c === 6;
      else if (kind === 'upper-triangle') active = r <= c;
      else if (kind === 'stripe-row') active = r % 2 === 1;
      if (active) cells.push(`${r}-${c}`);
    }
  }
  return cells;
}

export function AdminInteractiveTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const {
    state,
    upsertMiniTask,
    deleteMiniTask,
    upsertPatternPuzzle,
    deletePatternPuzzle,
  } = useCms();

  const [subTab, setSubTab] = useState<'minitask' | 'pattern'>('minitask');
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');

  // Mini-Task Modal State
  const [mtModalOpen, setMtModalOpen] = useState(false);
  const [editingMtId, setEditingMtId] = useState<string | undefined>(undefined);
  const [mtCode, setMtCode] = useState('');
  const [mtTopic, setMtTopic] = useState('Fungsi Text');
  const [mtTitle, setMtTitle] = useState('');
  const [mtDuration, setMtDuration] = useState('2 menit');
  const [mtPrompt, setMtPrompt] = useState('');
  const [mtSampleData, setMtSampleData] = useState('');
  const [mtOptions, setMtOptions] = useState<string[]>(['', '', '', '']);
  const [mtCorrectIndex, setMtCorrectIndex] = useState(0);
  const [mtExplanation, setMtExplanation] = useState('');

  // Pattern Modal State
  const [patModalOpen, setPatModalOpen] = useState(false);
  const [editingPatId, setEditingPatId] = useState<string | undefined>(undefined);
  const [patCode, setPatCode] = useState('');
  const [patTitle, setPatTitle] = useState('');
  const [patDifficulty, setPatDifficulty] = useState<CmsPatternPuzzle['difficulty']>('Pemula');
  const [patDesc, setPatDesc] = useState('');
  const [patFormula, setPatFormula] = useState('');
  const [patSecret, setPatSecret] = useState('');
  const [patTargetCells, setPatTargetCells] = useState<string[]>([]);

  const topics = useMemo(() => {
    return Array.from(new Set(state.miniTasks.map((t) => t.topic)));
  }, [state.miniTasks]);

  const filteredMiniTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.miniTasks.filter((t) => {
      const matchTopic = topicFilter === 'all' || t.topic === topicFilter;
      const matchQ =
        !q ||
        t.code.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.topic.toLowerCase().includes(q) ||
        t.prompt.toLowerCase().includes(q);
      return matchTopic && matchQ;
    });
  }, [state.miniTasks, search, topicFilter]);

  const filteredPatterns = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.patternPuzzles.filter(
      (p) =>
        !q ||
        p.code.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.secretKey.toLowerCase().includes(q) ||
        p.difficulty.toLowerCase().includes(q)
    );
  }, [state.patternPuzzles, search]);

  const openNewMiniTask = () => {
    setEditingMtId(undefined);
    setMtCode(`MT-${String(state.miniTasks.length + 1).padStart(2, '0')}`);
    setMtTopic('Fungsi Logika');
    setMtTitle('');
    setMtDuration('2 menit');
    setMtPrompt('');
    setMtSampleData('A2 = "FIN-2026-001"');
    setMtOptions(['=LEFT(A2, 3)', '=RIGHT(A2, 3)', '=MID(A2, 1, 3)', '=LEN(A2)']);
    setMtCorrectIndex(0);
    setMtExplanation('');
    setMtModalOpen(true);
  };

  const openEditMiniTask = (t: MiniTaskItem) => {
    setEditingMtId(t.id);
    setMtCode(t.code);
    setMtTopic(t.topic);
    setMtTitle(t.title);
    setMtDuration(t.duration);
    setMtPrompt(t.prompt);
    setMtSampleData(t.sampleData);
    const padded = [...t.options];
    while (padded.length < 4) padded.push('');
    setMtOptions(padded.slice(0, 4));
    setMtCorrectIndex(t.correctIndex);
    setMtExplanation(t.explanation);
    setMtModalOpen(true);
  };

  const handleSaveMiniTask = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanOptions = mtOptions.map((o) => o.trim()).filter(Boolean);
    if (cleanOptions.length < 2) return;
    const safeCorrect = Math.min(mtCorrectIndex, cleanOptions.length - 1);
    const cleanCode = mtCode.trim().toUpperCase();
    const payload: MiniTaskItem = {
      id: editingMtId ?? cleanCode.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      code: cleanCode,
      topic: mtTopic.trim() || 'Umum',
      title: mtTitle.trim(),
      duration: mtDuration.trim() || '2 menit',
      prompt: mtPrompt.trim(),
      sampleData: mtSampleData.trim(),
      options: cleanOptions,
      correctIndex: safeCorrect,
      explanation: mtExplanation.trim(),
    };
    upsertMiniTask(payload, editingMtId);
    setMtModalOpen(false);
    onNotify(
      editingMtId
        ? `Mini-Task ${payload.code} diperbarui.`
        : `Mini-Task ${payload.code} dipublikasikan.`
    );
  };

  const openNewPattern = () => {
    const nextNum = String(state.patternPuzzles.length + 1).padStart(2, '0');
    setEditingPatId(undefined);
    setPatCode(`PAT-${nextNum}`);
    setPatTitle('');
    setPatDifficulty('Pemula');
    setPatDesc('');
    setPatFormula('=MOD(ROW()+COLUMN(),2)=0');
    setPatSecret(`BE-PAT-${nextNum}-2026`);
    setPatTargetCells(generateCellsByFormula('checkerboard'));
    setPatModalOpen(true);
  };

  const openEditPattern = (p: CmsPatternPuzzle) => {
    setEditingPatId(p.id);
    setPatCode(p.code);
    setPatTitle(p.title);
    setPatDifficulty(p.difficulty);
    setPatDesc(p.description);
    setPatFormula(p.exampleFormula);
    setPatSecret(p.secretKey);
    setPatTargetCells([...p.targetCells]);
    setPatModalOpen(true);
  };

  const toggleGridCell = (r: number, c: number) => {
    const key = `${r}-${c}`;
    setPatTargetCells((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleSavePattern = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = state.patternPuzzles.find((p) => p.id === editingPatId);
    const cleanCode = patCode.trim().toUpperCase();
    const cleanFormula = patFormula.trim() || '=MOD(ROW()+COLUMN(),2)=0';
    const labelNoEq = cleanFormula.replace(/^=/, '');

    const payload: CmsPatternPuzzle = {
      id: editingPatId ?? `${cleanCode.toLowerCase()}-${Date.now().toString().slice(-4)}`,
      code: cleanCode,
      title: patTitle.trim(),
      difficulty: patDifficulty,
      description: patDesc.trim(),
      gridSize: 6,
      targetCells: patTargetCells,
      exampleFormula: cleanFormula,
      secretKey: patSecret.trim().toUpperCase(),
      presets: [
        {
          label: labelNoEq,
          formula: cleanFormula,
          cells: patTargetCells,
        },
        ...(existing?.presets.filter((pr) => pr.formula !== cleanFormula).slice(0, 2) ?? [
          {
            label: 'ROW()=COLUMN()',
            formula: '=ROW()=COLUMN()',
            cells: GRID_COORDS.map((i) => `${i}-${i}`),
          },
          {
            label: 'MOD(ROW(),2)=1',
            formula: '=MOD(ROW(),2)=1',
            cells: generateCellsByFormula('stripe-row'),
          },
        ]),
      ],
    };

    upsertPatternPuzzle(payload, editingPatId);
    setPatModalOpen(false);
    onNotify(
      editingPatId
        ? `Pattern ${payload.code} diperbarui.`
        : `Pattern Challenge ${payload.code} dipublikasikan.`
    );
  };

  return (
    <div className="space-y-5">
      {/* Toolbar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
          <button
            type="button"
            onClick={() => {
              setSubTab('minitask');
              setSearch('');
            }}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'minitask' ? 'bg-[#0D9488] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Mini-Task Quiz{' '}
            <span className="admin-mono ml-1 text-[10.5px]">({state.miniTasks.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab('pattern');
              setSearch('');
            }}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'pattern' ? 'bg-[#0D9488] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pattern Challenge{' '}
            <span className="admin-mono ml-1 text-[10.5px]">({state.patternPuzzles.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={subTab === 'minitask' ? '/mini-task' : '/pattern-challenge'}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#0D9488] hover:text-[#0D9488]"
          >
            Buka Live <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={subTab === 'minitask' ? openNewMiniTask : openNewPattern}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-teal-700"
          >
            <Plus className="h-3.5 w-3.5" />
            {subTab === 'minitask' ? 'Tambah Mini-Task' : 'Buat Pattern Baru'}
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#839089]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              subTab === 'minitask'
                ? 'Cari kode, judul, atau topik Mini-Task...'
                : 'Cari kode pattern, judul, atau SecretKey...'
            }
            className="w-full rounded-md border border-[#D4DBD7] bg-white py-2 pl-9 pr-3 text-xs text-[#111815] focus:border-[#16804a] focus:outline-none"
          />
        </div>
        {subTab === 'minitask' && (
          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs font-medium text-[#111815] focus:border-[#16804a] focus:outline-none"
          >
            <option value="all">Semua Topik ({topics.length})</option>
            {topics.map((tp) => (
              <option key={tp} value={tp}>
                {tp}
              </option>
            ))}
          </select>
        )}
      </div>

      {subTab === 'minitask' ? (
        <div className="overflow-hidden rounded-md border border-[#E4E7E5]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="admin-mono border-b border-[#E4E7E5] bg-[#FAFBFB] text-[10.5px] text-[#7A8680]">
                  <th className="w-10 border-r border-[#E4E7E5] px-3 py-2.5 text-center">#</th>
                  <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">A · KODE</th>
                  <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                    B · SOAL &amp; TOPIK
                  </th>
                  <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                    C · KUNCI JAWABAN
                  </th>
                  <th className="px-4 py-2.5 text-right font-semibold">D · AKSI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEFEF]">
                {filteredMiniTasks.map((t, i) => (
                  <tr key={t.id} className="hover:bg-[#FAFBFB]">
                    <td className="admin-mono border-r border-[#ECEFEF] bg-[#FAFBFB] px-3 py-3 text-center text-[11px] text-[#8A9690]">
                      {i + 1}
                    </td>
                    <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3">
                      <div className="font-bold text-[#16804a]">{t.code}</div>
                      <div className="text-[10px] text-[#839089]">{t.duration}</div>
                    </td>
                    <td className="border-r border-[#ECEFEF] px-4 py-3">
                      <div className="font-semibold text-[#111815]">{t.title}</div>
                      <div className="mt-0.5 text-[11px] text-[#5A6560]">
                        <span className="admin-mono mr-1.5 rounded border border-[#E4E7E5] bg-[#FAFBFB] px-1.5 py-0.5 text-[10px] font-semibold text-[#2E3833]">
                          {t.topic}
                        </span>
                        {t.prompt}
                      </div>
                    </td>
                    <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3 text-[11px] text-[#16804a]">
                      {t.options[t.correctIndex] ?? '-'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditMiniTask(t)}
                          className="rounded p-1.5 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                          title="Edit Mini-Task"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteMiniTask(t.id);
                            onNotify(`Mini-Task ${t.code} dihapus.`);
                          }}
                          className="rounded p-1.5 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                          title="Hapus Mini-Task"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredMiniTasks.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-xs text-[#7A8680]">
                      Tidak ada Mini-Task yang cocok dengan filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 border-l border-t border-[#E4E7E5] md:grid-cols-2 xl:grid-cols-3">
          {filteredPatterns.map((p) => {
            const activeSet = new Set(p.targetCells);
            return (
              <div
                key={p.id}
                className="flex flex-col justify-between border-b border-r border-[#E4E7E5] bg-white p-5 transition hover:bg-[#FAFBFB]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="admin-mono text-[11px] font-bold text-[#16804a]">{p.code}</span>
                    <span className="admin-mono rounded border border-[#D4DBD7] bg-[#FAFBFB] px-2 py-0.5 text-[10px] font-semibold text-[#2E3833]">
                      {p.difficulty.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-[#111815]">{p.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5A6560]">
                    {p.description}
                  </p>

                  {/* Mini 6x6 Visual Preview */}
                  <div className="mt-3.5 flex items-start gap-4">
                    <div className="grid w-24 shrink-0 grid-cols-6 gap-0.5 rounded border border-[#E4E7E5] bg-[#FAFBFB] p-1">
                      {GRID_COORDS.map((r) =>
                        GRID_COORDS.map((c) => (
                          <span
                            key={`${r}-${c}`}
                            className={`aspect-square rounded-[2px] ${
                              activeSet.has(`${r}-${c}`) ? 'bg-[#16804a]' : 'bg-[#E4E7E5]'
                            }`}
                          />
                        ))
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div>
                        <div className="admin-mono text-[9.5px] uppercase text-[#839089]">
                          SECRET KEY
                        </div>
                        <div className="admin-mono truncate text-[11px] font-bold text-[#111815]">
                          {p.secretKey}
                        </div>
                      </div>
                      <div>
                        <div className="admin-mono text-[9.5px] uppercase text-[#839089]">
                          CONTOH FORMULA
                        </div>
                        <code className="admin-mono block truncate text-[10.5px] text-[#16804a]">
                          {p.exampleFormula}
                        </code>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#ECEFEF] pt-3 text-xs">
                  <span className="admin-mono text-[10.5px] text-[#7A8680]">
                    {p.targetCells.length}/36 SEL AKTIF
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditPattern(p)}
                      className="rounded p-1 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                      title="Edit Pattern Grid"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deletePatternPuzzle(p.id);
                        onNotify(`Pattern ${p.code} dihapus.`);
                      }}
                      className="rounded p-1 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                      title="Hapus Pattern"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {filteredPatterns.length === 0 && (
            <div className="col-span-full border-b border-r border-[#E4E7E5] p-8 text-center text-xs text-[#7A8680]">
              Tidak ada Pattern Challenge yang cocok.
            </div>
          )}
        </div>
      )}

      {/* Mini-Task Editor Modal */}
      {mtModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onClick={() => setMtModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#D4DBD7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-[#E4E7E5] bg-[#FAFBFB] px-5 py-3.5">
              <h3 className="text-sm font-bold text-[#111815]">
                {editingMtId ? `Edit Mini-Task ${mtCode}` : 'Buat Soal Mini-Task Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setMtModalOpen(false)}
                className="rounded p-1 text-[#6B7872] hover:bg-[#ECEFEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveMiniTask} className="space-y-3.5 p-5">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Kode</label>
                  <input
                    required
                    type="text"
                    value={mtCode}
                    onChange={(e) => setMtCode(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Topik</label>
                  <input
                    required
                    type="text"
                    value={mtTopic}
                    onChange={(e) => setMtTopic(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Durasi</label>
                  <input
                    type="text"
                    value={mtDuration}
                    onChange={(e) => setMtDuration(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Judul Soal</label>
                <input
                  required
                  type="text"
                  value={mtTitle}
                  onChange={(e) => setMtTitle(e.target.value)}
                  placeholder="Contoh: Ambil 3 Huruf Pertama Kode Divisi"
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Pertanyaan</label>
                <textarea
                  required
                  rows={2}
                  value={mtPrompt}
                  onChange={(e) => setMtPrompt(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Data Contoh</label>
                <input
                  required
                  type="text"
                  value={mtSampleData}
                  onChange={(e) => setMtSampleData(e.target.value)}
                  className="admin-mono mt-1 w-full rounded-md border border-[#115b4a] bg-[#115b4a] px-3 py-2 text-xs text-[#def5e1]"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#2E3833]">
                  Opsi Jawaban (klik radio untuk menandai jawaban benar)
                </label>
                {mtOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMtCorrectIndex(idx)}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border text-xs font-bold ${
                        mtCorrectIndex === idx
                          ? 'border-[#16804a] bg-[#16804a] text-white'
                          : 'border-[#D4DBD7] bg-[#FAFBFB] text-[#7A8680]'
                      }`}
                      title="Tandai sebagai kunci jawaban"
                    >
                      {mtCorrectIndex === idx ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        String.fromCharCode(65 + idx)
                      )}
                    </button>
                    <input
                      required={idx < 2}
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next = [...mtOptions];
                        next[idx] = e.target.value;
                        setMtOptions(next);
                      }}
                      placeholder={`Opsi ${String.fromCharCode(65 + idx)} (misal: =LEFT(A2, 3))`}
                      className="admin-mono flex-1 rounded-md border border-[#D4DBD7] px-3 py-1.5 text-xs focus:border-[#16804a] focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Pembahasan</label>
                <textarea
                  required
                  rows={2}
                  value={mtExplanation}
                  onChange={(e) => setMtExplanation(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-[#ECEFEF] pt-3">
                <button
                  type="button"
                  onClick={() => setMtModalOpen(false)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan Mini-Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pattern Challenge Visual Grid Editor Modal */}
      {patModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onClick={() => setPatModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#D4DBD7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-[#E4E7E5] bg-[#FAFBFB] px-5 py-3.5">
              <h3 className="text-sm font-bold text-[#111815]">
                {editingPatId ? `Edit Pattern ${patCode}` : 'Visual Pattern Challenge Designer'}
              </h3>
              <button
                type="button"
                onClick={() => setPatModalOpen(false)}
                className="rounded p-1 text-[#6B7872] hover:bg-[#ECEFEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSavePattern} className="grid grid-cols-1 gap-5 p-5 md:grid-cols-12">
              <div className="space-y-3 md:col-span-7">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#2E3833]">Kode Pattern</label>
                    <input
                      required
                      type="text"
                      value={patCode}
                      onChange={(e) => setPatCode(e.target.value)}
                      className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#2E3833]">Kesulitan</label>
                    <select
                      value={patDifficulty}
                      onChange={(e) =>
                        setPatDifficulty(e.target.value as CmsPatternPuzzle['difficulty'])
                      }
                      className="mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs"
                    >
                      <option value="Pemula">Pemula</option>
                      <option value="Menengah">Menengah</option>
                      <option value="Lanjutan">Lanjutan</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Judul Tantangan</label>
                  <input
                    required
                    type="text"
                    value={patTitle}
                    onChange={(e) => setPatTitle(e.target.value)}
                    placeholder="Contoh: Segitiga Siku-Siku Atas"
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Deskripsi</label>
                  <textarea
                    required
                    rows={2}
                    value={patDesc}
                    onChange={(e) => setPatDesc(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">
                    Contoh Rumus Conditional Formatting
                  </label>
                  <input
                    required
                    type="text"
                    value={patFormula}
                    onChange={(e) => setPatFormula(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#115b4a] bg-[#115b4a] px-3 py-2 text-xs text-[#def5e1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">SecretKey</label>
                  <input
                    required
                    type="text"
                    value={patSecret}
                    onChange={(e) => setPatSecret(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs uppercase"
                  />
                </div>
              </div>

              {/* Right: Interactive 6x6 Grid Painter */}
              <div className="flex flex-col justify-between rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-4 md:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="admin-mono text-[10.5px] font-bold uppercase text-[#16804a]">
                      GRID 6×6 ({patTargetCells.length} SEL)
                    </span>
                    <button
                      type="button"
                      onClick={() => setPatTargetCells([])}
                      className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#6B7872] hover:text-[#111815]"
                    >
                      <RotateCcw className="h-3 w-3" /> Clear
                    </button>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#6B7872]">
                    Klik sel untuk mewarnai pola target atau gunakan template cepat:
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {[
                      { label: 'Catur', k: 'checkerboard' as const, f: '=MOD(ROW()+COLUMN(),2)=0' },
                      { label: 'Silang X', k: 'diagonal' as const, f: '=OR(ROW()=COLUMN(),ROW()+COLUMN()=7)' },
                      { label: 'Bingkai', k: 'frame' as const, f: '=OR(ROW()=1,ROW()=6,COLUMN()=1,COLUMN()=6)' },
                      { label: 'Segitiga', k: 'upper-triangle' as const, f: '=ROW()<=COLUMN()' },
                    ].map((tpl) => (
                      <button
                        key={tpl.k}
                        type="button"
                        onClick={() => {
                          setPatTargetCells(generateCellsByFormula(tpl.k));
                          setPatFormula(tpl.f);
                        }}
                        className="rounded border border-[#D4DBD7] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#2E3833] hover:border-[#16804a] hover:text-[#16804a]"
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 grid grid-cols-6 gap-1 rounded border border-[#E4E7E5] bg-white p-2">
                    {GRID_COORDS.map((r) =>
                      GRID_COORDS.map((c) => {
                        const key = `${r}-${c}`;
                        const active = patTargetCells.includes(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleGridCell(r, c)}
                            className={`admin-mono aspect-square rounded-[3px] border text-[9px] font-semibold transition ${
                              active
                                ? 'border-[#16804a] bg-[#16804a] text-white'
                                : 'border-[#E4E7E5] bg-[#FAFBFB] text-[#9AA6A0] hover:border-[#16804a]'
                            }`}
                          >
                            {String.fromCharCode(64 + c)}
                            {r}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="mt-4 flex justify-end gap-2 border-t border-[#E4E7E5] pt-3">
                  <button
                    type="button"
                    onClick={() => setPatModalOpen(false)}
                    className="rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs font-semibold text-[#4A5550]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={patTargetCells.length === 0}
                    className="rounded-md bg-[#111815] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#16804a] disabled:opacity-40"
                  >
                    Simpan Pattern
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
