import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, ArrowUpRight, X } from 'lucide-react';
import { useCms } from '../../store/cmsStore';
import type { BeChallenge, XlTestProblem } from '../../data/practice';

export function AdminXlTestTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const { state, upsertXlTest, deleteXlTest } = useCms();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<string | undefined>(undefined);

  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<XlTestProblem['level']>('Easy');
  const [topic, setTopic] = useState('');
  const [instruction, setInstruction] = useState('');
  const [targetCell, setTargetCell] = useState('E2');
  const [expectedValue, setExpectedValue] = useState('');
  const [optimalFormula, setOptimalFormula] = useState('');
  const [keywords, setKeywords] = useState('');
  const [hint, setHint] = useState('');

  const openNew = () => {
    setEditingCode(undefined);
    setCode(`SBEE0${state.xlTestProblems.length + 20}`);
    setTitle('');
    setLevel('Easy');
    setTopic('SUMIF / COUNTIF');
    setInstruction('');
    setTargetCell('E2');
    setExpectedValue('');
    setOptimalFormula('=SUMIF(A2:A6,"Jakarta",C2:C6)');
    setKeywords('SUMIF, SUMIFS');
    setHint('');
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
    setOptimalFormula(p.optimalFormulas[0] ?? '');
    setKeywords(p.acceptedKeywords.join(', '));
    setHint(p.hint);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = state.xlTestProblems.find((p) => p.code === editingCode);
    const payload: XlTestProblem = {
      code: code.trim().toUpperCase(),
      title: title.trim(),
      level,
      topic: topic.trim(),
      instruction: instruction.trim(),
      targetCell: targetCell.trim().toUpperCase() || 'E2',
      tableHeaders: existing?.tableHeaders ?? ['A (Kategori)', 'B (Item)', 'C (Nilai)'],
      tableRows: existing?.tableRows ?? [
        ['Jakarta', 'Produk A', '450000'],
        ['Bandung', 'Produk B', '320000'],
        ['Jakarta', 'Produk C', '550000'],
      ],
      expectedValue: expectedValue.trim() || '1.000.000',
      optimalFormulas: [optimalFormula.trim()],
      acceptedKeywords: keywords
        .split(',')
        .map((k) => k.trim().toUpperCase())
        .filter(Boolean),
      hint: hint.trim() || `Gunakan rumus ${optimalFormula.trim()}`,
    };
    upsertXlTest(payload, editingCode);
    setModalOpen(false);
    onNotify(editingCode ? `Soal ${payload.code} diperbarui.` : `Soal XL-Test ${payload.code} ditambahkan.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E4E7E5] pb-4">
        <div>
          <div className="admin-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#16804a]">
            AUTO-GRADER WORKBENCH
          </div>
          <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-[#111815]">
            Bank Soal XL-Test ({state.xlTestProblems.length})
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/xl-test"
            className="inline-flex items-center gap-1 rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs font-semibold text-[#111815] hover:border-[#16804a]"
          >
            Buka XL-Test <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#111815] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Soal
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-md border border-[#E4E7E5]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="admin-mono border-b border-[#E4E7E5] bg-[#FAFBFB] text-[10.5px] text-[#7A8680]">
                <th className="w-10 border-r border-[#E4E7E5] px-3 py-2.5 text-center">#</th>
                <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">A · KODE</th>
                <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">B · JUDUL &amp; TOPIK</th>
                <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">C · LEVEL</th>
                <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">D · RUMUS OPTIMAL</th>
                <th className="px-4 py-2.5 text-right font-semibold">E · AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFEF]">
              {state.xlTestProblems.map((p, i) => (
                <tr key={p.code} className="hover:bg-[#FAFBFB]">
                  <td className="admin-mono border-r border-[#ECEFEF] bg-[#FAFBFB] px-3 py-3 text-center text-[11px] text-[#8A9690]">
                    {i + 1}
                  </td>
                  <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3 font-bold text-[#16804a]">
                    {p.code}
                  </td>
                  <td className="border-r border-[#ECEFEF] px-4 py-3">
                    <div className="font-semibold text-[#111815]">{p.title}</div>
                    <div className="admin-mono mt-0.5 text-[10.5px] text-[#7A8680]">
                      {p.topic} · Cell {p.targetCell} = {p.expectedValue}
                    </div>
                  </td>
                  <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3">
                    <span className="rounded border border-[#D4DBD7] bg-[#FAFBFB] px-2 py-0.5 text-[10.5px] font-semibold text-[#2E3833]">
                      {p.level.toUpperCase()}
                    </span>
                  </td>
                  <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3 text-[11px] text-[#3B4741]">
                    {p.optimalFormulas[0]}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Link
                        to={`/xl-test?soal=${p.code}`}
                        className="rounded p-1.5 text-[#6B7872] hover:bg-[#ECEFEF] hover:text-[#111815]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="rounded p-1.5 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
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
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#D4DBD7] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4E7E5] pb-3">
              <h3 className="text-sm font-bold text-[#111815]">
                {editingCode ? `Edit Soal ${editingCode}` : 'Tambah Soal XL-Test Baru'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-[#6B7872]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="mt-4 space-y-3.5">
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
                  <label className="block text-xs font-semibold text-[#2E3833]">Expected Output</label>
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
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Rumus Optimal (Skor 100)</label>
                <input
                  required
                  type="text"
                  value={optimalFormula}
                  onChange={(e) => setOptimalFormula(e.target.value)}
                  className="admin-mono mt-1 w-full rounded-md border border-[#115b4a] bg-[#115b4a] px-3 py-2 text-xs text-[#def5e1]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Keyword (koma)</label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Petunjuk / Hint</label>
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
  const { state, upsertChallenge, deleteChallenge, updateSolverPoints, addSolver } = useCms();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<BeChallenge['level']>('Menengah');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [topSolution, setTopSolution] = useState('');

  const [newSolverName, setNewSolverName] = useState('');
  const [newSolverPoints, setNewSolverPoints] = useState(150);

  const openNew = () => {
    setEditingId(undefined);
    setCode(`BEC-00${state.challenges.length + 1}`);
    setTitle('');
    setLevel('Menengah');
    setDescription('');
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
      sampleGoal: existing?.sampleGoal ?? 'Selesaikan tantangan ini dalam satu formula dinamis.',
      topSolution: topSolution.trim(),
    };
    upsertChallenge(payload, editingId);
    setModalOpen(false);
    onNotify(editingId ? `Challenge ${payload.code} diperbarui.` : `Challenge ${payload.code} dipublikasikan.`);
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
      {/* Challenge Ledger */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#E4E7E5] pb-3.5">
          <div>
            <div className="admin-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#16804a]">
              COMMUNITY CHALLENGES
            </div>
            <h2 className="mt-0.5 text-lg font-extrabold text-[#111815]">
              BE-Challenge Library ({state.challenges.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#111815] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Challenge
          </button>
        </div>

        <div className="divide-y divide-[#E4E7E5] rounded-md border border-[#E4E7E5]">
          {state.challenges.map((ch) => (
            <div key={ch.id} className="bg-white p-4 transition hover:bg-[#FAFBFB]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="admin-mono flex flex-wrap items-center gap-2 text-[10.5px]">
                    <span className="font-bold text-[#16804a]">{ch.code}</span>
                    <span className="rounded border border-[#D4DBD7] bg-[#FAFBFB] px-1.5 py-0.5 font-semibold text-[#2E3833]">
                      {ch.level.toUpperCase()}
                    </span>
                    <span className="text-[#839089]">{ch.downloads} unduhan</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-[#111815]">{ch.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A6560]">{ch.description}</p>
                  <code className="admin-mono mt-2 block truncate rounded border border-[#E4E7E5] bg-[#FAFBFB] px-2.5 py-1 text-[11px] text-[#16804a]">
                    {ch.topSolution}
                  </code>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(ch)}
                    className="rounded p-1.5 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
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
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leaderboard Ledger */}
      <div className="lg:col-span-5">
        <div className="rounded-md border border-[#E4E7E5] bg-white">
          <div className="flex items-center justify-between border-b border-[#E4E7E5] bg-[#FAFBFB] px-4 py-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111815]">
              Kelola Leaderboard Solver
            </h3>
            <Link to="/be-challenge" className="admin-mono text-[11px] font-semibold text-[#16804a] hover:underline">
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
            {state.leaderboard.slice(0, 10).map((s) => (
              <li
                key={s.name}
                className="flex items-center justify-between gap-2 px-4 py-2.5 text-xs hover:bg-[#FAFBFB]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="admin-mono w-5 text-[11px] font-bold text-[#7A8680]">
                    #{s.rank}
                  </span>
                  <span className="truncate font-semibold text-[#111815]">{s.name}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="admin-mono font-bold text-[#16804a]">{s.points} pt</span>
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
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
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
