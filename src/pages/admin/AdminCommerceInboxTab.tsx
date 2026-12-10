import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Send, ArrowUpRight } from 'lucide-react';
import { useCms, type MemberUser, type SupportTicket } from '../../store/cmsStore';
import type { MemberProduct } from '../../data/practice';

export function AdminProductsMembersTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const {
    state,
    upsertProduct,
    deleteProduct,
    toggleMemberStatus,
    updateMemberTier,
    addMember,
  } = useCms();

  const [subTab, setSubTab] = useState<'products' | 'members'>('products');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MemberProduct['category']>('Jawaban XL-Test');
  const [code, setCode] = useState('');
  const [price, setPrice] = useState('Gratis');
  const [highlight, setHighlight] = useState('');
  const [description, setDescription] = useState('');

  const [mName, setMName] = useState('');
  const [mEmail, setMEmail] = useState('');
  const [mTier, setMTier] = useState<MemberUser['tier']>('Gratis');

  const openNewProd = () => {
    setEditingId(undefined);
    setTitle('');
    setCategory('Jawaban XL-Test');
    setCode('');
    setPrice('Rp15.000');
    setHighlight('');
    setDescription('');
    setModalOpen(true);
  };

  const openEditProd = (p: MemberProduct) => {
    setEditingId(p.id);
    setTitle(p.title);
    setCategory(p.category);
    setCode(p.code ?? '');
    setPrice(p.price);
    setHighlight(p.highlight ?? '');
    setDescription(p.description);
    setModalOpen(true);
  };

  const handleSaveProd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPrice = price.trim() || 'Gratis';
    const payload: MemberProduct = {
      id: editingId ?? `prod-${Date.now()}`,
      code: code.trim() || undefined,
      category,
      title: title.trim(),
      description: description.trim(),
      price: cleanPrice,
      isFree: cleanPrice.toLowerCase() === 'gratis',
      highlight: highlight.trim() || undefined,
    };
    upsertProduct(payload, editingId);
    setModalOpen(false);
    onNotify(editingId ? `Produk "${payload.title}" diperbarui.` : `Produk "${payload.title}" ditambahkan.`);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mName.trim() || !mEmail.trim()) return;
    addMember({
      name: mName.trim(),
      email: mEmail.trim(),
      tier: mTier,
      xlTestsDone: 0,
      status: 'Aktif',
    });
    setMName('');
    setMEmail('');
    onNotify(`Member ${mName.trim()} ditambahkan.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E7E5] pb-4">
        <div className="inline-flex rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setSubTab('products')}
            className={`rounded px-3.5 py-1.5 font-semibold transition ${
              subTab === 'products' ? 'bg-white text-[#111815] shadow-2xs' : 'text-[#6B7872]'
            }`}
          >
            Katalog Produk <span className="admin-mono ml-1 text-[10.5px]">({state.products.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('members')}
            className={`rounded px-3.5 py-1.5 font-semibold transition ${
              subTab === 'members' ? 'bg-white text-[#111815] shadow-2xs' : 'text-[#6B7872]'
            }`}
          >
            Daftar Member <span className="admin-mono ml-1 text-[10.5px]">({state.members.length})</span>
          </button>
        </div>

        {subTab === 'products' && (
          <div className="flex items-center gap-2">
            <Link
              to="/member/products"
              className="inline-flex items-center gap-1 rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs font-semibold text-[#111815] hover:border-[#16804a]"
            >
              Katalog Live <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={openNewProd}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#111815] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Produk
            </button>
          </div>
        )}
      </div>

      {subTab === 'products' ? (
        <div className="grid grid-cols-1 border-l border-t border-[#E4E7E5] md:grid-cols-2 xl:grid-cols-3">
          {state.products.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between border-b border-r border-[#E4E7E5] bg-white p-5 transition hover:bg-[#FAFBFB]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="admin-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#16804a]">
                    {p.category}
                  </span>
                  <span className="admin-mono text-sm font-bold text-[#111815]">{p.price}</span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-[#111815]">{p.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A6560]">{p.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#ECEFEF] pt-3 text-xs">
                <span className="admin-mono text-[11px] text-[#839089]">{p.code ?? 'DIGITAL'}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditProd(p)}
                    className="rounded p-1 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteProduct(p.id);
                      onNotify(`Produk "${p.title}" dihapus.`);
                    }}
                    className="rounded p-1 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <form
            onSubmit={handleAddMember}
            className="flex flex-col gap-2 rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-3 sm:flex-row"
          >
            <input
              required
              type="text"
              value={mName}
              onChange={(e) => setMName(e.target.value)}
              placeholder="Nama member baru..."
              className="flex-1 rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs focus:border-[#16804a] focus:outline-none"
            />
            <input
              required
              type="email"
              value={mEmail}
              onChange={(e) => setMEmail(e.target.value)}
              placeholder="email@domain.com"
              className="flex-1 rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs focus:border-[#16804a] focus:outline-none"
            />
            <select
              value={mTier}
              onChange={(e) => setMTier(e.target.value as MemberUser['tier'])}
              className="rounded-md border border-[#D4DBD7] bg-white px-3 py-1.5 text-xs"
            >
              <option value="Gratis">Gratis</option>
              <option value="Pro Member">Pro Member</option>
              <option value="Admin">Admin</option>
            </select>
            <button
              type="submit"
              className="rounded-md bg-[#111815] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#16804a]"
            >
              + Tambah
            </button>
          </form>

          <div className="overflow-hidden rounded-md border border-[#E4E7E5]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="admin-mono border-b border-[#E4E7E5] bg-[#FAFBFB] text-[10.5px] text-[#7A8680]">
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">A · MEMBER</th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">B · ROLE</th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">C · BERGABUNG</th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">D · XL-TEST</th>
                    <th className="px-4 py-2.5 font-semibold">E · STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFEF]">
                  {state.members.map((m) => (
                    <tr key={m.id} className="hover:bg-[#FAFBFB]">
                      <td className="border-r border-[#ECEFEF] px-4 py-3">
                        <div className="font-semibold text-[#111815]">{m.name}</div>
                        <div className="admin-mono text-[10.5px] text-[#7A8680]">{m.email}</div>
                      </td>
                      <td className="border-r border-[#ECEFEF] px-4 py-3">
                        <select
                          value={m.tier}
                          onChange={(e) => {
                            updateMemberTier(m.id, e.target.value as MemberUser['tier']);
                            onNotify(`Role ${m.name} diubah ke ${e.target.value}.`);
                          }}
                          className="rounded border border-[#D4DBD7] bg-white px-2 py-1 text-xs font-semibold text-[#111815]"
                        >
                          <option value="Gratis">Gratis</option>
                          <option value="Pro Member">Pro Member</option>
                          <option value="Admin">Admin</option>
                        </select>
                      </td>
                      <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3 text-[#6B7872]">
                        {m.joinedAt}
                      </td>
                      <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3 font-bold text-[#16804a]">
                        {m.xlTestsDone} soal
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => {
                            toggleMemberStatus(m.id);
                            onNotify(`Status akun ${m.name} diperbarui.`);
                          }}
                          className={`admin-mono inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                            m.status === 'Aktif'
                              ? 'border-[#C6DFD0] bg-[#F2F8F5] text-[#16804a]'
                              : 'border-[#D4DBD7] bg-[#FAFBFB] text-[#6B7872]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              m.status === 'Aktif' ? 'bg-[#16804a]' : 'bg-[#839089]'
                            }`}
                          />
                          {m.status.toUpperCase()}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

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
              {editingId ? 'Edit Produk Katalog' : 'Tambah Produk Baru'}
            </h3>
            <form onSubmit={handleSaveProd} className="mt-4 space-y-3">
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nama Produk"
                className="w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as MemberProduct['category'])}
                  className="rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs"
                >
                  <option value="Jawaban XL-Test">Jawaban XL-Test</option>
                  <option value="Ebook">Ebook</option>
                  <option value="Akses PDF">Akses PDF</option>
                  <option value="Kursus">Kursus</option>
                </select>
                <input
                  required
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Gratis atau Rp15.000"
                  className="admin-mono rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Kode Soal (opsional)"
                  className="admin-mono rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={highlight}
                  onChange={(e) => setHighlight(e.target.value)}
                  placeholder="Badge (opsional)"
                  className="rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsi singkat produk..."
                className="w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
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
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminInboxTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const { state, updateTicket, deleteTicket } = useCms();
  const [filter, setFilter] = useState<'Semua' | SupportTicket['status']>('Semua');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const items =
    filter === 'Semua' ? state.tickets : state.tickets.filter((t) => t.status === filter);

  const handleSendReply = (ticket: SupportTicket) => {
    const text = (replyDrafts[ticket.id] ?? '').trim();
    if (!text) return;
    updateTicket(ticket.id, { reply: text, status: 'Selesai' });
    setReplyDrafts((prev) => ({ ...prev, [ticket.id]: '' }));
    onNotify(`Balasan untuk ${ticket.name} (${ticket.id}) terkirim.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E4E7E5] pb-4">
        <div>
          <div className="admin-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#16804a]">
            SUPPORT &amp; CONTACT TRIAGE
          </div>
          <h2 className="mt-0.5 text-lg font-extrabold text-[#111815]">
            Inbox Pesan ({state.tickets.length})
          </h2>
        </div>
        <div className="inline-flex rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-0.5 text-xs">
          {(['Semua', 'Baru', 'Diproses', 'Selesai'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded px-3 py-1 font-semibold transition ${
                filter === st ? 'bg-white text-[#111815] shadow-2xs' : 'text-[#6B7872]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#E4E7E5] rounded-md border border-[#E4E7E5]">
        {items.map((t) => (
          <div key={t.id} className="space-y-3 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="admin-mono flex flex-wrap items-center gap-2 text-[10.5px]">
                  <span className="font-bold text-[#111815]">{t.id}</span>
                  <span className="text-[#839089]">· {t.source.toUpperCase()}</span>
                  <span
                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-semibold ${
                      t.status === 'Baru'
                        ? 'border-rose-200 bg-rose-50 text-rose-700'
                        : t.status === 'Diproses'
                        ? 'border-amber-200 bg-amber-50 text-amber-800'
                        : 'border-[#C6DFD0] bg-[#F2F8F5] text-[#16804a]'
                    }`}
                  >
                    {t.status.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-1 text-sm font-bold text-[#111815]">
                  {t.topic} — <span className="font-medium text-[#5A6560]">{t.name}</span> ({t.email})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="admin-mono text-[11px] text-[#839089]">{t.createdAt}</span>
                <button
                  type="button"
                  onClick={() => {
                    deleteTicket(t.id);
                    onNotify(`Tiket ${t.id} dihapus.`);
                  }}
                  className="rounded p-1 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="border-l-2 border-[#D4DBD7] pl-3.5 text-xs leading-relaxed text-[#2E3833]">
              {t.message}
            </p>

            {t.reply && (
              <div className="rounded-md border border-[#D5E2DA] bg-[#F2F8F5] px-3.5 py-2.5 text-xs text-[#173e32]">
                <strong className="font-bold">Balasan Admin:</strong> {t.reply}
              </div>
            )}

            <div className="flex flex-col gap-2 pt-1 sm:flex-row">
              <input
                type="text"
                value={replyDrafts[t.id] ?? ''}
                onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [t.id]: e.target.value }))}
                placeholder="Tulis balasan cepat..."
                className="flex-1 rounded-md border border-[#D4DBD7] px-3 py-2 text-xs focus:border-[#16804a] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleSendReply(t)}
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
              >
                <Send className="h-3.5 w-3.5" /> Balas &amp; Selesai
              </button>
              {t.status === 'Baru' && (
                <button
                  type="button"
                  onClick={() => {
                    updateTicket(t.id, { status: 'Diproses' });
                    onNotify(`Status ${t.id} diubah menjadi Diproses.`);
                  }}
                  className="rounded-md border border-[#D4DBD7] bg-[#FAFBFB] px-3.5 py-2 text-xs font-semibold text-[#111815] hover:border-[#16804a]"
                >
                  Tandai Diproses
                </button>
              )}
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="p-8 text-center text-xs text-[#7A8680]">
            Tidak ada pesan dengan status "{filter}".
          </div>
        )}
      </div>
    </div>
  );
}
