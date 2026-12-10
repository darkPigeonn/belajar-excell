import { useState } from 'react';
import { Save, RotateCcw, Download } from 'lucide-react';
import { useCms } from '../../store/cmsStore';

export function AdminSettingsTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const { state, updateSettings, resetAllData } = useCms();
  const [form, setForm] = useState(state.settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    onNotify('Konfigurasi situs disimpan dan langsung aktif di halaman publik.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'belajarexcel-cms-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Backup JSON berhasil diunduh.');
  };

  const handleReset = () => {
    resetAllData();
    onNotify('Seluruh data CMS dikembalikan ke setelan awal.');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="border-b border-[#E4E7E5] pb-4">
        <div className="admin-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#16804a]">
          SITE CONFIGURATION
        </div>
        <h2 className="mt-0.5 text-lg font-extrabold text-[#111815]">Pengaturan Situs &amp; Hero</h2>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-md border border-[#E4E7E5] bg-white p-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#2E3833]">Badge Hero Banner</label>
            <input
              type="text"
              value={form.heroBadge}
              onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#2E3833]">Highlight Juara Excel</label>
            <input
              type="text"
              value={form.championHighlight}
              onChange={(e) => setForm({ ...form, championHighlight: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#2E3833]">Judul Hero Baris 1</label>
            <input
              type="text"
              value={form.heroTitleLine1}
              onChange={(e) => setForm({ ...form, heroTitleLine1: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#2E3833]">Judul Hero Baris 2</label>
            <input
              type="text"
              value={form.heroTitleLine2}
              onChange={(e) => setForm({ ...form, heroTitleLine2: e.target.value })}
              className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#2E3833]">Deskripsi Hero Banner</label>
          <textarea
            rows={2}
            value={form.heroDescription}
            onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
            className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#2E3833]">
            Banner Pengumuman Atas (opsional)
          </label>
          <input
            type="text"
            value={form.announcementBanner}
            onChange={(e) => setForm({ ...form, announcementBanner: e.target.value })}
            placeholder="Kosongkan jika tidak ingin menampilkan banner pengumuman..."
            className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#2E3833]">Copyright Footer</label>
          <input
            type="text"
            value={form.copyrightText}
            onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
            className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
          />
        </div>

        <label className="flex cursor-pointer items-center justify-between rounded-md border border-[#E4E7E5] bg-[#FAFBFB] px-4 py-3">
          <div>
            <div className="text-xs font-bold text-[#111815]">Tombol Melayang WhatsApp</div>
            <div className="text-[11px] text-[#6B7872]">
              Tampilkan widget chat bantuan di pojok kanan bawah situs publik
            </div>
          </div>
          <input
            type="checkbox"
            checked={form.showWhatsAppButton}
            onChange={(e) => setForm({ ...form, showWhatsAppButton: e.target.checked })}
            className="h-4 w-4 accent-[#16804a]"
          />
        </label>

        <div className="flex justify-end border-t border-[#ECEFEF] pt-3">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#111815] px-5 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
          >
            <Save className="h-3.5 w-3.5" /> Simpan Konfigurasi
          </button>
        </div>
      </form>

      <div className="flex flex-col justify-between gap-4 rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#111815]">
            Backup &amp; Reset Data CMS
          </h3>
          <p className="mt-0.5 text-xs text-[#6B7872]">
            Ekspor seluruh data ke JSON atau kembalikan data awal BelajarExcel.id.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D4DBD7] bg-white px-3.5 py-2 text-xs font-semibold text-[#111815] hover:border-[#16804a]"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Default
          </button>
        </div>
      </div>
    </div>
  );
}
