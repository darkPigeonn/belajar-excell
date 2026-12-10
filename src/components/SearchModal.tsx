import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, FileText, FolderOpen, Sparkles, ArrowRight } from 'lucide-react';
import { useCms } from '../store/cmsStore';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchHit {
  type: 'Artikel' | 'Kategori' | 'XL-Test' | 'Challenge';
  title: string;
  subtitle: string;
  to: string;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { state } = useCms();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const allItems = useMemo<SearchHit[]>(() => {
    const hits: SearchHit[] = [];
    for (const cat of state.categories) {
      hits.push({
        type: 'Kategori',
        title: cat.title,
        subtitle: `${cat.topicCount} Topics — ${cat.description}`,
        to: `/docs/${cat.slug}`,
      });
      for (const topic of cat.topics) {
        hits.push({
          type: 'Artikel',
          title: topic.title,
          subtitle: cat.title,
          to: `/artikel/${topic.slug}`,
        });
      }
    }
    for (const p of state.xlTestProblems) {
      hits.push({
        type: 'XL-Test',
        title: `${p.code} — ${p.title}`,
        subtitle: `${p.level} · ${p.topic}`,
        to: `/xl-test?soal=${p.code}`,
      });
    }
    for (const c of state.challenges) {
      hits.push({
        type: 'Challenge',
        title: c.title,
        subtitle: `${c.level} · ${c.tags.join(', ')}`,
        to: `/be-challenge`,
      });
    }
    return hits;
  }, [state.categories, state.xlTestProblems, state.challenges]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.filter((item) =>
        [
          'Fungsi VLOOKUP',
          'Fungsi SUMIFS',
          'Fungsi FILTER',
          'Mulai Belajar Excel Dari Nol',
          'SBEE012 — Total Penjualan Wilayah Jakarta',
          'XLOOKUP Case Sensitive',
        ].includes(item.title)
      );
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, allItems]);

  if (!open) return null;

  const handleSelect = (to: string) => {
    onClose();
    navigate(to);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-16 sm:pt-24 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
          <Search className="h-5 w-5 text-[#03936c] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari rumus Excel (misal: VLOOKUP, SUMIFS, FILTER, LAMBDA, XL-Test)..."
            className="w-full bg-transparent text-[15px] text-[#2A3141] placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Hapus pencarian"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-50"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {query.trim() ? `Hasil pencarian (${results.length})` : 'Pencarian Populer'}
          </p>

          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              Tidak ditemukan materi untuk <span className="font-semibold text-slate-700">"{query}"</span>. Coba kata kunci seperti <span className="text-[#03936c] font-medium">VLOOKUP</span>, <span className="text-[#03936c] font-medium">SUMIF</span>, atau <span className="text-[#03936c] font-medium">Pivot</span>.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((hit, idx) => (
                <li key={`${hit.to}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(hit.to)}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#f1faf6]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          hit.type === 'Kategori'
                            ? 'bg-emerald-50 text-[#03936c]'
                            : hit.type === 'XL-Test'
                            ? 'bg-green-100 text-[#16804a]'
                            : hit.type === 'Challenge'
                            ? 'bg-amber-50 text-[#a87927]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {hit.type === 'Kategori' ? (
                          <FolderOpen className="h-4 w-4" />
                        ) : hit.type === 'Artikel' ? (
                          <FileText className="h-4 w-4" />
                        ) : (
                          <Sparkles className="h-4 w-4" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#2A3141] group-hover:text-[#03936c]">
                          {hit.title}
                        </div>
                        <div className="truncate text-xs text-slate-500">{hit.subtitle}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                        {hit.type}
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#03936c]" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
