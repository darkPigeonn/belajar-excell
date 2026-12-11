import { useEffect, useState } from 'react';
import {
  X,
  Check,
  CheckCircle2,
  CreditCard,
  QrCode,
  Building2,
  Wallet,
  Crown,
  ShoppingBag,
  ShieldCheck,
} from 'lucide-react';
import type { DocCategory } from '../data/categories';
import {
  formatRupiah,
  type PaymentOrder,
  type SubscriptionPlan,
} from '../data/monetization';
import { useCms } from '../store/cmsStore';

interface CurriculumCheckoutModalProps {
  open: boolean;
  onClose: () => void;
  category?: DocCategory | null;
  initialMode?: 'one_time' | 'subscription';
  initialPlanId?: string;
}

const PAYMENT_METHODS: {
  id: PaymentOrder['paymentMethod'];
  label: string;
  sub: string;
  icon: typeof QrCode;
}[] = [
  { id: 'QRIS', label: 'QRIS Instan', sub: 'Scan semua bank & e-wallet', icon: QrCode },
  { id: 'Virtual Account', label: 'Virtual Account', sub: 'BCA · Mandiri · BNI · BRI', icon: Building2 },
  { id: 'E-Wallet', label: 'E-Wallet', sub: 'GoPay · OVO · DANA · ShopeePay', icon: Wallet },
  { id: 'Kartu Kredit', label: 'Kartu Kredit / Debit', sub: 'Visa · Mastercard', icon: CreditCard },
];

export function CurriculumCheckoutModal({
  open,
  onClose,
  category,
  initialMode,
  initialPlanId,
}: CurriculumCheckoutModalProps) {
  const { state, completePurchase } = useCms();
  const activePlans = state.subscriptionPlans.filter((p) => p.active);

  const canBuyOneTime =
    Boolean(category) &&
    (category?.accessModel === 'one_time' || category?.accessModel === 'both');
  const canSubscribe =
    !category ||
    category.accessModel === 'subscription' ||
    category.accessModel === 'both';

  const resolvedDefaultMode: 'one_time' | 'subscription' =
    initialMode === 'one_time' && canBuyOneTime
      ? 'one_time'
      : initialMode === 'subscription' && canSubscribe
      ? 'subscription'
      : canBuyOneTime
      ? 'one_time'
      : 'subscription';

  const [mode, setMode] = useState<'one_time' | 'subscription'>(resolvedDefaultMode);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    initialPlanId ?? activePlans[1]?.id ?? activePlans[0]?.id ?? 'plan-pro-yearly'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentOrder['paymentMethod']>('QRIS');
  const [buyerName, setBuyerName] = useState<string>(
    () => localStorage.getItem('be_member_name') ?? ''
  );
  const [buyerEmail, setBuyerEmail] = useState<string>('');
  const [receipt, setReceipt] = useState<PaymentOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    setMode(resolvedDefaultMode);
    if (initialPlanId) {
      setSelectedPlanId(initialPlanId);
    } else if (activePlans.length > 0 && !activePlans.some((p) => p.id === selectedPlanId)) {
      setSelectedPlanId(activePlans[1]?.id ?? activePlans[0].id);
    }
    setReceipt(null);
  }, [open, resolvedDefaultMode, initialPlanId]);

  if (!open) return null;

  const selectedPlan: SubscriptionPlan | undefined =
    activePlans.find((p) => p.id === selectedPlanId) ?? activePlans[0];

  const checkoutAmount =
    mode === 'one_time' && category ? category.price ?? 49000 : selectedPlan?.price ?? 49000;

  const checkoutTitle =
    mode === 'one_time' && category
      ? `Kurikulum: ${category.title}`
      : selectedPlan?.name ?? 'Pro Subscription';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = completePurchase({
      buyerName: buyerName.trim() || 'Member PerdalamExcel',
      buyerEmail: buyerEmail.trim() || 'member@perdalamexcel.id',
      type: mode,
      itemId: mode === 'one_time' && category ? category.slug : selectedPlan?.id ?? 'plan-pro-monthly',
      itemTitle: checkoutTitle,
      amount: checkoutAmount,
      paymentMethod,
      billingCycle: mode === 'subscription' ? selectedPlan?.billingCycle : undefined,
    });
    setReceipt(order);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-[#0F1F18] px-6 py-4 text-white">
          <div>
            <span className="be-mono inline-flex items-center gap-1.5 rounded bg-[#16A34A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              CHECKOUT AKSES KURIKULUM
            </span>
            <h3 className="mt-1 text-base font-extrabold tracking-tight sm:text-lg">
              {receipt
                ? 'Pembayaran Berhasil & Akses Terbuka!'
                : category
                ? `Buka Akses: ${category.title}`
                : 'Pilih Paket Langganan Pro'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {receipt ? (
          <div className="space-y-5 p-6">
            <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-5 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#16A34A]" />
              <h4 className="mt-2.5 text-lg font-extrabold text-[#0F172A]">
                Transaksi Lunas — Akses Aktif Sekarang
              </h4>
              <p className="mt-1 text-xs text-slate-600">
                Invoice tercatat otomatis di Portal Member dan sistem MongoDB Admin.
              </p>
            </div>

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/70 text-xs">
              <div className="flex justify-between px-4 py-2.5">
                <span className="text-slate-500">Nomor Invoice</span>
                <span className="be-mono font-bold text-[#0F172A]">{receipt.id}</span>
              </div>
              <div className="flex justify-between px-4 py-2.5">
                <span className="text-slate-500">Item</span>
                <span className="font-bold text-[#0F172A]">{receipt.itemTitle}</span>
              </div>
              <div className="flex justify-between px-4 py-2.5">
                <span className="text-slate-500">Jenis Akses</span>
                <span className="be-mono font-bold text-[#16A34A]">
                  {receipt.type === 'one_time'
                    ? 'Beli Sekali (Selamanya)'
                    : `Subscription (${receipt.expiresAt ?? 'Aktif'})`}
                </span>
              </div>
              <div className="flex justify-between px-4 py-2.5">
                <span className="text-slate-500">Metode Bayar</span>
                <span className="font-semibold text-[#0F172A]">{receipt.paymentMethod}</span>
              </div>
              <div className="flex justify-between px-4 py-3 text-sm">
                <span className="font-bold text-slate-700">Total Dibayar</span>
                <span className="be-mono font-extrabold text-[#16A34A]">
                  {formatRupiah(receipt.amount)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-[#16A34A] py-3 text-sm font-bold text-white transition hover:bg-[#15803D]"
            >
              Mulai Baca Materi Sekarang →
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 p-6">
            {/* Mode Switcher if category supports BOTH */}
            {canBuyOneTime && canSubscribe && (
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setMode('one_time')}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition ${
                    mode === 'one_time'
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Beli Sekali ({formatRupiah(category?.price ?? 49000)})
                </button>
                <button
                  type="button"
                  onClick={() => setMode('subscription')}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition ${
                    mode === 'subscription'
                      ? 'bg-[#16A34A] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Crown className="h-3.5 w-3.5" />
                  Langganan Pro (Semua Modul)
                </button>
              </div>
            )}

            {/* Plan / Item Selection */}
            {mode === 'one_time' && category ? (
              <div className="rounded-xl border-2 border-[#2563EB] bg-[#EFF6FF]/60 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="be-mono rounded bg-[#2563EB] px-2 py-0.5 text-[10px] font-bold text-white">
                      BELI SEKALI · AKSES SELAMANYA
                    </span>
                    <h4 className="mt-2 text-base font-extrabold text-[#0F172A]">
                      Kurikulum {category.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600">{category.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="be-mono text-xl font-extrabold text-[#1D4ED8]">
                      {formatRupiah(category.price ?? 49000)}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500">
                      {category.topicCount} materi lengkap
                    </div>
                  </div>
                </div>
                <ul className="mt-3 grid grid-cols-1 gap-1.5 border-t border-blue-200/70 pt-3 text-xs text-slate-700 sm:grid-cols-2">
                  <li className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#2563EB]" /> Bayar sekali tanpa perpanjangan
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#2563EB]" /> Semua rumus, tabel &amp; contoh
                  </li>
                </ul>
              </div>
            ) : (
              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Pilih Paket Langganan / All-Access
                </label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {activePlans.map((plan) => {
                    const selected = selectedPlan?.id === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlanId(plan.id)}
                        style={
                          selected
                            ? {
                                borderColor: plan.accentColor,
                                backgroundColor: `${plan.accentColor}10`,
                              }
                            : undefined
                        }
                        className={`flex flex-col justify-between rounded-xl border-2 p-3.5 text-left transition ${
                          selected
                            ? 'shadow-xs'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div>
                          {plan.badge && (
                            <span
                              style={{ backgroundColor: plan.accentColor }}
                              className="be-mono inline-block rounded px-1.5 py-0.5 text-[9.5px] font-bold text-white"
                            >
                              {plan.badge}
                            </span>
                          )}
                          <div className="mt-1.5 text-sm font-extrabold text-[#0F172A]">
                            {plan.name}
                          </div>
                          <div className="be-mono mt-1 text-base font-extrabold text-[#0F172A]">
                            {formatRupiah(plan.price)}
                          </div>
                          <div className="text-[11px] font-medium text-slate-500">
                            {plan.billingLabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {selectedPlan && (
                  <ul className="grid grid-cols-1 gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 sm:grid-cols-2">
                    {selectedPlan.features.map((f) => (
                      <li key={f} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Buyer Details */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">Nama Lengkap</label>
                <input
                  required
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Contoh: Andi Pratama"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:border-[#16A34A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Email Aktif</label>
                <input
                  required
                  type="email"
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:border-[#16A34A] focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Metode Pembayaran
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENT_METHODS.map((pm) => {
                  const active = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-[#16A34A] bg-[#ECFDF5] text-[#0F172A]'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <pm.icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[#16A34A]' : 'text-slate-400'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold">{pm.label}</div>
                        <div className="truncate text-[10px] text-slate-500">{pm.sub}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Summary & Submit */}
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-[11px] font-semibold text-slate-500">Total Pembayaran</div>
                <div className="be-mono text-xl font-extrabold text-[#0F172A]">
                  {formatRupiah(checkoutAmount)}
                </div>
                <div className="flex items-center gap-1 text-[10.5px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" /> Akses terbuka instan
                  setelah konfirmasi
                </div>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#16A34A] px-6 py-3 text-xs font-bold text-white shadow-xs transition hover:bg-[#15803D] sm:text-sm"
              >
                Bayar &amp; Buka Akses →
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
