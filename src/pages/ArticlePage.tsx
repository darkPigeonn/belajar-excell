import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  ChevronDown,
  Copy,
  Check,
  Clock,
  Calendar,
  User,
  Lightbulb,
  Keyboard,
  ArrowLeft,
  ArrowRight,
  List,
  Lock,
  Crown,
  ShoppingBag,
} from 'lucide-react';
import { useCms } from '../store/cmsStore';
import { formatRupiah, getAccessBadgeMeta } from '../data/monetization';
import { CurriculumCheckoutModal } from '../components/CurriculumCheckoutModal';

export function ArticlePage() {
  const { state, getArticle, hasArticleAccess } = useCms();
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const article = getArticle(articleSlug ?? 'fungsi-vlookup');
  const ctx = (() => {
    for (const cat of state.categories) {
      const index = cat.topics.findIndex((t) => t.slug === article.slug);
      if (index !== -1) return { category: cat, topic: cat.topics[index], index };
    }
    return null;
  })();

  const [tocOpen, setTocOpen] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState<'one_time' | 'subscription'>('one_time');

  const isLocked = ctx ? !hasArticleAccess(ctx.category, ctx.index) : false;
  const accessBadge = ctx
    ? getAccessBadgeMeta(ctx.category.accessModel, ctx.category.price)
    : null;

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const prevTopic = ctx && ctx.index > 0 ? ctx.category.topics[ctx.index - 1] : null;
  const nextTopic =
    ctx && ctx.index < ctx.category.topics.length - 1 ? ctx.category.topics[ctx.index + 1] : null;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-[13px] text-slate-500">
        <Link to="/" className="hover:text-[#03936c]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/docs/${article.categorySlug}`} className="hover:text-[#03936c]">
          {article.categoryTitle}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#03936c]">{article.title}</span>
      </nav>

      {/* Article Header */}
      <header className="space-y-4 border-b border-slate-100 pb-6">
        <h1 className="text-[28px] font-black leading-tight tracking-tight text-[#2A3141] sm:text-[36px]">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-500">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#173e32]">
            <User className="h-3.5 w-3.5 text-[#03936c]" />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            Updated on {article.updatedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {article.readTime}
          </span>
        </div>

        <p className="rounded-xl border-l-4 border-[#03936c] bg-[#f4fbf8] px-4 py-3.5 text-[14.5px] leading-relaxed text-[#2c4a3e]">
          {article.summary}
        </p>
      </header>

      {/* Collapsible Table of Contents */}
      <div className="overflow-hidden rounded-xl border border-[#dce6df] bg-[#fafdfb]">
        <button
          type="button"
          onClick={() => setTocOpen((v) => !v)}
          className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-bold text-[#173e32]"
        >
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-[#03936c]" />
            Table of Contents
          </span>
          <ChevronDown
            className={`h-4 w-4 text-slate-500 transition-transform ${tocOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {tocOpen && (
          <ol className="space-y-1.5 border-t border-[#e5efe8] px-6 py-3.5 text-[13.5px] font-medium text-[#345446] list-decimal list-inside">
            <li>
              <a href="#pengertian" className="hover:text-[#03936c] hover:underline">
                Penjelasan &amp; Fungsi Utama
              </a>
            </li>
            <li>
              <a href="#sintaks" className="hover:text-[#03936c] hover:underline">
                Sintaks &amp; Penjelasan Argumen
              </a>
            </li>
            <li>
              <a href="#contoh" className="hover:text-[#03936c] hover:underline">
                Contoh Studi Kasus &amp; Tabel Excel
              </a>
            </li>
            <li>
              <a href="#tips" className="hover:text-[#03936c] hover:underline">
                Tips Penting &amp; Shortcut
              </a>
            </li>
          </ol>
        )}
      </div>

      {/* Intro Section */}
      <section id="pengertian" className="space-y-4">
        <h2 className="text-[21px] font-extrabold text-[#173e32]">Penjelasan &amp; Fungsi Utama</h2>
        {(isLocked ? article.intro.slice(0, 1) : article.intro).map((para, i) => (
          <p key={i} className="text-[15px] leading-[1.75] text-[#3b4656]">
            {para}
          </p>
        ))}
      </section>

      {isLocked && ctx ? (
        <section className="overflow-hidden rounded-2xl border-2 border-[#0F1F18] bg-white shadow-md">
          <div className="bg-[#0F1F18] px-6 py-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="be-mono inline-flex items-center gap-1.5 rounded bg-[#F59E0B] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#0F172A]">
                <Lock className="h-3 w-3" /> MATERI PREMIUM TERKUNCI
              </span>
              {accessBadge && (
                <span className="be-mono text-xs font-bold text-emerald-300">
                  {accessBadge.label}
                </span>
              )}
            </div>
            <h2 className="mt-2.5 text-xl font-extrabold">
              Buka sintaks lengkap, tabel studi kasus &amp; contoh formula {article.title}
            </h2>
          </div>

          <div className="space-y-5 p-6">
            <p className="text-sm leading-relaxed text-slate-600">
              Artikel ini termasuk dalam kurikulum premium{' '}
              <strong className="text-[#0F172A]">{ctx.category.title}</strong> ({ctx.category.topicCount}{' '}
              materi). Pilih cara akses yang paling sesuai untuk langsung membuka halaman ini:
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(ctx.category.accessModel === 'one_time' || ctx.category.accessModel === 'both') && (
                <div className="flex flex-col justify-between rounded-xl border-2 border-[#2563EB] bg-[#EFF6FF]/60 p-4">
                  <div>
                    <span className="be-mono text-[10px] font-bold uppercase text-[#1D4ED8]">
                      BELI SEKALI · SELAMANYA
                    </span>
                    <div className="be-mono mt-1 text-2xl font-extrabold text-[#0F172A]">
                      {formatRupiah(ctx.category.price ?? 49000)}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      Buka seluruh {ctx.category.topicCount} materi di {ctx.category.title} tanpa
                      biaya bulanan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutMode('one_time');
                      setCheckoutOpen(true);
                    }}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] py-2.5 text-xs font-bold text-white transition hover:bg-blue-700"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> Beli Kurikulum Ini
                  </button>
                </div>
              )}

              {(ctx.category.accessModel === 'subscription' ||
                ctx.category.accessModel === 'both') && (
                <div className="flex flex-col justify-between rounded-xl border-2 border-[#16A34A] bg-[#ECFDF5]/60 p-4">
                  <div>
                    <span className="be-mono text-[10px] font-bold uppercase text-[#15803D]">
                      LANGGANAN PRO · SEMUA MODUL
                    </span>
                    <div className="be-mono mt-1 text-2xl font-extrabold text-[#0F172A]">
                      Mulai Rp49.000
                      <span className="text-xs font-semibold text-slate-500">/bln</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      Buka semua kurikulum berbayar, studi kasus, PowerPivot &amp; LAMBDA sekaligus.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutMode('subscription');
                      setCheckoutOpen(true);
                    }}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] py-2.5 text-xs font-bold text-white transition hover:bg-[#15803D]"
                  >
                    <Crown className="h-3.5 w-3.5" /> Berlangganan Pro
                  </button>
                </div>
              )}
            </div>
          </div>

          <CurriculumCheckoutModal
            open={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
            category={ctx.category}
            initialMode={checkoutMode}
          />
        </section>
      ) : (
        <>
      {/* Syntax & Parameters */}
      <section id="sintaks" className="space-y-4">
        <h2 className="text-[21px] font-extrabold text-[#173e32]">Sintaks Rumus</h2>

        <div className="be-formula-block relative overflow-x-auto rounded-xl px-5 py-4 shadow-xs">
          <div className="flex items-center justify-between gap-4">
            <code className="text-[14px] sm:text-[15px]">{article.syntax}</code>
            <button
              type="button"
              onClick={() => copyText('syntax', article.syntax)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/25"
            >
              {copiedId === 'syntax' ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </>
              )}
            </button>
          </div>
        </div>

        <ul className="space-y-2.5 pt-2">
          {article.parameters.map((param) => (
            <li
              key={param.name}
              className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-3"
            >
              <div className="flex items-center gap-2 shrink-0">
                <code className="be-inline-code font-semibold">{param.name}</code>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10.5px] font-bold uppercase ${
                    param.required
                      ? 'bg-emerald-100 text-[#16804a]'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {param.required ? 'Wajib' : 'Opsional'}
                </span>
              </div>
              <span className="text-[14px] text-slate-600">{param.description}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Examples with Excel Grid Preview */}
      <section id="contoh" className="space-y-6">
        <h2 className="text-[21px] font-extrabold text-[#173e32]">Contoh Penerapan di Excel</h2>

        {article.examples.map((ex, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-[#dce6df] bg-white shadow-2xs"
          >
            <div className="border-b border-[#e8f0ea] bg-[#f7fbf8] px-5 py-4">
              <h3 className="text-[16px] font-bold text-[#173e32]">{ex.title}</h3>
              <p className="mt-1 text-[13.5px] text-slate-600">{ex.description}</p>
            </div>

            {/* Simulated Excel Table */}
            <div className="overflow-x-auto p-5">
              <table className="w-full border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="bg-[#217346] text-white">
                    <th className="w-10 border border-[#1a5c38] px-2.5 py-2 text-center text-xs font-semibold">
                      #
                    </th>
                    {ex.tableHeaders.map((h) => (
                      <th key={h} className="border border-[#1a5c38] px-3.5 py-2 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ex.tableRows.map((row, rIdx) => (
                    <tr key={rIdx} className="even:bg-[#f9fcfb]">
                      <td className="border border-slate-200 bg-slate-50 px-2.5 py-2 text-center text-xs font-semibold text-slate-500">
                        {rIdx + 2}
                      </td>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="border border-slate-200 px-3.5 py-2 text-slate-700">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Formula & Output Bar */}
              <div className="mt-4 flex flex-col gap-3 rounded-xl bg-[#115b4a] p-4 text-[#def5e1] sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200/80">
                    Formula Excel
                  </span>
                  <div className="font-mono text-sm font-medium">{ex.formula}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white/15 px-3.5 py-2 text-right">
                    <div className="text-[10px] uppercase tracking-wider text-emerald-100">Hasil</div>
                    <div className="text-sm font-extrabold text-white">{ex.result}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(`ex-${idx}`, ex.formula)}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/25"
                  >
                    {copiedId === `ex-${idx}` ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedId === `ex-${idx}` ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Tips & Shortcuts */}
      <section id="tips" className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-[#d5eadd] bg-[#f3faf5] p-5">
          <h3 className="flex items-center gap-2 text-[15px] font-extrabold text-[#16804a]">
            <Lightbulb className="h-4 w-4" />
            Tips Praktis Juara Excel
          </h3>
          <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-[#2c4e3e] list-disc list-inside">
            {article.tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="flex items-center gap-2 text-[15px] font-extrabold text-[#2A3141]">
            <Keyboard className="h-4 w-4 text-[#03936c]" />
            Shortcut Terkait
          </h3>
          <div className="mt-3 space-y-3">
            {(article.shortcuts ?? [{ keys: ['F4'], label: 'Kunci referensi cell absolut ($)' }]).map(
              (sc, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-[13.5px]">
                  <span className="text-slate-600">{sc.label}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    {sc.keys.map((k) => (
                      <kbd key={k} className="be-kbd">
                        {k}
                      </kbd>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
          <div className="mt-4 border-t border-slate-100 pt-3">
            <Link
              to="/xl-test"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#03936c] hover:underline"
            >
              Langsung uji pemahamanmu di XL-Test <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
        </>
      )}

      {/* Prev / Next Navigation */}
      <nav className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2">
        {prevTopic ? (
          <Link
            to={`/artikel/${prevTopic.slug}`}
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-[#03936c] hover:bg-[#f7fbf9]"
          >
            <ArrowLeft className="h-4 w-4 text-[#03936c] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase text-slate-400">Sebelumnya</div>
              <div className="truncate text-sm font-bold text-[#2A3141]">{prevTopic.title}</div>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {nextTopic && (
          <Link
            to={`/artikel/${nextTopic.slug}`}
            className="flex items-center justify-end gap-3 rounded-xl border border-slate-200 p-4 text-right transition hover:border-[#03936c] hover:bg-[#f7fbf9]"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase text-slate-400">Selanjutnya</div>
              <div className="truncate text-sm font-bold text-[#2A3141]">{nextTopic.title}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#03936c] shrink-0" />
          </Link>
        )}
      </nav>
    </div>
  );
}
