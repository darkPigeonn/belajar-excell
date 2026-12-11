export type AccessModel = 'free' | 'one_time' | 'subscription' | 'both';

export interface SubscriptionPlan {
  id: string;
  name: string;
  billingCycle: 'monthly' | 'yearly' | 'lifetime';
  billingLabel: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  accentColor: string;
  description: string;
  features: string[];
  active: boolean;
}

export interface PaymentOrder {
  id: string;
  buyerName: string;
  buyerEmail: string;
  type: 'one_time' | 'subscription';
  itemId: string;
  itemTitle: string;
  amount: number;
  paymentMethod: 'QRIS' | 'Virtual Account' | 'E-Wallet' | 'Kartu Kredit';
  status: 'Lunas' | 'Menunggu' | 'Dibatalkan';
  createdAt: string;
  expiresAt?: string;
}

export interface UserAccessState {
  subscriptionPlanId: string | null;
  subscriptionPlanName: string | null;
  subscriptionExpiresAt: string | null;
  purchasedCategorySlugs: string[];
}

export const DEFAULT_CATEGORY_PRICING: Record<
  string,
  { accessModel: AccessModel; price?: number; previewCount?: number }
> = {
  // Beli Sekali (One-Time Purchase)
  'conditional-formating': { accessModel: 'one_time', price: 39000, previewCount: 1 },
  'fungsi-keuangan': { accessModel: 'one_time', price: 49000, previewCount: 1 },
  'custom-ui': { accessModel: 'one_time', price: 59000, previewCount: 1 },

  // Khusus Subscription Pro
  'fungsi-lambda': { accessModel: 'subscription', previewCount: 1 },
  powerpivot: { accessModel: 'subscription', previewCount: 1 },
  'fungsi-web': { accessModel: 'subscription', previewCount: 1 },

  // Fleksibel: Beli Sekali ATAU Subscription Pro
  'pivot-table': { accessModel: 'both', price: 69000, previewCount: 1 },
  'formula-baru': { accessModel: 'both', price: 79000, previewCount: 1 },
  'studi-kasus': { accessModel: 'both', price: 89000, previewCount: 1 },
};

export const DEFAULT_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan-pro-monthly',
    name: 'Pro Bulanan',
    billingCycle: 'monthly',
    billingLabel: '/ bulan',
    price: 49000,
    accentColor: '#2563EB',
    description:
      'Fleksibel untuk belajar intensif bulan ini. Buka semua kurikulum Pro & Dynamic Array.',
    features: [
      'Akses penuh seluruh 24+ kurikulum & artikel Pro',
      'Buka materi LAMBDA, PowerPivot, Pivot Table & Studi Kasus',
      'Bebas batas latihan XL-Test & Mini-Task',
      'Bisa berhenti langganan kapan saja',
    ],
    active: true,
  },
  {
    id: 'plan-pro-yearly',
    name: 'Pro Tahunan',
    billingCycle: 'yearly',
    billingLabel: '/ tahun',
    price: 399000,
    originalPrice: 588000,
    badge: 'Paling Hemat · -32%',
    accentColor: '#16A34A',
    description:
      'Pilihan terbaik untuk menguasai Excel untuk kerja, dashboard, dan analisis data sepanjang tahun.',
    features: [
      'Semua keuntungan paket Pro Bulanan',
      'Hemat Rp189.000 dibanding langganan bulanan',
      'Prioritas review submisi BE-Challenge & Leaderboard',
      'Akses seluruh update kurikulum Excel 365 terbaru',
    ],
    active: true,
  },
  {
    id: 'plan-lifetime',
    name: 'All-Access Lifetime',
    billingCycle: 'lifetime',
    billingLabel: 'bayar sekali',
    price: 799000,
    originalPrice: 1200000,
    badge: 'Sekali Bayar · Selamanya',
    accentColor: '#D97706',
    description:
      'Bayar satu kali tanpa biaya berulang. Buka seluruh modul berbayar, studi kasus, dan rilis mendatang.',
    features: [
      'Akses seumur hidup ke semua kurikulum & modul berbayar',
      'Termasuk seluruh modul One-Time & Subscription',
      'Akses penuh file studi kasus & update materi masa depan',
      'Lencana eksklusif Lifetime Member di Portal Member',
    ],
    active: true,
  },
];

export const DEFAULT_ORDERS: PaymentOrder[] = [
  {
    id: 'INV-2026-089',
    buyerName: 'Mohammad Ibnu Sabilillah',
    buyerEmail: 'ibnu.solver@gmail.com',
    type: 'subscription',
    itemId: 'plan-pro-yearly',
    itemTitle: 'Pro Tahunan',
    amount: 399000,
    paymentMethod: 'QRIS',
    status: 'Lunas',
    createdAt: '10 Des 2026, 20:14',
    expiresAt: '10 Des 2027',
  },
  {
    id: 'INV-2026-088',
    buyerName: 'Nabila Azzahra',
    buyerEmail: 'nabila.azz@gmail.com',
    type: 'one_time',
    itemId: 'pivot-table',
    itemTitle: 'Kurikulum: Pivot Table',
    amount: 69000,
    paymentMethod: 'E-Wallet',
    status: 'Lunas',
    createdAt: '09 Des 2026, 16:40',
  },
  {
    id: 'INV-2026-087',
    buyerName: 'Rizky Pratama Putra',
    buyerEmail: 'rizky.pp@yahoo.com',
    type: 'subscription',
    itemId: 'plan-pro-monthly',
    itemTitle: 'Pro Bulanan',
    amount: 49000,
    paymentMethod: 'Virtual Account',
    status: 'Lunas',
    createdAt: '08 Des 2026, 11:22',
    expiresAt: '08 Jan 2027',
  },
  {
    id: 'INV-2026-086',
    buyerName: 'Salsabila Putri',
    buyerEmail: 'salsa.putri@gmail.com',
    type: 'one_time',
    itemId: 'fungsi-keuangan',
    itemTitle: 'Kurikulum: Fungsi Keuangan',
    amount: 49000,
    paymentMethod: 'QRIS',
    status: 'Menunggu',
    createdAt: '11 Des 2026, 09:05',
  },
];

export function formatRupiah(amount: number): string {
  if (!amount || amount <= 0) return 'Gratis';
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export function formatShortRupiah(amount: number): string {
  if (!amount || amount <= 0) return 'Gratis';
  if (amount >= 1000 && amount % 1000 === 0) {
    return `Rp${amount / 1000}rb`;
  }
  return formatRupiah(amount);
}

export function getAccessBadgeMeta(
  accessModel: AccessModel = 'free',
  price?: number
): { label: string; bg: string; color: string } {
  if (accessModel === 'one_time') {
    return {
      label: `Beli Sekali · ${formatShortRupiah(price ?? 49000)}`,
      bg: '#EFF6FF',
      color: '#1D4ED8',
    };
  }
  if (accessModel === 'subscription') {
    return {
      label: 'Pro Subscription',
      bg: '#FFFBEB',
      color: '#B45309',
    };
  }
  if (accessModel === 'both') {
    return {
      label: `${formatShortRupiah(price ?? 69000)} / Pro`,
      bg: '#F0FDFA',
      color: '#0F766E',
    };
  }
  return {
    label: 'Gratis',
    bg: '#ECFDF5',
    color: '#15803D',
  };
}
