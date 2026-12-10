import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Table2,
  Trophy,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { HeroIllustration } from '../components/HeroIllustration';
import { ExcelSheetIcon } from '../components/BrandLogo';
import { useCms } from '../store/cmsStore';

export function HomePage() {
  const { state } = useCms();
  const [showAllDocs, setShowAllDocs] = useState(false);

  const visibleCategories = showAllDocs ? state.categories : state.categories.slice(0, 12);
  const { settings } = state;

  return (
    <div className="space-y-12">
      {/* SECTION 1: HERO BANNER */}
      <section className="relative overflow-hidden rounded-2xl border border-[#e3f5ef] bg-[#F4FBF8]">
        {/* Background illustration */}
        <div className="pointer-events-none absolute inset-0">
          <HeroIllustration />
        </div>
        {/* Left legibility veil for mobile/tablet */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F9FEFC]/95 via-[#F4FBF8]/80 to-transparent lg:from-[#F9FEFC]/92 lg:via-[#F4FBF8]/35 lg:to-transparent" />

        <div className="relative z-10 max-w-[540px] px-6 py-10 sm:px-9 sm:py-12 lg:px-11 lg:py-14">
          <span className="inline-flex items-center rounded-full bg-[#E4F8F2] px-4 py-1.5 text-[13px] font-medium text-[#2D8776] shadow-2xs">
            {settings.heroBadge}
          </span>

          <h1 className="mt-4 text-[32px] font-black leading-[1.15] tracking-tight text-[#242424] sm:text-[42px] lg:text-[44px]">
            {settings.heroTitleLine1}
          </h1>
          <h2 className="text-[28px] font-black leading-[1.18] tracking-tight text-[#48c9b8] sm:text-[36px] lg:text-[38px] whitespace-normal lg:whitespace-nowrap">
            {settings.heroTitleLine2}
          </h2>

          <p className="mt-4 max-w-[390px] text-[14px] font-medium leading-[1.65] text-[#505050] sm:text-[15px]">
            {settings.heroDescription}
          </p>
        </div>
      </section>

      {/* SECTION 2: PILIH CARA BELAJARMU (#be-learning) */}
      <section id="be-learning" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#16804a]">
              PILIH CARA BELAJARMU
            </p>
            <h2 className="mt-1 text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#173e32] sm:text-[32px]">
              Mau latihan apa hari ini?
            </h2>
            <p className="mt-1.5 text-[14.5px] text-[#77847d]">
              Mulai dari satu soal. Temukan tantangan yang pas untukmu.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#dce6df] bg-[#f7fbf8] px-4 py-1.5 text-[13px] font-semibold text-[#173e32]">
            <Layers className="h-4 w-4 text-[#16804a]" />
            4 pilihan latihan
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Card 1: XL-Test */}
          <div className="group flex flex-col justify-between rounded-2xl border border-[#dce6df] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16804a]/45 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5ed] text-[#16804a]">
                  <Table2 className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#eaf5ed] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#16804a]">
                  Latihan mandiri
                </span>
              </div>
              <h3 className="mt-4 text-[18px] font-extrabold tracking-tight text-[#173e32]">
                XL-Test
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#77847d]">
                Asah formula dari Easy hingga Championship, lalu cek hasil pekerjaanmu.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#eef3ef] pt-3.5 text-[13px] font-bold">
              <Link
                to="/xl-test"
                className="inline-flex items-center gap-1 text-[#16804a] transition group-hover:gap-1.5"
              >
                Pilih soal <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/xl-test?tab=riwayat" className="text-[#77847d] hover:text-[#16804a]">
                Riwayat
              </Link>
            </div>
          </div>

          {/* Card 2: BE-Challenge */}
          <div className="group flex flex-col justify-between rounded-2xl border border-[#dce6df] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#a87927]/45 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#faf2e2] text-[#a87927]">
                  <Trophy className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#faf2e2] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#a87927]">
                  Komunitas
                </span>
              </div>
              <h3 className="mt-4 text-[18px] font-extrabold tracking-tight text-[#173e32]">
                BE-Challenge
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#77847d]">
                Uji ide, bagikan rumus, dan pelajari beragam solusi dari komunitas.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#eef3ef] pt-3.5 text-[13px] font-bold">
              <Link
                to="/be-challenge"
                className="inline-flex items-center gap-1 text-[#a87927] transition group-hover:gap-1.5"
              >
                Lihat tantangan <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 3: Pattern Challenge (Highlighted Teal Card) */}
          <div className="group flex flex-col justify-between rounded-2xl border border-[#cce3d3] bg-gradient-to-b from-white via-white to-[#f5fbf7] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25816c]/55 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e4f3ea]">
                  <span className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#16804a]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#48c9b8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                  </span>
                </span>
                <span className="rounded-full bg-[#e4f3ea] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#25816c]">
                  Conditional Formatting
                </span>
              </div>
              <h3 className="mt-4 text-[18px] font-extrabold tracking-tight text-[#173e32]">
                Pattern Challenge
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#77847d]">
                Bentuk pola warna di Excel, lalu kirim SecretKey untuk mengecek hasilnya.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#dfeee4] pt-3.5 text-[13px] font-bold">
              <Link
                to="/pattern-challenge"
                className="inline-flex items-center gap-1 text-[#25816c] transition group-hover:gap-1.5"
              >
                Pilih soal <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 4: Mini-Task */}
          <div className="group flex flex-col justify-between rounded-2xl border border-[#dce6df] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#397eaa]/45 hover:shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf1f8] text-[#397eaa]">
                  <Zap className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#eaf1f8] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#397eaa]">
                  Latihan singkat
                </span>
              </div>
              <h3 className="mt-4 text-[18px] font-extrabold tracking-tight text-[#173e32]">
                Mini-Task
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#77847d]">
                Pahami satu konsep Excel melalui latihan singkat dan terarah.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#eef3ef] pt-3.5 text-[13px] font-bold">
              <Link
                to="/mini-task"
                className="inline-flex items-center gap-1 text-[#397eaa] transition group-hover:gap-1.5"
              >
                Mulai latihan <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/mini-task?tab=riwayat" className="text-[#77847d] hover:text-[#397eaa]">
                Riwayat
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PANDUAN BELAJAR EXCEL (#be-learning-header) */}
      <section
        id="be-learning-header"
        className="rounded-2xl border border-[#e3ece6] bg-gradient-to-br from-[#fafdfb] to-white p-6 sm:p-8"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e5f3e9] text-[#16804a]">
            <BookOpen className="h-4 w-4" />
          </span>
          <span className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#16804a]">
            PANDUAN BELAJAR EXCEL
          </span>
        </div>

        <h2 className="mt-3 text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-[#173e32] sm:text-[34px]">
          Belajar Excel, langkah demi langkah
        </h2>

        <p className="mt-2.5 max-w-3xl text-[14.5px] leading-relaxed text-[#5c6d64] sm:text-[15px]">
          Pelajari Excel secara bertahap, mulai dari dasar hingga fungsi dan teknik yang lebih
          lanjut. Materi disusun berurutan agar kamu bisa memahami setiap konsep dan membangun
          keterampilan Excel dengan lebih terarah.
        </p>

        {/* Champion Highlight Strip */}
        <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#d5eadd] bg-[#f3faf5] px-4 py-2.5 text-[13.5px] text-[#39745a]">
          <Trophy className="h-4 w-4 text-[#d97706] shrink-0" />
          <span>
            Belajar bersama <strong className="font-bold text-[#16804a]">{settings.championHighlight}</strong>
          </span>
        </div>

        {/* 3 Feature Checkmark Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] font-medium text-[#395548]">
          {['Materi terstruktur', 'Belajar sesuai progres', 'Mulai dari dasar'].map((pill) => (
            <span key={pill} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#16804a]" />
              {pill}
            </span>
          ))}
        </div>
      </section>

      {/* SECTION 4: KNOWLEDGE BASE CATEGORY GRID (2 COLUMNS, 12 INITIAL -> 24 ON MORE DOCS) */}
      <section aria-label="Kategori Panduan Excel" className="space-y-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((cat) => (
            <article
              key={cat.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e8e8e8] bg-white p-6 transition-all duration-200 hover:border-[#cde3d8] hover:shadow-[0_8px_28px_rgba(3,147,108,0.07)]"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start gap-4">
                  <ExcelSheetIcon size={46} />
                  <div className="min-w-0">
                    <Link
                      to={`/docs/${cat.slug}`}
                      className="text-[19px] font-extrabold leading-snug text-[#2A3141] transition-colors hover:text-[#03936c]"
                    >
                      {cat.title}
                    </Link>
                    <p className="mt-0.5 text-[13px] font-medium text-[#7b8794]">
                      {cat.topicCount} Topics
                    </p>
                  </div>
                </div>

                {/* Top 4 Topic Links */}
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {cat.topics.slice(0, 4).map((topic) => (
                    <li key={topic.slug}>
                      <Link
                        to={`/artikel/${topic.slug}`}
                        className="group flex items-start gap-2.5 text-[14.5px] leading-snug text-[#465161] transition-colors hover:text-[#03936c]"
                      >
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#03936c]" />
                        <span className="line-clamp-2">{topic.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* View More colored outline button (shown when topicCount > 4) */}
              {cat.topicCount > 4 && (
                <div className="mt-6">
                  <Link
                    to={`/docs/${cat.slug}`}
                    style={{
                      borderColor: cat.accentColor,
                      color: cat.accentColor,
                    }}
                    className="inline-flex items-center gap-2 rounded-full border-[1.5px] px-5 py-2 text-[13px] font-semibold transition-all hover:opacity-85 hover:shadow-xs"
                  >
                    View More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* More Docs Toggle Button */}
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setShowAllDocs((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full bg-[#03936c] px-8 py-3 text-[14.5px] font-semibold text-white shadow-sm transition-all hover:bg-[#027b5a] hover:shadow-md"
          >
            {showAllDocs ? (
              <>
                Show Less Docs
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                More Docs
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
