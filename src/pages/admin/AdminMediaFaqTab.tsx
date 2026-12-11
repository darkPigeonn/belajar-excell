import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, ArrowUpRight, X, Play, Clock } from 'lucide-react';
import { useCms } from '../../store/cmsStore';
import type { FaqItem, ScreencastItem } from '../../data/practice';

export function AdminMediaFaqTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const { state, upsertScreencast, deleteScreencast, upsertFaq, deleteFaq } = useCms();

  const [subTab, setSubTab] = useState<'videos' | 'faqs'>('videos');
  const [search, setSearch] = useState('');
  const [faqCatFilter, setFaqCatFilter] = useState('all');

  // Video Modal State
  const [vidModalOpen, setVidModalOpen] = useState(false);
  const [editingVidId, setEditingVidId] = useState<string | undefined>(undefined);
  const [vidTag, setVidTag] = useState('Excel Tutorial');
  const [vidTitle, setVidTitle] = useState('');
  const [vidDuration, setVidDuration] = useState('08:30');
  const [vidViews, setVidViews] = useState('1.2K ditonton');
  const [vidDesc, setVidDesc] = useState('');
  const [vidFormula, setVidFormula] = useState('');
  const [vidTakeaways, setVidTakeaways] = useState('');

  // FAQ Modal State
  const [faqModalOpen, setFaqModalOpen] = useState(false);
  const [editingFaqId, setEditingFaqId] = useState<string | undefined>(undefined);
  const [faqCat, setFaqCat] = useState('Umum');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');

  const faqCategories = useMemo(
    () => Array.from(new Set(state.faqs.map((f) => f.category))),
    [state.faqs]
  );

  const filteredVideos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.screencasts.filter(
      (v) =>
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.tag.toLowerCase().includes(q) ||
        v.formulaPreview.toLowerCase().includes(q)
    );
  }, [state.screencasts, search]);

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.faqs.filter((f) => {
      const matchCat = faqCatFilter === 'all' || f.category === faqCatFilter;
      const matchQ =
        !q ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [state.faqs, search, faqCatFilter]);

  const openNewVideo = () => {
    setEditingVidId(undefined);
    setVidTag('Excel Tutorial');
    setVidTitle('');
    setVidDuration('09:00');
    setVidViews('Baru rilis');
    setVidDesc('');
    setVidFormula('=XLOOKUP(E2, A2:A50, C2:C50, "N/A")');
    setVidTakeaways('Penjelasan langkah demi langkah\nTips menghindari error umum');
    setVidModalOpen(true);
  };

  const openEditVideo = (v: ScreencastItem) => {
    setEditingVidId(v.id);
    setVidTag(v.tag);
    setVidTitle(v.title);
    setVidDuration(v.duration);
    setVidViews(v.views);
    setVidDesc(v.description);
    setVidFormula(v.formulaPreview);
    setVidTakeaways(v.keyTakeaways.join('\n'));
    setVidModalOpen(true);
  };

  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const id =
      editingVidId ??
      vidTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const payload: ScreencastItem = {
      id: id || `vid-${Date.now()}`,
      tag: vidTag.trim() || 'Excel Tutorial',
      title: vidTitle.trim(),
      duration: vidDuration.trim() || '05:00',
      views: vidViews.trim() || 'Baru rilis',
      description: vidDesc.trim(),
      formulaPreview: vidFormula.trim(),
      keyTakeaways: vidTakeaways
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    upsertScreencast(payload, editingVidId);
    setVidModalOpen(false);
    onNotify(editingVidId ? `Video "${payload.title}" diperbarui.` : `Video "${payload.title}" diterbitkan.`);
  };

  const openNewFaq = () => {
    setEditingFaqId(undefined);
    setFaqCat(faqCatFilter !== 'all' ? faqCatFilter : 'Umum');
    setFaqQuestion('');
    setFaqAnswer('');
    setFaqModalOpen(true);
  };

  const openEditFaq = (f: FaqItem) => {
    setEditingFaqId(f.id);
    setFaqCat(f.category);
    setFaqQuestion(f.question);
    setFaqAnswer(f.answer);
    setFaqModalOpen(true);
  };

  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: FaqItem = {
      id: editingFaqId ?? `faq-${Date.now()}`,
      category: faqCat.trim() || 'Umum',
      question: faqQuestion.trim(),
      answer: faqAnswer.trim(),
    };
    upsertFaq(payload, editingFaqId);
    setFaqModalOpen(false);
    onNotify(editingFaqId ? 'Item FAQ diperbarui.' : 'Item FAQ baru ditambahkan.');
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
          <button
            type="button"
            onClick={() => {
              setSubTab('videos');
              setSearch('');
            }}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'videos' ? 'bg-[#E11D48] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tutorial Video{' '}
            <span className="admin-mono ml-1 text-[10.5px]">({state.screencasts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab('faqs');
              setSearch('');
            }}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'faqs' ? 'bg-[#E11D48] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pusat FAQ <span className="admin-mono ml-1 text-[10.5px]">({state.faqs.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={subTab === 'videos' ? '/screencasts' : '/faqs'}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#E11D48] hover:text-[#E11D48]"
          >
            Lihat Live <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={subTab === 'videos' ? openNewVideo : openNewFaq}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#E11D48] px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-rose-700"
          >
            <Plus className="h-3.5 w-3.5" />
            {subTab === 'videos' ? 'Tambah Video' : 'Tambah FAQ'}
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
              subTab === 'videos'
                ? 'Cari judul video, tag, atau rumus preview...'
                : 'Cari pertanyaan atau jawaban FAQ...'
            }
            className="w-full rounded-md border border-[#D4DBD7] bg-white py-2 pl-9 pr-3 text-xs text-[#111815] focus:border-[#16804a] focus:outline-none"
          />
        </div>
        {subTab === 'faqs' && (
          <select
            value={faqCatFilter}
            onChange={(e) => setFaqCatFilter(e.target.value)}
            className="rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs font-medium text-[#111815] focus:border-[#16804a] focus:outline-none"
          >
            <option value="all">Semua Kategori ({faqCategories.length})</option>
            {faqCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        )}
      </div>

      {subTab === 'videos' ? (
        <div className="grid grid-cols-1 border-l border-t border-[#E4E7E5] md:grid-cols-2">
          {filteredVideos.map((vid) => (
            <div
              key={vid.id}
              className="flex flex-col justify-between border-b border-r border-[#E4E7E5] bg-white p-5 transition hover:bg-[#FAFBFB]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="admin-mono inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#16804a]">
                    <Play className="h-3 w-3 fill-[#16804a]" />
                    {vid.tag}
                  </span>
                  <span className="admin-mono inline-flex items-center gap-2 text-[10.5px] text-[#7A8680]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {vid.duration}
                    </span>
                    <span>· {vid.views}</span>
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-[#111815]">{vid.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5A6560]">
                  {vid.description}
                </p>
                <code className="admin-mono mt-2.5 block truncate rounded border border-[#E4E7E5] bg-[#FAFBFB] px-2.5 py-1.5 text-[11px] text-[#16804a]">
                  {vid.formulaPreview}
                </code>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#ECEFEF] pt-3 text-xs">
                <span className="admin-mono text-[10.5px] text-[#839089]">
                  {vid.keyTakeaways.length} POIN TAKEAWAY
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditVideo(vid)}
                    className="rounded p-1 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                    title="Edit video"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteScreencast(vid.id);
                      onNotify(`Video "${vid.title}" dihapus.`);
                    }}
                    className="rounded p-1 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                    title="Hapus video"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredVideos.length === 0 && (
            <div className="col-span-full border-b border-r border-[#E4E7E5] p-8 text-center text-xs text-[#7A8680]">
              Tidak ada tutorial video yang cocok.
            </div>
          )}
        </div>
      ) : (
        <div className="divide-y divide-[#E4E7E5] rounded-md border border-[#E4E7E5]">
          {filteredFaqs.map((f, idx) => (
            <div
              key={f.id}
              className="flex items-start justify-between gap-4 bg-white p-4 transition hover:bg-[#FAFBFB]"
            >
              <div className="min-w-0">
                <div className="admin-mono flex items-center gap-2 text-[10.5px]">
                  <span className="text-[#839089]">#{idx + 1}</span>
                  <span className="rounded border border-[#D5E2DA] bg-[#F2F8F5] px-1.5 py-0.5 font-semibold text-[#16804a]">
                    {f.category.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-1.5 text-xs font-bold text-[#111815]">{f.question}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5A6560]">{f.answer}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => openEditFaq(f)}
                  className="rounded p-1.5 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                  title="Edit FAQ"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteFaq(f.id);
                    onNotify('Item FAQ dihapus.');
                  }}
                  className="rounded p-1.5 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                  title="Hapus FAQ"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
          {filteredFaqs.length === 0 && (
            <div className="p-8 text-center text-xs text-[#7A8680]">
              Tidak ada FAQ yang cocok dengan pencarian.
            </div>
          )}
        </div>
      )}

      {/* Video Modal */}
      {vidModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onClick={() => setVidModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#D4DBD7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-[#E4E7E5] bg-[#FAFBFB] px-5 py-3.5">
              <h3 className="text-sm font-bold text-[#111815]">
                {editingVidId ? 'Edit Tutorial Video' : 'Tambah Tutorial Video Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setVidModalOpen(false)}
                className="rounded p-1 text-[#6B7872] hover:bg-[#ECEFEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveVideo} className="space-y-3.5 p-5">
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Judul Video</label>
                <input
                  required
                  type="text"
                  value={vidTitle}
                  onChange={(e) => setVidTitle(e.target.value)}
                  placeholder="Contoh: Trik XLOOKUP Multi-Kriteria Tanpa Helper"
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Tag</label>
                  <input
                    type="text"
                    value={vidTag}
                    onChange={(e) => setVidTag(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Durasi</label>
                  <input
                    type="text"
                    value={vidDuration}
                    onChange={(e) => setVidDuration(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Label Views</label>
                  <input
                    type="text"
                    value={vidViews}
                    onChange={(e) => setVidViews(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">
                  Formula Preview
                </label>
                <input
                  required
                  type="text"
                  value={vidFormula}
                  onChange={(e) => setVidFormula(e.target.value)}
                  className="admin-mono mt-1 w-full rounded-md border border-[#115b4a] bg-[#115b4a] px-3 py-2 text-xs text-[#def5e1]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Deskripsi</label>
                <textarea
                  required
                  rows={2}
                  value={vidDesc}
                  onChange={(e) => setVidDesc(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">
                  Poin Utama Video (satu poin per baris)
                </label>
                <textarea
                  rows={3}
                  value={vidTakeaways}
                  onChange={(e) => setVidTakeaways(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 border-t border-[#ECEFEF] pt-3">
                <button
                  type="button"
                  onClick={() => setVidModalOpen(false)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FAQ Modal */}
      {faqModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onClick={() => setFaqModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-lg border border-[#D4DBD7] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4E7E5] pb-3">
              <h3 className="text-sm font-bold text-[#111815]">
                {editingFaqId ? 'Edit Item FAQ' : 'Tambah Pertanyaan FAQ Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setFaqModalOpen(false)}
                className="rounded p-1 text-[#6B7872] hover:bg-[#ECEFEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveFaq} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Kategori FAQ</label>
                <input
                  required
                  type="text"
                  value={faqCat}
                  onChange={(e) => setFaqCat(e.target.value)}
                  placeholder="Umum, XL-Test, BE-Challenge, Member..."
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Pertanyaan</label>
                <input
                  required
                  type="text"
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Jawaban</label>
                <textarea
                  required
                  rows={4}
                  value={faqAnswer}
                  onChange={(e) => setFaqAnswer(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFaqModalOpen(false)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
