import { useEffect, useRef, useState } from 'react';
import { Save, RotateCcw, Download, Upload, Trash2, AlertTriangle, Database, RefreshCw } from 'lucide-react';
import { useCms } from '../../store/cmsStore';

export function AdminSettingsTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const {
    state,
    dbStatus,
    lastSyncedAt,
    syncNow,
    updateSettings,
    importCmsState,
    clearAuditLogs,
    resetAllData,
  } = useCms();
  const [form, setForm] = useState(state.settings);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setForm(state.settings);
  }, [state.settings]);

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
    a.download = `perdalamexcel-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Backup JSON berhasil diunduh.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = importCmsState(text);
      if (res.ok) {
        setImportError('');
        onNotify('Backup JSON berhasil dipulihkan ke CMS.');
      } else {
        setImportError(res.error ?? 'Gagal mengimpor JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    resetAllData();
    setConfirmReset(false);
    onNotify('Seluruh data CMS dikembalikan ke setelan awal.');
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left 7 Cols: Site Config + Backup/Import/Reset */}
      <div className="space-y-6 lg:col-span-7">
        <div className="border-b border-slate-100 pb-4">
          <span className="admin-mono inline-block rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
            SITE CONFIGURATION
          </span>
          <h2 className="mt-1.5 text-lg font-extrabold text-[#0F172A]">
            Pengaturan Situs &amp; Hero
          </h2>
        </div>

        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-md border border-[#E4E7E5] bg-white p-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#2E3833]">
                Badge Hero Banner
              </label>
              <input
                type="text"
                value={form.heroBadge}
                onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2E3833]">
                Highlight Juara Excel
              </label>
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
              <label className="block text-xs font-semibold text-[#2E3833]">
                Judul Hero Baris 1
              </label>
              <input
                type="text"
                value={form.heroTitleLine1}
                onChange={(e) => setForm({ ...form, heroTitleLine1: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2E3833]">
                Judul Hero Baris 2
              </label>
              <input
                type="text"
                value={form.heroTitleLine2}
                onChange={(e) => setForm({ ...form, heroTitleLine2: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2E3833]">
              Deskripsi Hero Banner
            </label>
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

          <div className="flex justify-end border-t border-slate-100 pt-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-5 py-2.5 text-xs font-bold text-white shadow-2xs hover:bg-[#15803D]"
            >
              <Save className="h-3.5 w-3.5" /> Simpan Konfigurasi
            </button>
          </div>
        </form>

        {/* MongoDB Live Sync Status Strip */}
        <div className="flex flex-col justify-between gap-3 rounded-md border border-[#E4E7E5] bg-white p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                dbStatus === 'connected'
                  ? 'border-[#C6DFD0] bg-[#F2F8F5] text-[#16804a]'
                  : 'border-[#E4E7E5] bg-[#FAFBFB] text-[#6B7872]'
              }`}
            >
              <Database className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#111815]">Koneksi Database MongoDB</span>
                <span
                  className={`admin-mono rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    dbStatus === 'connected'
                      ? 'bg-[#EAF3EE] text-[#16804a]'
                      : dbStatus === 'syncing'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {dbStatus === 'connected'
                    ? 'TERHUBUNG'
                    : dbStatus === 'syncing'
                    ? 'MENYINKRONKAN...'
                    : 'MODE LOKAL'}
                </span>
              </div>
              <p className="mt-0.5 text-[11.5px] text-[#6B7872]">
                {dbStatus === 'connected'
                  ? `Perubahan otomatis tersimpan ke MongoDB (terakhir sync: ${lastSyncedAt ?? 'baru saja'}).`
                  : 'Jalankan "npm run server" agar CMS tersinkronisasi langsung ke MongoDB.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={async () => {
              const ok = await syncNow();
              onNotify(
                ok
                  ? 'Seluruh data CMS berhasil disinkronkan ke MongoDB.'
                  : 'Server MongoDB API belum aktif (http://127.0.0.1:4000).'
              );
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#D4DBD7] bg-[#FAFBFB] px-3 py-1.5 text-xs font-semibold text-[#111815] hover:border-[#16804a] hover:text-[#16804a]"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Sync MongoDB
          </button>
        </div>

        {/* Backup, Import & Safe Reset */}
        <div className="space-y-3 rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#111815]">
                Backup, Import &amp; Reset CMS
              </h3>
              <p className="mt-0.5 text-xs text-[#6B7872]">
                Ekspor/pulihkan seluruh state CMS dalam format JSON atau kembalikan data awal.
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
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4DBD7] bg-white px-3.5 py-2 text-xs font-semibold text-[#111815] hover:border-[#16804a]"
              >
                <Upload className="h-3.5 w-3.5" /> Import JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="hidden"
              />
              {!confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Default
                </button>
              )}
            </div>
          </div>

          {importError && (
            <p className="border-l-2 border-rose-600 pl-2.5 text-xs font-semibold text-rose-700">
              {importError}
            </p>
          )}

          {confirmReset && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-rose-200 bg-rose-50/90 px-4 py-3 text-xs">
              <span className="flex items-center gap-2 font-semibold text-rose-800">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                Yakin reset semua perubahan CMS ke data awal?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded border border-[#D4DBD7] bg-white px-3 py-1 font-semibold text-[#2E3833]"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded bg-rose-600 px-3 py-1 font-semibold text-white hover:bg-rose-700"
                >
                  Ya, Reset Sekarang
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right 5 Cols: Audit Log Trail */}
      <div className="lg:col-span-5">
        <div className="rounded-md border border-[#E4E7E5] bg-white">
          <div className="flex items-center justify-between border-b border-[#E4E7E5] bg-[#FAFBFB] px-4 py-3">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#111815]">
                Audit Log Aktivitas ({state.auditLogs.length})
              </h3>
              <p className="text-[11px] text-[#7A8680]">
                Catatan perubahan real-time dari Console Admin
              </p>
            </div>
            {state.auditLogs.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearAuditLogs();
                  onNotify('Log aktivitas dibersihkan.');
                }}
                className="inline-flex items-center gap-1 rounded border border-[#D4DBD7] bg-white px-2 py-1 text-[10.5px] font-semibold text-[#5A6560] hover:border-rose-300 hover:text-rose-600"
              >
                <Trash2 className="h-3 w-3" /> Bersihkan
              </button>
            )}
          </div>

          <ul className="max-h-[540px] divide-y divide-[#ECEFEF] overflow-y-auto">
            {state.auditLogs.map((log) => (
              <li key={log.id} className="px-4 py-3 text-xs hover:bg-[#FAFBFB]">
                <div className="admin-mono flex items-center justify-between gap-2 text-[10px]">
                  <span className="rounded border border-[#D5E2DA] bg-[#F2F8F5] px-1.5 py-0.5 font-semibold text-[#16804a]">
                    {log.module.toUpperCase()} · {log.action.toUpperCase()}
                  </span>
                  <span className="text-[#839089]">{log.timestamp}</span>
                </div>
                <p className="mt-1.5 leading-relaxed text-[#2E3833]">{log.detail}</p>
              </li>
            ))}
            {state.auditLogs.length === 0 && (
              <li className="p-8 text-center text-xs text-[#7A8680]">
                Belum ada log aktivitas tersimpan.
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
