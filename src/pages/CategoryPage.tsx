import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, FileText, Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { ExcelSheetIcon } from '../components/BrandLogo';
import { useCms } from '../store/cmsStore';

export function CategoryPage() {
  const { state } = useCms();
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [filter, setFilter] = useState('');

  const category =
    state.categories.find((c) => c.slug === categorySlug) ?? state.categories[0];

  const filteredTopics = category.topics.filter((t) =>
    t.title.toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-[13px] text-slate-500">
        <Link to="/" className="hover:text-[#03936c]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#03936c]">{category.title}</span>
      </nav>

      {/* Category Hero Header */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#e3eee8] bg-[#f7fbf9] p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <ExcelSheetIcon size={54} />
          <div>
            <span
              className="inline-block rounded-full px-3 py-0.5 text-[11.5px] font-bold text-white"
              style={{ backgroundColor: category.accentColor }}
            >
              {category.topicCount} Topics
            </span>
            <h1 className="mt-2 text-[26px] font-extrabold leading-tight text-[#173e32] sm:text-[32px]">
              {category.title}
            </h1>
            <p className="mt-1.5 max-w-2xl text-[14.5px] text-[#5c6d64]">{category.description}</p>
          </div>
        </div>
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#cfe0d7] bg-white px-4 py-2 text-xs font-semibold text-[#173e32] hover:border-[#03936c] hover:text-[#03936c]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Semua Kategori
        </Link>
      </div>

      {/* Filter & Topics List */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={`Cari materi di ${category.title}...`}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-[#2A3141] focus:border-[#03936c] focus:outline-none"
            />
          </div>

          <div className="divide-y divide-slate-100 rounded-2xl border border-[#e8e8e8] bg-white">
            {filteredTopics.map((topic, idx) => (
              <Link
                key={topic.slug}
                to={`/artikel/${topic.slug}`}
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#f6fbf8]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf7f2] text-xs font-bold text-[#03936c]">
                    {idx + 1}
                  </span>
                  <div>
                    <h2 className="text-[15px] font-semibold text-[#2A3141] group-hover:text-[#03936c]">
                      {topic.title}
                    </h2>
                    <p className="text-xs text-slate-400">Panduan lengkap · Contoh tabel &amp; rumus siap pakai</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-[#03936c]" />
              </Link>
            ))}

            {filteredTopics.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-500">
                Tidak ada topik yang cocok dengan "{filter}".
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Other Categories */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#e8e8e8] bg-white p-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#173e32]">
              Kategori Lainnya
            </h3>
            <ul className="mt-3 space-y-1.5">
              {state.categories.slice(0, 12).map((other) => (
                <li key={other.slug}>
                  <Link
                    to={`/docs/${other.slug}`}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                      other.slug === category.slug
                        ? 'bg-[#e5f8f2] font-bold text-[#03936c]'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-[#03936c]'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FileText className="h-3.5 w-3.5 shrink-0 opacity-70" />
                      <span className="truncate">{other.title}</span>
                    </span>
                    <span className="text-xs text-slate-400">{other.topicCount}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
