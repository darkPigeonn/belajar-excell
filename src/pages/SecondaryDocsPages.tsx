import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Play,
  Eye,
  Clock,
  Headphones,
  Mail,
  Send,
  CheckCircle2,
  Trophy,
  BookOpen,
  Users,
  X,
  Search,
} from 'lucide-react';
import type { ScreencastItem } from '../data/practice';
import { useCms } from '../store/cmsStore';

export function FaqsPage() {
  const { state } = useCms();
  const [openId, setOpenId] = useState<string | null>(state.faqs[0]?.id ?? null);
  const [query, setQuery] = useState('');

  const items = state.faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(query.toLowerCase()) ||
      f.answer.toLowerCase().includes(query.toLowerCase()) ||
      f.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div className="rounded-2xl bg-[#d2eef1]/55 p-6 sm:p-8">
        <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1d6ce0]">
          Pusat Pertanyaan
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#173e32]">Frequently Asked Questions</h1>
        <p className="mt-1.5 text-sm text-[#4a6268]">
          Temukan jawaban cepat seputar materi PerdalamExcel, pengecekan otomatis XL-Test, dan BE-Challenge.
        </p>
        <div className="relative mt-5 max-w-lg">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pertanyaan..."
            className="w-full rounded-full border border-white bg-white py-2.5 pl-11 pr-4 text-sm shadow-2xs focus:border-[#03936c] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-3">
        {items.map((faq) => {
          const open = openId === faq.id;
          return (
            <div key={faq.id} className="overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#03936c]">
                    {faq.category}
                  </span>
                  <h2 className="mt-0.5 text-[15.5px] font-bold text-[#2A3141]">{faq.question}</h2>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                    open ? 'rotate-180 text-[#03936c]' : ''
                  }`}
                />
              </button>
              {open && (
                <div className="border-t border-slate-100 bg-[#fafdfb] px-6 py-4 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ScreencastsPage() {
  const { state } = useCms();
  const [activeVideo, setActiveVideo] = useState<ScreencastItem | null>(null);

  return (
    <div className="space-y-7">
      <div className="rounded-2xl bg-[#d4ead5]/65 p-6 sm:p-8">
        <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#16804a]">
          Tutorial Video
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#173e32]">Screencasts &amp; Video Excel</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#43614d]">
          Pelajari praktik langsung penerapan rumus modern Excel melalui panduan video singkat dan studi kasus nyata.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {state.screencasts.map((vid) => (
          <article
            key={vid.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white transition hover:border-[#03936c]/45 hover:shadow-md"
          >
            {/* Interactive Video Thumbnail */}
            <button
              type="button"
              onClick={() => setActiveVideo(vid)}
              className="group relative flex h-48 w-full flex-col items-center justify-center bg-gradient-to-br from-[#124c3a] via-[#1c6b50] to-[#2ea47a] p-6 text-center text-white"
            >
              <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold backdrop-blur-xs">
                {vid.tag}
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#03936c] shadow-lg transition-transform group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 fill-[#03936c]" />
              </span>
              <code className="mt-4 max-w-full truncate rounded-lg bg-black/25 px-3 py-1 font-mono text-[11px] text-emerald-100">
                {vid.formulaPreview}
              </code>
              <span className="absolute bottom-3 right-3 rounded bg-black/45 px-2 py-0.5 text-[11px] font-semibold">
                {vid.duration}
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h2 className="text-lg font-extrabold text-[#2A3141]">{vid.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{vid.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500">
                <span className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {vid.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" /> {vid.views}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="font-bold text-[#03936c] hover:underline"
                >
                  Tonton Ringkasan →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#03936c] px-6 py-4 text-white">
              <div>
                <span className="text-xs font-bold text-emerald-100">{activeVideo.tag}</span>
                <h3 className="text-lg font-extrabold">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <div className="rounded-xl bg-[#115b4a] p-4 font-mono text-sm text-[#def5e1]">
                {activeVideo.formulaPreview}
              </div>
              <p className="text-sm leading-relaxed text-slate-600">{activeVideo.description}</p>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#173e32]">
                  Poin Utama Video Ini
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700 list-disc list-inside">
                  {activeVideo.keyTakeaways.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SupportPage() {
  const { addTicket } = useCms();
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Kendala Rumus / Materi Excel');
  const [message, setMessage] = useState('');

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="rounded-2xl bg-[#e5eaf0]/75 p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1d6ce0]">
          <Headphones className="h-3.5 w-3.5" /> Pusat Bantuan
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#173e32]">Butuh Bantuan Belajar Excel?</h1>
        <p className="mt-1.5 text-sm text-[#4e5d6c]">
          Kirim pertanyaan rumus, laporan kendala XL-Test, atau saran materi baru langsung kepada tim PerdalamExcel.
        </p>
      </div>

      {sent ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#16804a]" />
          <h2 className="mt-3 text-xl font-extrabold text-[#173e32]">Tiket Bantuan Terkirim!</h2>
          <p className="mt-1 text-sm text-[#4a6658]">
            Terima kasih telah menghubungi PerdalamExcel. Pesan kamu juga langsung tercatat di Inbox Admin.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-4 rounded-full bg-[#03936c] px-6 py-2 text-xs font-bold text-white"
          >
            Kirim Pertanyaan Lain
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTicket({ source: 'Bantuan', name, email, topic, message });
            setName('');
            setEmail('');
            setMessage('');
            setSent(true);
          }}
          className="space-y-4 rounded-2xl border border-[#e8e8e8] bg-white p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#2A3141]">Nama</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap kamu"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#03936c] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#2A3141]">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kamu@email.com"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#03936c] focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2A3141]">Topik Bantuan</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-[#03936c] focus:outline-none"
            >
              <option>Kendala Rumus / Materi Excel</option>
              <option>Pengecekan Otomatis XL-Test</option>
              <option>BE-Challenge &amp; Pattern Challenge</option>
              <option>Akun Member &amp; Produk</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2A3141]">Detail Pertanyaan</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ceritakan kendala atau rumus Excel yang sedang kamu kerjakan..."
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#03936c] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#03936c] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#027b5a]"
          >
            <Send className="h-4 w-4" /> Kirim Pesan Bantuan
          </button>
        </form>
      )}
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="rounded-2xl border border-[#d5eadd] bg-gradient-to-br from-[#f3faf5] to-white p-6 sm:p-9">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e4f8f2] px-3.5 py-1 text-xs font-bold text-[#03936c]">
          <Trophy className="h-3.5 w-3.5" /> Tentang PerdalamExcel
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#173e32] sm:text-4xl">
          Belajar Excel Gratis Bersama Juara Excel Indonesia
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#4b6156]">
          PerdalamExcel adalah portal pembelajaran Microsoft Excel dan Google Sheets berbahasa
          Indonesia yang dirintis oleh <strong>Andi Setiadi</strong> (Juara Indonesia Excel
          Championship 2026). Misi kami adalah membantu pelajar, pencari kerja, dan profesional
          menguasai Excel dari nol hingga tingkat mahir secara terstruktur dan gratis.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { icon: BookOpen, num: '24+', label: 'Kategori Panduan Terstruktur' },
          { icon: Trophy, num: '4 Mode', label: 'Latihan Interaktif & Evaluasi' },
          { icon: Users, num: '100% Gratis', label: 'Akses Materi Dasar hingga Mahir' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-[#e8e8e8] bg-white p-5">
            <stat.icon className="h-5 w-5 text-[#03936c]" />
            <div className="mt-2.5 text-2xl font-black text-[#173e32]">{stat.num}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/artikel/mulai-belajar-excel-dari-nol"
          className="rounded-full bg-[#03936c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#027b5a]"
        >
          Mulai Belajar dari Nol
        </Link>
        <Link
          to="/xl-test"
          className="rounded-full border border-[#03936c] px-6 py-2.5 text-sm font-bold text-[#03936c] hover:bg-[#e5f8f2]"
        >
          Coba XL-Test
        </Link>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { addTicket } = useCms();
  const [done, setDone] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-[#e3ece6] bg-[#f7fbf9] p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#03936c]">
          <Mail className="h-3.5 w-3.5" /> Hubungi Kami
        </span>
        <h1 className="mt-3 text-3xl font-black text-[#173e32]">Contact PerdalamExcel</h1>
        <p className="mt-1.5 text-sm text-[#55695f]">
          Untuk kerja sama pelatihan corporate, undangan workshop, atau pertanyaan umum, silakan kirim pesan di bawah ini.
        </p>
      </div>

      {done ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#16804a]" />
          <h2 className="mt-3 text-lg font-extrabold text-[#173e32]">Pesan Kamu Sudah Diterima!</h2>
          <p className="mt-1 text-sm text-slate-600">Kami akan segera merespons pesan kamu melalui Inbox Admin.</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTicket({ source: 'Contact', name, email, topic: subject, message });
            setName('');
            setEmail('');
            setSubject('');
            setMessage('');
            setDone(true);
          }}
          className="space-y-4 rounded-2xl border border-[#e8e8e8] bg-white p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Anda"
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#03936c] focus:outline-none"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Alamat Email"
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#03936c] focus:outline-none"
            />
          </div>
          <input
            required
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subjek Pesan"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#03936c] focus:outline-none"
          />
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis pesan Anda..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#03936c] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-[#03936c] px-7 py-3 text-sm font-bold text-white hover:bg-[#027b5a]"
          >
            Kirim Pesan
          </button>
        </form>
      )}
    </div>
  );
}
