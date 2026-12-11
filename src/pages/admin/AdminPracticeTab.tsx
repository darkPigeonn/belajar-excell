import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUpRight,
  X,
  Search,
  Check,
  XCircle,
  Minus,
} from 'lucide-react';
import { useCms } from '../../store/cmsStore';
import type { BeChallenge, XlTestProblem } from '../../data/practice';

export function AdminXlTestTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const { state, upsertXlTest, deleteXlTest } = useCms();
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'Semua' | XlTestProblem['level']>('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<string | undefined>(undefined);

  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<XlTestProblem['level']>('Easy');
  const [topic, setTopic] = useState('');
  const [instruction, setInstruction] = useState('');
  const [targetCell, setTargetCell] = useState('E2');
  const [expectedValue, setExpectedValue] = useState('');
  const [optimalFormulasText, setOptimalFormulasText] = useState('');
  const [keywords, setKeywords] = useState('');
  const [hint, setHint] = useState('');
  const [tableHeadersText, setTableHeadersText] = useState('');
  const [tableRowsText, setTableRowsText] = useState('');

  const filteredProblems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.xlTestProblems.filter((p) => {
      const matchLevel = levelFilter === 'Semua' || p.level === levelFilter;
      const matchQ =
        !q ||
        p.code.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.topic.toLowerCase().includes(q) ||
        p.optimalFormulas.some((f) => f.toLowerCase().includes(q));
      return matchLevel && matchQ;
    });
  }, [state.xlTestProblems, search, levelFilter]);

  const openNew = () => {
    setEditingCode(undefined);
    setCode(`SBEE0${state.xlTestProblems.length + 20}`);
    setTitle('');
    setLevel('Easy');
    setTopic('SUMIF / COUNTIF');
    setInstruction('');
    setTargetCell('E2');
    setExpectedValue('');
    setOptimalFormulasText('=SUMIF(A2:A6,"Jakarta",C2:C6)\n=SUMIFS(C2:C6,A2:A6,"Jakarta")');
    setKeywords('SUMIF, SUMIFS');
    setHint('');
    setTableHeadersText('A (Cabang) | B (Produk) | C (Nilai)');
    setTableRowsText('Jakarta | Produk A | 450000\nBandung | Produk B | 320000\nJakarta | Produk C | 550000');
    setModalOpen(true);
  };

  const openEdit = (p: XlTestProblem) => {
    setEditingCode(p.code);
    setCode(p.code);
    setTitle(p.title);
    setLevel(p.level);
    setTopic(p.topic);
    setInstruction(p.instruction);
    setTargetCell(p.targetCell);
    setExpectedValue(p.expectedValue);
    setOptimalFormulasText(p.optimalFormulas.join('\n'));
    setKeywords(p.acceptedKeywords.join(', '));
    setHint(p.hint);
    setTableHeadersText(p.tableHeaders.join(' | '));
    setTableRowsText(p.tableRows.map((r) => r.join(' | ')).join('\n'));
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedFormulas = optimalFormulasText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedHeaders = tableHeadersText
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedRows = tableRowsText
      .split('\n')
      .map((line) => line.split('|').map((c) => c.trim()))
      .filter((row) => row.some(Boolean));

    const payload: XlTestProblem = {
      code: code.trim().toUpperCase(),
      title: title.trim(),
      level,
      topic: topic.trim(),
      instruction: instruction.trim(),
      targetCell: targetCell.trim().toUpperCase() || 'E2',
      tableHeaders:
        parsedHeaders.length > 0 ? parsedHeaders : ['A (Kategori)', 'B (Item)', 'C (Nilai)'],
      tableRows:
        parsedRows.length > 0
          ? parsedRows
          : [
              ['Jakarta', 'Produk A', '450000'],
              ['Bandung', 'Produk B', '320000'],
              ['Jakarta', 'Produk C', '550000'],
            ],
      expectedValue: expectedValue.trim() || '1.000.000',
      optimalFormulas: parsedFormulas.length > 0 ? parsedFormulas : ['=SUM(C2:C4)'],
      acceptedKeywords: keywords
        .split(',')
        .map((k) => k.trim().toUpperCase())
        .filter(Boolean),
      hint: hint.trim() || `Gunakan rumus ${parsedFormulas[0] ?? ''}`,
    };
    upsertXlTest(payload, editingCode);
    setModalOpen(false);
    onNotify(
      editingCode ? `Soal ${payload.code} diperbarui.` : `Soal XL-Test ${payload.code} ditambahkan.`
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="admin-mono inline-block rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
            AUTO-GRADER WORKBENCH
          </span>
          <h2 className="mt-1.5 text-lg font-extrabold tracking-tight text-[#0F172A]">
            Bank Soal XL-Test ({state.xlTestProblems.length})
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/xl-test"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#16A34A] hover:text-[#16A34A]"
          >
            Buka XL-Test <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-[#15803D]"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Soal
          </button>
        </div>
      </div>

      {/* Search & Level Filter */}
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#839089]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode soal, judul, topik, atau rumus..."
            className="w-full rounded-md border border-[#D4DBD7] bg-white py-2 pl-9 pr-3 text-xs text-[#111815] focus:border-[#16804a] focus:outline-none"
          />
        </div>
        <div className="inline-flex flex-wrap rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-0.5 text-xs">
          {(['Semua', 'Easy', 'Medium', 'Hard', 'Championship'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setLevelFilter(lv)}
              className={`rounded px-2.5 py-1.5 font-semibold transition ${
                levelFilter === lv ? 'bg-white text-[#111815] shadow-2xs' : 'text-[#6B7872]'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-md border border-[#E4E7E5]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="admin-mono border-b border-[#E4E7E5] bg-[#FAFBFB] text-[10.5px] text-[#7A8680]">
                <th className="w-10 border-r border-[#E4E7E5] px-3 py-2.5 text-center">#</th>
                <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">A · KODE</th>
                <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                  B · JUDUL &amp; TOPIK
                </th>
                <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">C · LEVEL</th>
                <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                  D · RUMUS OPTIMAL
                </th>
                <th className="px-4 py-2.5 text-right font-semibold">E · AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFEF]">
              {filteredProblems.map((p, i) => (
                <tr key={p.code} className="hover:bg-[#FAFBFB]">
                  <td className="admin-mono border-r border-[#ECEFEF] bg-[#FAFBFB] px-3 py-3 text-center text-[11px] text-[#8A9690]">
                    {i + 1}
                  </td>
                  <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3 font-bold text-[#16804a]">
                    <div>{p.code}</div>
                    <div className="text-[9.5px] font-normal text-[#839089]">
                      {p.tableRows.length} baris data
                    </div>
                  </td>
                  <td className="border-r border-[#ECEFEF] px-4 py-3">
                    <div className="font-semibold text-[#111815]">{p.title}</div>
                    <div className="admin-mono mt-0.5 text-[10.5px] text-[#7A8680]">
                      {p.topic} · Cell {p.targetCell} = {p.expectedValue}
                    </div>
                  </td>
                  <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        p.level === 'Easy'
                          ? 'bg-[#ECFDF5] text-[#15803D]'
                          : p.level === 'Medium'
                          ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                          : p.level === 'Hard'
                          ? 'bg-[#FFFBEB] text-[#B45309]'
                          : 'bg-[#FFF1F2] text-[#E11D48]'
                      }`}
                    >
                      {p.level.toUpperCase()}
                    </span>
                  </td>
                  <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3 text-[11px] text-[#3B4741]">
                    <div>{p.optimalFormulas[0]}</div>
                    {p.optimalFormulas.length > 1 && (
                      <div className="text-[10px] text-[#839089]">
                        +{p.optimalFormulas.length - 1} alternatif rumus
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Link
                        to={`/xl-test?soal=${p.code}`}
                        className="rounded p-1.5 text-[#6B7872] hover:bg-[#ECEFEF] hover:text-[#111815]"
                        title="Uji soal di XL-Test"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="rounded p-1.5 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                        title="Edit soal"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteXlTest(p.code);
                          onNotify(`Soal ${p.code} dihapus.`);
                        }}
                        className="rounded p-1.5 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                        title="Hapus soal"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProblems.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-xs text-[#7A8680]">
                    Tidak ada soal XL-Test yang sesuai dengan filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#D4DBD7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-[#E4E7E5] bg-[#FAFBFB] px-5 py-3.5">
              <h3 className="text-sm font-bold text-[#111815]">
                {editingCode ? `Edit Soal ${editingCode}` : 'Tambah Soal XL-Test Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded p-1 text-[#6B7872] hover:bg-[#ECEFEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3.5 p-5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Kode Soal</label>
                  <input
                    required
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Level</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as XlTestProblem['level'])}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                    <option value="Championship">Championship</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Judul Soal</label>
                <input
                  required
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Topik</label>
                  <input
                    required
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Target Cell</label>
                  <input
                    type="text"
                    value={targetCell}
                    onChange={(e) => setTargetCell(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">
                    Expected Output
                  </label>
                  <input
                    required
                    type="text"
                    value={expectedValue}
                    onChange={(e) => setExpectedValue(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Instruksi</label>
                <textarea
                  required
                  rows={2}
                  value={instruction}
                  onChange={(e) => setInstruction(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>

              {/* Sample Dataset Editor */}
              <div className="rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-3.5 space-y-2.5">
                <div className="admin-mono text-[10.5px] font-bold uppercase tracking-wider text-[#16804a]">
                  DATASET TABEL SAMPEL (PISAH KOLOM DENGAN &quot;|&quot;)
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#2E3833]">
                    Header Kolom
                  </label>
                  <input
                    type="text"
                    value={tableHeadersText}
                    onChange={(e) => setTableHeadersText(e.target.value)}
                    placeholder="A (Cabang) | B (Produk) | C (Penjualan)"
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#2E3833]">
                    Baris Data (satu baris per enter)
                  </label>
                  <textarea
                    rows={3}
                    value={tableRowsText}
                    onChange={(e) => setTableRowsText(e.target.value)}
                    placeholder="Jakarta | Excel Kit | 450000"
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">
                  Rumus Optimal (Skor 100 — satu rumus per baris)
                </label>
                <textarea
                  required
                  rows={2}
                  value={optimalFormulasText}
                  onChange={(e) => setOptimalFormulasText(e.target.value)}
                  className="admin-mono mt-1 w-full rounded-md border border-[#115b4a] bg-[#115b4a] px-3 py-2 text-xs text-[#def5e1]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">
                    Keyword Fungsi (pisah koma)
                  </label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">
                    Petunjuk / Hint
                  </label>
                  <input
                    type="text"
                    value={hint}
                    onChange={(e) => setHint(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 border-t border-[#ECEFEF] pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan Soal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminChallengesTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const {
    state,
    upsertChallenge,
    deleteChallenge,
    reviewChallengeSubmission,
    deleteChallengeSubmission,
    updateSolverPoints,
    addSolver,
    deleteSolver,
  } = useCms();

  const [leftTab, setLeftTab] = useState<'library' | 'submissions'>('library');
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'Semua' | BeChallenge['level']>('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<BeChallenge['level']>('Menengah');
  const [description, setDescription] = useState('');
  const [sampleGoal, setSampleGoal] = useState('');
  const [tags, setTags] = useState('');
  const [topSolution, setTopSolution] = useState('');

  const [newSolverName, setNewSolverName] = useState('');
  const [newSolverPoints, setNewSolverPoints] = useState(150);

  const pendingSubmissions = state.challengeSubmissions.filter((s) => s.status === 'Pending').length;

  const filteredChallenges = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.challenges.filter((ch) => {
      const matchLevel = levelFilter === 'Semua' || ch.level === levelFilter;
      const matchQ =
        !q ||
        ch.code.toLowerCase().includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        ch.tags.some((t) => t.toLowerCase().includes(q));
      return matchLevel && matchQ;
    });
  }, [state.challenges, search, levelFilter]);

  const openNew = () => {
    setEditingId(undefined);
    setCode(`BEC-00${state.challenges.length + 1}`);
    setTitle('');
    setLevel('Menengah');
    setDescription('');
    setSampleGoal('Selesaikan tantangan ini dalam satu formula dinamis tanpa helper column.');
    setTags('XLOOKUP, LET');
    setTopSolution('=LET(x, A2:A10, UNIQUE(x))');
    setModalOpen(true);
  };

  const openEdit = (c: BeChallenge) => {
    setEditingId(c.id);
    setCode(c.code);
    setTitle(c.title);
    setLevel(c.level);
    setDescription(c.description);
    setSampleGoal(c.sampleGoal);
    setTags(c.tags.join(', '));
    setTopSolution(c.topSolution);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = state.challenges.find((c) => c.id === editingId);
    const id = editingId ?? title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const payload: BeChallenge = {
      id,
      code: code.trim().toUpperCase(),
      title: title.trim(),
      level,
      downloads: existing?.downloads ?? 0,
      submissions: existing?.submissions ?? 0,
      description: description.trim(),
      tags: tags
        .split(',')
        .map((t) => t.trim().toUpperCase())
        .filter(Boolean),
      sampleGoal:
        sampleGoal.trim() || 'Selesaikan tantangan ini dalam satu formula dinamis.',
      topSolution: topSolution.trim(),
    };
    upsertChallenge(payload, editingId);
    setModalOpen(false);
    onNotify(
      editingId ? `Challenge ${payload.code} diperbarui.` : `Challenge ${payload.code} dipublikasikan.`
    );
  };

  const handleAddSolver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSolverName.trim()) return;
    addSolver({
      name: newSolverName.trim(),
      points: Number(newSolverPoints) || 100,
      challenges: 1,
      badge: Number(newSolverPoints) >= 350 ? 'Master' : 'Solver',
    });
    setNewSolverName('');
    onNotify('Solver baru ditambahkan ke Community Leaderboard.');
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left 7 Cols: Challenge Library & Submission Moderation */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
            <button
              type="button"
              onClick={() => setLeftTab('library')}
              className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
                leftTab === 'library' ? 'bg-[#D97706] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Library Challenge{' '}
              <span className="admin-mono ml-1 text-[10.5px]">({state.challenges.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('submissions')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-bold transition ${
                leftTab === 'submissions' ? 'bg-[#D97706] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Moderasi Submisi
              {pendingSubmissions > 0 && (
                <span className="admin-mono rounded-full bg-[#0F172A] px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {pendingSubmissions}
                </span>
              )}
            </button>
          </div>

          {leftTab === 'library' && (
            <button
              type="button"
              onClick={openNew}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-amber-700"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Challenge
            </button>
          )}
        </div>

        {leftTab === 'library' ? (
          <>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#839089]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter kode, judul, atau tag fungsi..."
                  className="w-full rounded-md border border-[#D4DBD7] bg-white py-1.5 pl-9 pr-3 text-xs focus:border-[#16804a] focus:outline-none"
                />
              </div>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as 'Semua' | BeChallenge['level'])}
                className="rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs font-medium"
              >
                <option value="Semua">Semua Level</option>
                <option value="Pemula">Pemula</option>
                <option value="Menengah">Menengah</option>
                <option value="Lanjutan">Lanjutan</option>
              </select>
            </div>

            <div className="divide-y divide-[#E4E7E5] rounded-md border border-[#E4E7E5]">
              {filteredChallenges.map((ch) => (
                <div key={ch.id} className="bg-white p-4 transition hover:bg-[#FAFBFB]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="admin-mono flex flex-wrap items-center gap-2 text-[10.5px]">
                        <span className="font-bold text-[#16804a]">{ch.code}</span>
                        <span className="rounded border border-[#D4DBD7] bg-[#FAFBFB] px-1.5 py-0.5 font-semibold text-[#2E3833]">
                          {ch.level.toUpperCase()}
                        </span>
                        <span className="text-[#839089]">
                          {ch.downloads} dl · {ch.submissions} submisi
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-[#111815]">{ch.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A6560]">
                        {ch.description}
                      </p>
                      <code className="admin-mono mt-2 block truncate rounded border border-[#E4E7E5] bg-[#FAFBFB] px-2.5 py-1 text-[11px] text-[#16804a]">
                        {ch.topSolution}
                      </code>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(ch)}
                        className="rounded p-1.5 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                        title="Edit Challenge"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteChallenge(ch.id);
                          onNotify(`Challenge "${ch.title}" dihapus.`);
                        }}
                        className="rounded p-1.5 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                        title="Hapus Challenge"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {filteredChallenges.length === 0 && (
                <div className="p-8 text-center text-xs text-[#7A8680]">
                  Tidak ada challenge yang sesuai filter.
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="divide-y divide-[#E4E7E5] rounded-md border border-[#E4E7E5]">
            {state.challengeSubmissions.map((sub) => (
              <div key={sub.id} className="space-y-2.5 bg-white p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="admin-mono flex flex-wrap items-center gap-2 text-[10.5px]">
                      <span className="font-bold text-[#111815]">{sub.id}</span>
                      <span className="font-bold text-[#16804a]">{sub.challengeCode}</span>
                      <span
                        className={`rounded border px-1.5 py-0.5 font-semibold ${
                          sub.status === 'Pending'
                            ? 'border-amber-200 bg-amber-50 text-amber-800'
                            : sub.status === 'Disetujui'
                            ? 'border-[#C6DFD0] bg-[#F2F8F5] text-[#16804a]'
                            : 'border-rose-200 bg-rose-50 text-rose-700'
                        }`}
                      >
                        {sub.status.toUpperCase()}
                      </span>
                    </div>
                    <h4 className="mt-1 text-xs font-bold text-[#111815]">
                      {sub.solverName}{' '}
                      <span className="font-normal text-[#6B7872]">— {sub.challengeTitle}</span>
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="admin-mono text-[10.5px] text-[#839089]">{sub.submittedAt}</span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteChallengeSubmission(sub.id);
                        onNotify(`Submisi ${sub.id} dihapus.`);
                      }}
                      className="rounded p-1 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <code className="admin-mono block overflow-x-auto rounded border border-[#115b4a]/25 bg-[#115b4a] px-3 py-2 text-[11px] text-[#def5e1]">
                  {sub.formula}
                </code>

                {sub.status === 'Pending' ? (
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        reviewChallengeSubmission(sub.id, 'Disetujui', 50);
                        onNotify(`Submisi ${sub.solverName} disetujui (+50 poin ke Leaderboard).`);
                      }}
                      className="inline-flex items-center gap-1 rounded-md bg-[#16804a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#116439]"
                    >
                      <Check className="h-3.5 w-3.5" /> Setujui (+50 pt)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        reviewChallengeSubmission(sub.id, 'Ditolak', 0);
                        onNotify(`Submisi ${sub.id} ditolak.`);
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Tolak
                    </button>
                  </div>
                ) : (
                  sub.awardedPoints ? (
                    <div className="admin-mono text-[10.5px] font-semibold text-[#16804a]">
                      +{sub.awardedPoints} poin telah ditambahkan ke Leaderboard
                    </div>
                  ) : null
                )}
              </div>
            ))}
            {state.challengeSubmissions.length === 0 && (
              <div className="p-8 text-center text-xs text-[#7A8680]">
                Belum ada submisi komunitas yang masuk.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right 5 Cols: Leaderboard Ledger */}
      <div className="lg:col-span-5">
        <div className="rounded-md border border-[#E4E7E5] bg-white">
          <div className="flex items-center justify-between border-b border-[#E4E7E5] bg-[#FAFBFB] px-4 py-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111815]">
              Kelola Leaderboard ({state.leaderboard.length})
            </h3>
            <Link
              to="/be-challenge"
              className="admin-mono text-[11px] font-semibold text-[#16804a] hover:underline"
            >
              LIHAT LIVE ↗
            </Link>
          </div>

          <form onSubmit={handleAddSolver} className="flex gap-2 border-b border-[#ECEFEF] p-3">
            <input
              type="text"
              value={newSolverName}
              onChange={(e) => setNewSolverName(e.target.value)}
              placeholder="Nama solver baru..."
              className="flex-1 rounded-md border border-[#D4DBD7] px-2.5 py-1.5 text-xs focus:border-[#16804a] focus:outline-none"
            />
            <input
              type="number"
              value={newSolverPoints}
              onChange={(e) => setNewSolverPoints(Number(e.target.value))}
              className="admin-mono w-18 rounded-md border border-[#D4DBD7] px-2 py-1.5 text-xs"
            />
            <button
              type="submit"
              className="rounded-md bg-[#111815] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#16804a]"
            >
              + Add
            </button>
          </form>

          <ul className="divide-y divide-[#ECEFEF]">
            {state.leaderboard.slice(0, 12).map((s) => (
              <li
                key={s.name}
                className="flex items-center justify-between gap-2 px-4 py-2.5 text-xs hover:bg-[#FAFBFB]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="admin-mono w-5 text-[11px] font-bold text-[#7A8680]">
                    #{s.rank}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-[#111815]">{s.name}</div>
                    <div className="admin-mono text-[10px] text-[#839089]">
                      {s.badge} · {s.challenges} ch
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="admin-mono font-bold text-[#16804a]">{s.points} pt</span>
                  <button
                    type="button"
                    onClick={() => {
                      updateSolverPoints(s.name, Math.max(0, s.points - 25), s.challenges);
                      onNotify(`-25 poin dikurangi dari ${s.name}`);
                    }}
                    title="Kurangi 25 poin"
                    className="rounded border border-[#E4E7E5] bg-[#FAFBFB] p-1 text-[#6B7872] hover:border-amber-300 hover:text-amber-700"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateSolverPoints(s.name, s.points + 25, s.challenges + 1);
                      onNotify(`+25 poin diberikan kepada ${s.name}`);
                    }}
                    className="admin-mono rounded border border-[#D5E2DA] bg-[#F2F8F5] px-2 py-0.5 text-[10.5px] font-bold text-[#16804a] hover:bg-[#16804a] hover:text-white"
                  >
                    +25
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteSolver(s.name);
                      onNotify(`${s.name} dihapus dari Leaderboard.`);
                    }}
                    title="Hapus solver"
                    className="rounded p-1 text-[#839089] hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-lg border border-[#D4DBD7] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-bold text-[#111815]">
              {editingId ? 'Edit BE-Challenge' : 'Buat BE-Challenge Baru'}
            </h3>
            <form onSubmit={handleSave} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="BEC-006"
                  className="admin-mono rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as BeChallenge['level'])}
                  className="rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs"
                >
                  <option value="Pemula">Pemula</option>
                  <option value="Menengah">Menengah</option>
                  <option value="Lanjutan">Lanjutan</option>
                </select>
              </div>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Judul Challenge"
                className="w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
              />
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsi studi kasus..."
                className="w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={sampleGoal}
                onChange={(e) => setSampleGoal(e.target.value)}
                placeholder="Target utama challenge..."
                className="w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Tag fungsi: XLOOKUP, EXACT"
                className="admin-mono w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
              />
              <input
                required
                type="text"
                value={topSolution}
                onChange={(e) => setTopSolution(e.target.value)}
                placeholder="Contoh rumus solusi..."
                className="admin-mono w-full rounded-md border border-[#115b4a] bg-[#115b4a] px-3 py-2 text-xs text-[#def5e1]"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan Challenge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
