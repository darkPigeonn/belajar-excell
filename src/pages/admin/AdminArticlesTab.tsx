import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, ArrowUpRight, X } from 'lucide-react';
import { useCms } from '../../store/cmsStore';
import type { ArticleContent } from '../../data/articles';
import type { DocCategory } from '../../data/categories';
import { getAccessBadgeMeta, type AccessModel } from '../../data/monetization';

function slugify(str: string) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function AdminArticlesTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const { state, getArticle, upsertArticle, deleteArticle, upsertCategory, deleteCategory } =
    useCms();

  const [subTab, setSubTab] = useState<'articles' | 'categories'>('articles');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');

  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | undefined>(undefined);
  const [formTitle, setFormTitle] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formCat, setFormCat] = useState(state.categories[0]?.slug ?? 'pengenalan-excel');
  const [formAuthor, setFormAuthor] = useState('Andi Setiadi');
  const [formSummary, setFormSummary] = useState('');
  const [formSyntax, setFormSyntax] = useState('');
  const [formExampleFormula, setFormExampleFormula] = useState('');
  const [formExampleResult, setFormExampleResult] = useState('');
  const [formTips, setFormTips] = useState('');

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCatSlug, setEditingCatSlug] = useState<string | undefined>(undefined);
  const [catTitle, setCatTitle] = useState('');
  const [catColor, setCatColor] = useState('#16804a');
  const [catDesc, setCatDesc] = useState('');
  const [catAccessModel, setCatAccessModel] = useState<AccessModel>('free');
  const [catPrice, setCatPrice] = useState<number>(0);
  const [catPreviewCount, setCatPreviewCount] = useState<number>(1);

  const allArticleRows = useMemo(() => {
    const rows: { title: string; slug: string; catTitle: string; catSlug: string; accent: string }[] = [];
    for (const c of state.categories) {
      for (const t of c.topics) {
        rows.push({
          title: t.title,
          slug: t.slug,
          catTitle: c.title,
          catSlug: c.slug,
          accent: c.accentColor,
        });
      }
    }
    return rows.filter((r) => {
      const matchCat = catFilter === 'all' || r.catSlug === catFilter;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.catTitle.toLowerCase().includes(q) ||
        r.slug.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [state.categories, catFilter, search]);

  const openNewArticle = () => {
    setEditingSlug(undefined);
    setFormTitle('');
    setFormSlug('');
    setFormCat(catFilter !== 'all' ? catFilter : state.categories[0]?.slug ?? 'pengenalan-excel');
    setFormAuthor('Andi Setiadi');
    setFormSummary('');
    setFormSyntax('=XLOOKUP(lookup_value, lookup_array, return_array)');
    setFormExampleFormula('=XLOOKUP("PRD-01", A2:A5, C2:C5)');
    setFormExampleResult('Rp450.000');
    setFormTips('Gunakan referensi absolut ($) agar rentang tidak bergeser saat rumus disalin.');
    setArticleModalOpen(true);
  };

  const openEditArticle = (slug: string, catSlug: string) => {
    const full = getArticle(slug);
    setEditingSlug(slug);
    setFormTitle(full.title);
    setFormSlug(full.slug);
    setFormCat(catSlug);
    setFormAuthor(full.author);
    setFormSummary(full.summary);
    setFormSyntax(full.syntax);
    setFormExampleFormula(full.examples[0]?.formula ?? '');
    setFormExampleResult(full.examples[0]?.result ?? '');
    setFormTips(full.tips.join('\n'));
    setArticleModalOpen(true);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    const targetCat = state.categories.find((c) => c.slug === formCat) ?? state.categories[0];
    const finalSlug = formSlug.trim() ? slugify(formSlug) : slugify(formTitle);
    const existing = editingSlug ? getArticle(editingSlug) : null;

    const payload: ArticleContent = {
      slug: finalSlug,
      title: formTitle.trim(),
      categoryTitle: targetCat.title,
      categorySlug: targetCat.slug,
      author: formAuthor.trim() || 'Andi Setiadi',
      updatedAt: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      readTime: existing?.readTime ?? '3 min read',
      summary: formSummary.trim() || `Panduan lengkap mempelajari ${formTitle.trim()} di Microsoft Excel.`,
      intro: existing?.intro ?? [
        `Materi ${formTitle.trim()} membantu kamu mempercepat pengolahan data di Microsoft Excel secara akurat.`,
      ],
      syntax: formSyntax.trim() || '=FORMULA(argumen_1, argumen_2)',
      parameters: existing?.parameters ?? [
        { name: 'argumen_1', required: true, description: 'Data atau referensi cell utama yang diproses rumus.' },
      ],
      examples: [
        {
          title: existing?.examples[0]?.title ?? `Contoh Penerapan ${formTitle.trim()}`,
          description:
            existing?.examples[0]?.description ??
            'Perhatikan contoh tabel dan hasil formula berikut.',
          formula: formExampleFormula.trim() || formSyntax.trim(),
          result: formExampleResult.trim() || 'Valid',
          tableHeaders: existing?.examples[0]?.tableHeaders ?? ['Kode (A)', 'Item (B)', 'Nilai (C)'],
          tableRows: existing?.examples[0]?.tableRows ?? [
            ['PRD-01', 'Template Laporan', 'Rp450.000'],
            ['PRD-02', 'Dashboard Kas', 'Rp320.000'],
          ],
        },
      ],
      tips: formTips
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      shortcuts: existing?.shortcuts,
    };

    upsertArticle(targetCat.slug, payload, editingSlug);
    setArticleModalOpen(false);
    onNotify(editingSlug ? `Artikel "${payload.title}" diperbarui.` : `Artikel "${payload.title}" dipublikasikan.`);
  };

  const openNewCategory = () => {
    setEditingCatSlug(undefined);
    setCatTitle('');
    setCatColor('#16804a');
    setCatDesc('');
    setCatAccessModel('free');
    setCatPrice(0);
    setCatPreviewCount(1);
    setCatModalOpen(true);
  };

  const openEditCategory = (cat: DocCategory) => {
    setEditingCatSlug(cat.slug);
    setCatTitle(cat.title);
    setCatColor(cat.accentColor);
    setCatDesc(cat.description);
    setCatAccessModel(cat.accessModel ?? 'free');
    setCatPrice(cat.price ?? 0);
    setCatPreviewCount(cat.previewCount ?? 1);
    setCatModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = editingCatSlug ?? slugify(catTitle);
    const existing = state.categories.find((c) => c.slug === editingCatSlug);
    const nextCat: DocCategory = {
      id: existing?.id ?? slug,
      slug,
      title: catTitle.trim(),
      accentColor: catColor,
      description: catDesc.trim() || `Kumpulan panduan terstruktur untuk ${catTitle.trim()}.`,
      topics: existing?.topics ?? [],
      topicCount: existing?.topicCount ?? 0,
      accessModel: catAccessModel,
      price:
        catAccessModel === 'one_time' || catAccessModel === 'both'
          ? Math.max(0, Number(catPrice) || 0)
          : 0,
      previewCount: Math.max(0, Number(catPreviewCount) || 0),
    };
    upsertCategory(nextCat, editingCatSlug);
    setCatModalOpen(false);
    onNotify(
      editingCatSlug ? `Kategori "${nextCat.title}" diperbarui.` : `Kategori "${nextCat.title}" ditambahkan.`
    );
  };

  return (
    <div className="space-y-5">
      {/* Toolbar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
          <button
            type="button"
            onClick={() => setSubTab('articles')}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'articles' ? 'bg-[#2563EB] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Artikel Materi <span className="admin-mono ml-1 text-[10.5px]">({allArticleRows.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('categories')}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'categories' ? 'bg-[#2563EB] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kurikulum &amp; Harga <span className="admin-mono ml-1 text-[10.5px]">({state.categories.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={subTab === 'articles' ? openNewArticle : openNewCategory}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-blue-700"
        >
          <Plus className="h-3.5 w-3.5" />
          {subTab === 'articles' ? 'Tambah Artikel Baru' : 'Tambah Kurikulum Baru'}
        </button>
      </div>

      {subTab === 'articles' ? (
        <div className="space-y-4">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#839089]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter judul artikel atau slug..."
                className="w-full rounded-md border border-[#D4DBD7] bg-white py-2 pl-9 pr-3 text-xs text-[#111815] focus:border-[#16804a] focus:outline-none"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs font-medium text-[#111815] focus:border-[#16804a] focus:outline-none"
            >
              <option value="all">Semua Kategori ({state.categories.length})</option>
              {state.categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title} ({c.topics.length})
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-hidden rounded-md border border-[#E4E7E5]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="admin-mono border-b border-[#E4E7E5] bg-[#FAFBFB] text-[10.5px] text-[#7A8680]">
                    <th className="w-10 border-r border-[#E4E7E5] px-3 py-2.5 text-center">#</th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">A · JUDUL ARTIKEL</th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">B · KATEGORI</th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">C · SLUG</th>
                    <th className="px-4 py-2.5 text-right font-semibold">D · AKSI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFEF]">
                  {allArticleRows.slice(0, 40).map((row, i) => (
                    <tr key={`${row.catSlug}-${row.slug}`} className="hover:bg-[#FAFBFB]">
                      <td className="admin-mono border-r border-[#ECEFEF] bg-[#FAFBFB] px-3 py-2.5 text-center text-[11px] text-[#8A9690]">
                        {i + 1}
                      </td>
                      <td className="border-r border-[#ECEFEF] px-4 py-2.5 font-semibold text-[#111815]">
                        {row.title}
                      </td>
                      <td className="border-r border-[#ECEFEF] px-4 py-2.5">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#3B4741]">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: row.accent }}
                          />
                          {row.catTitle}
                        </span>
                      </td>
                      <td className="admin-mono border-r border-[#ECEFEF] px-4 py-2.5 text-[11px] text-[#7A8680]">
                        /{row.slug}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <Link
                            to={`/artikel/${row.slug}`}
                            className="rounded p-1.5 text-[#6B7872] hover:bg-[#ECEFEF] hover:text-[#111815]"
                            title="Lihat artikel publik"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEditArticle(row.slug, row.catSlug)}
                            className="rounded p-1.5 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                            title="Edit artikel"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteArticle(row.catSlug, row.slug);
                              onNotify(`Artikel "${row.title}" dihapus.`);
                            }}
                            className="rounded p-1.5 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                            title="Hapus artikel"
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
            {allArticleRows.length > 40 && (
              <div className="admin-mono border-t border-[#E4E7E5] bg-[#FAFBFB] px-4 py-2 text-[11px] text-[#7A8680]">
                Menampilkan 40 dari {allArticleRows.length} baris. Gunakan filter untuk menyaring.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {state.categories.map((cat) => {
            const badge = getAccessBadgeMeta(cat.accessModel, cat.price);
            return (
            <div
              key={cat.slug}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs transition hover:border-slate-300 hover:shadow-sm"
            >
              <div className="h-1 w-full" style={{ backgroundColor: cat.accentColor }} />
              <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0F172A]">
                    <span
                      className="h-2.5 w-2.5 rounded-xs"
                      style={{ backgroundColor: cat.accentColor }}
                    />
                    {cat.title}
                  </span>
                  <span className="admin-mono rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                    {cat.topicCount} TOPICS
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span
                    style={{ backgroundColor: badge.bg, color: badge.color }}
                    className="admin-mono rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                  >
                    {badge.label.toUpperCase()}
                  </span>
                  {(cat.accessModel ?? 'free') !== 'free' && (
                    <span className="admin-mono text-[10px] text-slate-400">
                      · Preview {cat.previewCount ?? 1} materi
                    </span>
                  )}
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                  {cat.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <Link
                  to={`/docs/${cat.slug}`}
                  className="admin-mono text-[11px] font-bold text-[#2563EB] hover:underline"
                >
                  /docs/{cat.slug} ↗
                </Link>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditCategory(cat)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteCategory(cat.slug);
                      onNotify(`Kategori "${cat.title}" dihapus.`);
                    }}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* Article Editor Modal */}
      {articleModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]"
          onClick={() => setArticleModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#D4DBD7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-[#E4E7E5] bg-[#FAFBFB] px-5 py-3.5">
              <h3 className="text-sm font-bold text-[#111815]">
                {editingSlug ? 'Edit Artikel Panduan' : 'Buat Artikel Panduan Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setArticleModalOpen(false)}
                className="rounded p-1 text-[#6B7872] hover:bg-[#ECEFEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveArticle} className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Judul Artikel</label>
                  <input
                    required
                    type="text"
                    value={formTitle}
                    onChange={(e) => {
                      setFormTitle(e.target.value);
                      if (!editingSlug) setFormSlug(slugify(e.target.value));
                    }}
                    placeholder="Contoh: Fungsi XLOOKUP Modern"
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Kategori</label>
                  <select
                    value={formCat}
                    onChange={(e) => setFormCat(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                  >
                    {state.categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">URL Slug</label>
                  <input
                    required
                    type="text"
                    value={formSlug}
                    onChange={(e) => setFormSlug(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Penulis</label>
                  <input
                    type="text"
                    value={formAuthor}
                    onChange={(e) => setFormAuthor(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Ringkasan Materi</label>
                <textarea
                  rows={2}
                  required
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Sintaks Rumus Excel</label>
                <input
                  type="text"
                  value={formSyntax}
                  onChange={(e) => setFormSyntax(e.target.value)}
                  className="admin-mono mt-1 w-full rounded-md border border-[#115b4a] bg-[#115b4a] px-3 py-2 text-xs text-[#def5e1] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Contoh Rumus</label>
                  <input
                    type="text"
                    value={formExampleFormula}
                    onChange={(e) => setFormExampleFormula(e.target.value)}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Output Contoh</label>
                  <input
                    type="text"
                    value={formExampleResult}
                    onChange={(e) => setFormExampleResult(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">
                  Tips Praktis (satu per baris)
                </label>
                <textarea
                  rows={3}
                  value={formTips}
                  onChange={(e) => setFormTips(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-[#ECEFEF] pt-3">
                <button
                  type="button"
                  onClick={() => setArticleModalOpen(false)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan &amp; Publikasikan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {catModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setCatModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-lg border border-[#D4DBD7] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-bold text-[#111815]">
              {editingCatSlug ? 'Edit Kategori Panduan' : 'Kategori Panduan Baru'}
            </h3>
            <form onSubmit={handleSaveCategory} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Nama Kategori</label>
                <input
                  required
                  type="text"
                  value={catTitle}
                  onChange={(e) => setCatTitle(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Warna Aksen</label>
                <div className="mt-1 flex items-center gap-2.5">
                  <input
                    type="color"
                    value={catColor}
                    onChange={(e) => setCatColor(e.target.value)}
                    className="h-8 w-10 cursor-pointer rounded border border-[#D4DBD7]"
                  />
                  <input
                    type="text"
                    value={catColor}
                    onChange={(e) => setCatColor(e.target.value)}
                    className="admin-mono flex-1 rounded-md border border-[#D4DBD7] px-3 py-1.5 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Deskripsi</label>
                <textarea
                  rows={2}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
                />
              </div>

              {/* Monetization Controls */}
              <div className="space-y-3 rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-3.5">
                <div className="admin-mono text-[10px] font-bold uppercase tracking-wider text-[#16804a]">
                  MONETISASI &amp; AKSES KURIKULUM
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#2E3833]">
                    Skema Akses
                  </label>
                  <select
                    value={catAccessModel}
                    onChange={(e) => {
                      const next = e.target.value as AccessModel;
                      setCatAccessModel(next);
                      if ((next === 'one_time' || next === 'both') && catPrice === 0) {
                        setCatPrice(49000);
                      }
                    }}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs font-semibold"
                  >
                    <option value="free">Gratis (Terbuka untuk semua)</option>
                    <option value="one_time">Beli Sekali (Satuan · Akses Selamanya)</option>
                    <option value="subscription">Subscription Pro (Khusus Langganan)</option>
                    <option value="both">Fleksibel (Beli Sekali ATAU Subscription Pro)</option>
                  </select>
                </div>

                {catAccessModel !== 'free' && (
                  <div className="grid grid-cols-2 gap-3">
                    {(catAccessModel === 'one_time' || catAccessModel === 'both') && (
                      <div>
                        <label className="block text-[11px] font-semibold text-[#2E3833]">
                          Harga Beli Sekali (Rp)
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={1000}
                          value={catPrice}
                          onChange={(e) => setCatPrice(Number(e.target.value))}
                          className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                    )}
                    <div>
                      <label className="block text-[11px] font-semibold text-[#2E3833]">
                        Materi Preview Gratis
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={10}
                        value={catPreviewCount}
                        onChange={(e) => setCatPreviewCount(Number(e.target.value))}
                        className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan Kategori
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
