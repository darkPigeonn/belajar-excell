import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Send, ArrowUpRight, Search, X, Crown } from 'lucide-react';
import { useCms, type MemberUser, type SupportTicket } from '../../store/cmsStore';
import type { MemberProduct } from '../../data/practice';
import {
  formatRupiah,
  type PaymentOrder,
  type SubscriptionPlan,
} from '../../data/monetization';

export function AdminProductsMembersTab({ onNotify }: { onNotify: (msg: string) => void }) {
  const {
    state,
    upsertProduct,
    deleteProduct,
    upsertSubscriptionPlan,
    deleteSubscriptionPlan,
    updateOrderStatus,
    deleteOrder,
    toggleMemberStatus,
    updateMemberTier,
    updateMember,
    addMember,
    deleteMember,
  } = useCms();

  const [subTab, setSubTab] = useState<'products' | 'billing' | 'members'>('products');
  const [prodCatFilter, setProdCatFilter] = useState<'Semua' | MemberProduct['category']>('Semua');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'Semua' | PaymentOrder['status']>(
    'Semua'
  );
  const [memberSearch, setMemberSearch] = useState('');
  const [memberTierFilter, setMemberTierFilter] = useState<'Semua' | MemberUser['tier']>('Semua');

  // Subscription Plan Modal
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState<string | undefined>(undefined);
  const [planName, setPlanName] = useState('');
  const [planCycle, setPlanCycle] = useState<SubscriptionPlan['billingCycle']>('monthly');
  const [planPrice, setPlanPrice] = useState(49000);
  const [planBadge, setPlanBadge] = useState('');
  const [planColor, setPlanColor] = useState('#16A34A');
  const [planDesc, setPlanDesc] = useState('');
  const [planFeatures, setPlanFeatures] = useState('');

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

  // Edit Member Modal
  const [editMember, setEditMember] = useState<MemberUser | null>(null);
  const [emName, setEmName] = useState('');
  const [emEmail, setEmEmail] = useState('');
  const [emTier, setEmTier] = useState<MemberUser['tier']>('Gratis');
  const [emXlCount, setEmXlCount] = useState(0);

  const filteredProducts = useMemo(() => {
    return prodCatFilter === 'Semua'
      ? state.products
      : state.products.filter((p) => p.category === prodCatFilter);
  }, [state.products, prodCatFilter]);

  const filteredMembers = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();
    return state.members.filter((m) => {
      const matchTier = memberTierFilter === 'Semua' || m.tier === memberTierFilter;
      const matchQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q);
      return matchTier && matchQ;
    });
  }, [state.members, memberSearch, memberTierFilter]);

  const filteredOrders = useMemo(() => {
    return orderStatusFilter === 'Semua'
      ? state.orders
      : state.orders.filter((o) => o.status === orderStatusFilter);
  }, [state.orders, orderStatusFilter]);

  const totalRevenue = state.orders
    .filter((o) => o.status === 'Lunas')
    .reduce((sum, o) => sum + o.amount, 0);

  const openNewPlan = () => {
    setEditingPlanId(undefined);
    setPlanName('');
    setPlanCycle('monthly');
    setPlanPrice(49000);
    setPlanBadge('');
    setPlanColor('#16A34A');
    setPlanDesc('');
    setPlanFeatures('Akses penuh semua kurikulum Pro\nPrioritas review BE-Challenge');
    setPlanModalOpen(true);
  };

  const openEditPlan = (plan: SubscriptionPlan) => {
    setEditingPlanId(plan.id);
    setPlanName(plan.name);
    setPlanCycle(plan.billingCycle);
    setPlanPrice(plan.price);
    setPlanBadge(plan.badge ?? '');
    setPlanColor(plan.accentColor);
    setPlanDesc(plan.description);
    setPlanFeatures(plan.features.join('\n'));
    setPlanModalOpen(true);
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    const billingLabel =
      planCycle === 'monthly'
        ? '/ bulan'
        : planCycle === 'yearly'
        ? '/ tahun'
        : 'bayar sekali';
    const payload: SubscriptionPlan = {
      id: editingPlanId ?? `plan-${Date.now()}`,
      name: planName.trim(),
      billingCycle: planCycle,
      billingLabel,
      price: Math.max(0, Number(planPrice) || 0),
      badge: planBadge.trim() || undefined,
      accentColor: planColor,
      description: planDesc.trim(),
      features: planFeatures
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      active: true,
    };
    upsertSubscriptionPlan(payload, editingPlanId);
    setPlanModalOpen(false);
    onNotify(editingPlanId ? `Paket "${payload.name}" diperbarui.` : `Paket "${payload.name}" dibuat.`);
  };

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
    onNotify(
      editingId ? `Produk "${payload.title}" diperbarui.` : `Produk "${payload.title}" ditambahkan.`
    );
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

  const openEditMember = (m: MemberUser) => {
    setEditMember(m);
    setEmName(m.name);
    setEmEmail(m.email);
    setEmTier(m.tier);
    setEmXlCount(m.xlTestsDone);
  };

  const handleSaveMemberEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editMember) return;
    updateMember(editMember.id, {
      name: emName.trim(),
      email: emEmail.trim(),
      tier: emTier,
      xlTestsDone: Math.max(0, Number(emXlCount) || 0),
    });
    onNotify(`Data member ${emName.trim()} diperbarui.`);
    setEditMember(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
          <button
            type="button"
            onClick={() => setSubTab('products')}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'products' ? 'bg-[#4F46E5] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Katalog Produk{' '}
            <span className="admin-mono ml-1 text-[10.5px]">({state.products.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('billing')}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'billing' ? 'bg-[#4F46E5] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Paket &amp; Transaksi{' '}
            <span className="admin-mono ml-1 text-[10.5px]">({state.orders.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('members')}
            className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
              subTab === 'members' ? 'bg-[#4F46E5] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Daftar Member{' '}
            <span className="admin-mono ml-1 text-[10.5px]">({state.members.length})</span>
          </button>
        </div>

        {subTab === 'products' ? (
          <div className="flex items-center gap-2">
            <Link
              to="/member/products"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#4F46E5] hover:text-[#4F46E5]"
            >
              Katalog Live <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={openNewProd}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F46E5] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-indigo-700"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Produk
            </button>
          </div>
        ) : subTab === 'billing' ? (
          <div className="flex items-center gap-2">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#4F46E5] hover:text-[#4F46E5]"
            >
              Halaman Harga <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={openNewPlan}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F46E5] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-indigo-700"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Paket Pro
            </button>
          </div>
        ) : (
          <Link
            to="/member"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#4F46E5] hover:text-[#4F46E5]"
          >
            Portal Member <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {subTab === 'billing' ? (
        <div className="space-y-6">
          {/* Revenue Summary Strip */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-4">
              <div className="admin-mono text-[10px] font-bold text-[#15803D]">
                TOTAL PENDAPATAN LUNAS
              </div>
              <div className="admin-mono mt-1 text-xl font-extrabold text-[#0F172A]">
                {formatRupiah(totalRevenue)}
              </div>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-[#EEF2FF] p-4">
              <div className="admin-mono text-[10px] font-bold text-[#4338CA]">
                SUBSCRIPTION ORDER
              </div>
              <div className="admin-mono mt-1 text-xl font-extrabold text-[#0F172A]">
                {state.orders.filter((o) => o.type === 'subscription').length} order
              </div>
            </div>
            <div className="rounded-xl border border-blue-200 bg-[#EFF6FF] p-4">
              <div className="admin-mono text-[10px] font-bold text-[#1D4ED8]">
                BELI SEKALI KURIKULUM
              </div>
              <div className="admin-mono mt-1 text-xl font-extrabold text-[#0F172A]">
                {state.orders.filter((o) => o.type === 'one_time').length} order
              </div>
            </div>
          </div>

          {/* Subscription Plans Grid */}
          <div className="space-y-2.5">
            <h3 className="admin-mono text-[11px] font-bold uppercase tracking-wider text-[#111815]">
              PAKET LANGGANAN &amp; ALL-ACCESS ({state.subscriptionPlans.length})
            </h3>
            <div className="grid grid-cols-1 border-l border-t border-[#E4E7E5] md:grid-cols-3">
              {state.subscriptionPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="flex flex-col justify-between border-b border-r border-[#E4E7E5] bg-white p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111815]">
                        <Crown className="h-3.5 w-3.5" style={{ color: plan.accentColor }} />
                        {plan.name}
                      </span>
                      <span className="admin-mono text-xs font-bold text-[#16804a]">
                        {formatRupiah(plan.price)}
                      </span>
                    </div>
                    <div className="admin-mono mt-0.5 text-[10px] text-[#7A8680]">
                      {plan.billingLabel} {plan.badge ? `· ${plan.badge}` : ''}
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-[#5A6560]">{plan.description}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#ECEFEF] pt-2.5 text-xs">
                    <span className="admin-mono text-[10px] text-[#839089]">
                      {plan.features.length} benefit
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditPlan(plan)}
                        className="rounded p-1 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteSubscriptionPlan(plan.id);
                          onNotify(`Paket "${plan.name}" dihapus.`);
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
          </div>

          {/* Transactions Ledger */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="admin-mono text-[11px] font-bold uppercase tracking-wider text-[#111815]">
                RIWAYAT TRANSAKSI &amp; INVOICE ({filteredOrders.length})
              </h3>
              <div className="inline-flex rounded-md border border-[#E4E7E5] bg-[#FAFBFB] p-0.5 text-xs">
                {(['Semua', 'Lunas', 'Menunggu', 'Dibatalkan'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setOrderStatusFilter(st)}
                    className={`rounded px-2.5 py-1 font-semibold transition ${
                      orderStatusFilter === st
                        ? 'bg-white text-[#111815] shadow-2xs'
                        : 'text-[#6B7872]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-md border border-[#E4E7E5]">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="admin-mono border-b border-[#E4E7E5] bg-[#FAFBFB] text-[10.5px] text-[#7A8680]">
                      <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                        A · INVOICE
                      </th>
                      <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                        B · PEMBELI
                      </th>
                      <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                        C · ITEM &amp; TIPE
                      </th>
                      <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                        D · NOMINAL
                      </th>
                      <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                        E · STATUS
                      </th>
                      <th className="px-4 py-2.5 text-right font-semibold">F · AKSI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEFEF]">
                    {filteredOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-[#FAFBFB]">
                        <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3">
                          <div className="font-bold text-[#16804a]">{ord.id}</div>
                          <div className="text-[10px] text-[#839089]">{ord.createdAt}</div>
                        </td>
                        <td className="border-r border-[#ECEFEF] px-4 py-3">
                          <div className="font-semibold text-[#111815]">{ord.buyerName}</div>
                          <div className="admin-mono text-[10.5px] text-[#7A8680]">
                            {ord.buyerEmail}
                          </div>
                        </td>
                        <td className="border-r border-[#ECEFEF] px-4 py-3">
                          <div className="font-semibold text-[#111815]">{ord.itemTitle}</div>
                          <div className="admin-mono text-[10px] text-[#7A8680]">
                            {ord.type === 'subscription' ? 'SUBSCRIPTION' : 'BELI SEKALI'} ·{' '}
                            {ord.paymentMethod}
                          </div>
                        </td>
                        <td className="admin-mono border-r border-[#ECEFEF] px-4 py-3 font-bold text-[#111815]">
                          {formatRupiah(ord.amount)}
                        </td>
                        <td className="border-r border-[#ECEFEF] px-4 py-3">
                          <select
                            value={ord.status}
                            onChange={(e) => {
                              updateOrderStatus(ord.id, e.target.value as PaymentOrder['status']);
                              onNotify(`Status ${ord.id} diubah ke ${e.target.value}.`);
                            }}
                            className="rounded border border-[#D4DBD7] bg-white px-2 py-1 text-xs font-semibold"
                          >
                            <option value="Lunas">Lunas</option>
                            <option value="Menunggu">Menunggu</option>
                            <option value="Dibatalkan">Dibatalkan</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              deleteOrder(ord.id);
                              onNotify(`Transaksi ${ord.id} dihapus.`);
                            }}
                            className="rounded p-1.5 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : subTab === 'products' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(['Semua', 'Jawaban XL-Test', 'Ebook', 'Akses PDF', 'Kursus'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setProdCatFilter(cat)}
                className={`rounded-md border px-3 py-1 text-xs font-semibold transition ${
                  prodCatFilter === cat
                    ? 'border-[#16804a] bg-[#EAF3EE] text-[#16804a]'
                    : 'border-[#E4E7E5] bg-white text-[#5A6560] hover:border-[#111815]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 border-l border-t border-[#E4E7E5] md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((p) => (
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
                  <span className="admin-mono text-[11px] text-[#839089]">
                    {p.code ?? 'DIGITAL'}
                    {p.highlight ? ` · ${p.highlight}` : ''}
                  </span>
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

          {/* Member Filter Strip */}
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#839089]" />
              <input
                type="text"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                placeholder="Cari nama, email, atau ID member..."
                className="w-full rounded-md border border-[#D4DBD7] bg-white py-2 pl-9 pr-3 text-xs focus:border-[#16804a] focus:outline-none"
              />
            </div>
            <select
              value={memberTierFilter}
              onChange={(e) =>
                setMemberTierFilter(e.target.value as 'Semua' | MemberUser['tier'])
              }
              className="rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs font-medium"
            >
              <option value="Semua">Semua Role</option>
              <option value="Admin">Admin</option>
              <option value="Pro Member">Pro Member</option>
              <option value="Gratis">Gratis</option>
            </select>
          </div>

          <div className="overflow-hidden rounded-md border border-[#E4E7E5]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="admin-mono border-b border-[#E4E7E5] bg-[#FAFBFB] text-[10.5px] text-[#7A8680]">
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                      A · MEMBER
                    </th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                      B · ROLE
                    </th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                      C · BERGABUNG
                    </th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                      D · XL-TEST
                    </th>
                    <th className="border-r border-[#E4E7E5] px-4 py-2.5 font-semibold">
                      E · STATUS
                    </th>
                    <th className="px-4 py-2.5 text-right font-semibold">F · AKSI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEFEF]">
                  {filteredMembers.map((m) => (
                    <tr key={m.id} className="hover:bg-[#FAFBFB]">
                      <td className="border-r border-[#ECEFEF] px-4 py-3">
                        <div className="font-semibold text-[#111815]">{m.name}</div>
                        <div className="admin-mono text-[10.5px] text-[#7A8680]">
                          {m.id} · {m.email}
                        </div>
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
                      <td className="border-r border-[#ECEFEF] px-4 py-3">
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
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditMember(m)}
                            className="rounded p-1.5 text-[#6B7872] hover:bg-[#EAF3EE] hover:text-[#16804a]"
                            title="Edit member"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteMember(m.id);
                              onNotify(`Member ${m.name} dihapus.`);
                            }}
                            className="rounded p-1.5 text-[#6B7872] hover:bg-rose-50 hover:text-rose-600"
                            title="Hapus member"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredMembers.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-xs text-[#7A8680]">
                        Tidak ada member yang sesuai pencarian.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Subscription Plan Modal */}
      {planModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setPlanModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-lg border border-[#D4DBD7] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-bold text-[#111815]">
              {editingPlanId ? 'Edit Paket Langganan' : 'Buat Paket Langganan Baru'}
            </h3>
            <form onSubmit={handleSavePlan} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  placeholder="Nama Paket (misal: Pro Bulanan)"
                  className="rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
                <select
                  value={planCycle}
                  onChange={(e) =>
                    setPlanCycle(e.target.value as SubscriptionPlan['billingCycle'])
                  }
                  className="rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs"
                >
                  <option value="monthly">Bulanan (/ bulan)</option>
                  <option value="yearly">Tahunan (/ tahun)</option>
                  <option value="lifetime">Lifetime (bayar sekali)</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  required
                  type="number"
                  min={0}
                  step={1000}
                  value={planPrice}
                  onChange={(e) => setPlanPrice(Number(e.target.value))}
                  placeholder="Harga (Rp)"
                  className="admin-mono rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={planBadge}
                  onChange={(e) => setPlanBadge(e.target.value)}
                  placeholder="Badge (opsional)"
                  className="rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
                <input
                  type="color"
                  value={planColor}
                  onChange={(e) => setPlanColor(e.target.value)}
                  className="h-9 w-full cursor-pointer rounded-md border border-[#D4DBD7]"
                />
              </div>
              <textarea
                required
                rows={2}
                value={planDesc}
                onChange={(e) => setPlanDesc(e.target.value)}
                placeholder="Deskripsi paket..."
                className="w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
              />
              <textarea
                rows={3}
                value={planFeatures}
                onChange={(e) => setPlanFeatures(e.target.value)}
                placeholder="Benefit paket (satu per baris)..."
                className="w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPlanModalOpen(false)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan Paket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Modal */}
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

      {/* Edit Member Modal */}
      {editMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setEditMember(null)}
        >
          <div
            className="w-full max-w-md rounded-lg border border-[#D4DBD7] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4E7E5] pb-3">
              <h3 className="text-sm font-bold text-[#111815]">Edit Member {editMember.id}</h3>
              <button
                type="button"
                onClick={() => setEditMember(null)}
                className="rounded p-1 text-[#6B7872] hover:bg-[#ECEFEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveMemberEdit} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Nama</label>
                <input
                  required
                  type="text"
                  value={emName}
                  onChange={(e) => setEmName(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2E3833]">Email</label>
                <input
                  required
                  type="email"
                  value={emEmail}
                  onChange={(e) => setEmEmail(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">Role</label>
                  <select
                    value={emTier}
                    onChange={(e) => setEmTier(e.target.value as MemberUser['tier'])}
                    className="mt-1 w-full rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs"
                  >
                    <option value="Gratis">Gratis</option>
                    <option value="Pro Member">Pro Member</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2E3833]">
                    XL-Test Selesai
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={emXlCount}
                    onChange={(e) => setEmXlCount(Number(e.target.value))}
                    className="admin-mono mt-1 w-full rounded-md border border-[#D4DBD7] px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditMember(null)}
                  className="rounded-md border border-[#D4DBD7] px-4 py-2 text-xs font-semibold text-[#4A5550]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#111815] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16804a]"
                >
                  Simpan Perubahan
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
  const [sourceFilter, setSourceFilter] = useState<'Semua' | SupportTicket['source']>('Semua');
  const [search, setSearch] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.tickets.filter((t) => {
      const matchStatus = filter === 'Semua' || t.status === filter;
      const matchSource = sourceFilter === 'Semua' || t.source === sourceFilter;
      const matchQ =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        t.topic.toLowerCase().includes(q) ||
        t.message.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q);
      return matchStatus && matchSource && matchQ;
    });
  }, [state.tickets, filter, sourceFilter, search]);

  const counts = {
    Semua: state.tickets.length,
    Baru: state.tickets.filter((t) => t.status === 'Baru').length,
    Diproses: state.tickets.filter((t) => t.status === 'Diproses').length,
    Selesai: state.tickets.filter((t) => t.status === 'Selesai').length,
  };

  const handleSendReply = (ticket: SupportTicket) => {
    const text = (replyDrafts[ticket.id] ?? '').trim();
    if (!text) return;
    updateTicket(ticket.id, { reply: text, status: 'Selesai' });
    setReplyDrafts((prev) => ({ ...prev, [ticket.id]: '' }));
    onNotify(`Balasan untuk ${ticket.name} (${ticket.id}) terkirim.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="admin-mono inline-block rounded-md bg-[#F0F9FF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
            SUPPORT &amp; CONTACT TRIAGE
          </span>
          <h2 className="mt-1.5 text-lg font-extrabold text-[#0F172A]">
            Inbox Pesan ({state.tickets.length})
          </h2>
        </div>
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
          {(['Semua', 'Baru', 'Diproses', 'Selesai'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-lg px-3 py-1 font-bold transition ${
                filter === st ? 'bg-[#0284C7] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {st}{' '}
              <span className="admin-mono ml-0.5 text-[10px] opacity-80">({counts[st]})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Search & Source Filter */}
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#839089]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari ID tiket, pengirim, topik, atau isi pesan..."
            className="w-full rounded-md border border-[#D4DBD7] bg-white py-2 pl-9 pr-3 text-xs focus:border-[#16804a] focus:outline-none"
          />
        </div>
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value as 'Semua' | SupportTicket['source'])}
          className="rounded-md border border-[#D4DBD7] bg-white px-3 py-2 text-xs font-medium"
        >
          <option value="Semua">Semua Sumber</option>
          <option value="Bantuan">Pusat Bantuan</option>
          <option value="Contact">Halaman Contact</option>
        </select>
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
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-sky-700"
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
            Tidak ada pesan yang cocok dengan filter saat ini.
          </div>
        )}
      </div>
    </div>
  );
}
