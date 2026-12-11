import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { DOC_CATEGORIES, type DocCategory } from '../data/categories';
import { getArticleContent, type ArticleContent } from '../data/articles';
import {
  DEFAULT_CATEGORY_PRICING,
  DEFAULT_ORDERS,
  DEFAULT_SUBSCRIPTION_PLANS,
  type PaymentOrder,
  type SubscriptionPlan,
  type UserAccessState,
} from '../data/monetization';
import {
  DEFAULT_MEMBER_PASSWORD_HASH,
  generateSessionToken,
  hashMemberPassword,
  type MemberSession,
} from '../utils/memberAuth';
import {
  BE_CHALLENGES,
  FAQS_LIST,
  LEADERBOARD_SOLVERS,
  MEMBER_PRODUCTS,
  MINI_TASKS,
  PATTERN_PUZZLES,
  SCREENCASTS,
  XL_TEST_PROBLEMS,
  type BeChallenge,
  type FaqItem,
  type MemberProduct,
  type MiniTaskItem,
  type PatternPuzzle,
  type ScreencastItem,
  type XlTestProblem,
} from '../data/practice';

export interface SupportTicket {
  id: string;
  source: 'Bantuan' | 'Contact';
  name: string;
  email: string;
  topic: string;
  message: string;
  status: 'Baru' | 'Diproses' | 'Selesai';
  createdAt: string;
  reply?: string;
}

export interface MemberUser {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  tier: 'Gratis' | 'Pro Member' | 'Admin';
  joinedAt: string;
  xlTestsDone: number;
  status: 'Aktif' | 'Nonaktif';
}

export interface LeaderboardSolver {
  rank: number;
  name: string;
  points: number;
  challenges: number;
  badge: string;
}

export interface CmsPatternPreset {
  label: string;
  formula: string;
  cells: string[];
}

export interface CmsPatternPuzzle {
  id: string;
  code: string;
  title: string;
  difficulty: 'Pemula' | 'Menengah' | 'Lanjutan';
  description: string;
  gridSize: number;
  targetCells: string[];
  exampleFormula: string;
  secretKey: string;
  presets: CmsPatternPreset[];
}

export interface ChallengeSubmission {
  id: string;
  challengeId: string;
  challengeCode: string;
  challengeTitle: string;
  solverName: string;
  formula: string;
  status: 'Pending' | 'Disetujui' | 'Ditolak';
  awardedPoints?: number;
  submittedAt: string;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  module:
    | 'Artikel'
    | 'Kategori'
    | 'XL-Test'
    | 'BE-Challenge'
    | 'Mini-Task'
    | 'Pattern'
    | 'Video'
    | 'FAQ'
    | 'Produk'
    | 'Langganan'
    | 'Transaksi'
    | 'Member'
    | 'Inbox'
    | 'Sistem';
  detail: string;
  timestamp: string;
}

export interface SiteSettings {
  siteName: string;
  heroBadge: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroDescription: string;
  championHighlight: string;
  copyrightText: string;
  showWhatsAppButton: boolean;
  announcementBanner: string;
}

export interface CmsState {
  categories: DocCategory[];
  customArticles: Record<string, ArticleContent>;
  xlTestProblems: XlTestProblem[];
  challenges: BeChallenge[];
  challengeSubmissions: ChallengeSubmission[];
  leaderboard: LeaderboardSolver[];
  miniTasks: MiniTaskItem[];
  patternPuzzles: CmsPatternPuzzle[];
  screencasts: ScreencastItem[];
  faqs: FaqItem[];
  products: MemberProduct[];
  subscriptionPlans: SubscriptionPlan[];
  orders: PaymentOrder[];
  tickets: SupportTicket[];
  members: MemberUser[];
  auditLogs: AuditLogEntry[];
  settings: SiteSettings;
}

const STORAGE_KEY = 'be_cms_state_v1';
const USER_ACCESS_KEY = 'be_user_access_v1';
const MEMBER_SESSION_KEY = 'pe_member_session_v1';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

function formatNow() {
  return new Date().toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function serializePatternPuzzles(source: PatternPuzzle[]): CmsPatternPuzzle[] {
  return source.map((p) => {
    const coords = Array.from({ length: p.gridSize }, (_, i) => i + 1);
    const targetCells: string[] = [];
    for (const r of coords) {
      for (const c of coords) {
        if (p.targetFn(r, c)) targetCells.push(`${r}-${c}`);
      }
    }
    const presets: CmsPatternPreset[] = p.presets.map((pr) => {
      const cells: string[] = [];
      for (const r of coords) {
        for (const c of coords) {
          if (pr.fn(r, c)) cells.push(`${r}-${c}`);
        }
      }
      return { label: pr.label, formula: pr.formula, cells };
    });
    return {
      id: p.id,
      code: p.code,
      title: p.title,
      difficulty: p.difficulty,
      description: p.description,
      gridSize: p.gridSize,
      targetCells,
      exampleFormula: p.exampleFormula,
      secretKey: p.secretKey,
      presets,
    };
  });
}

const DEFAULT_PATTERN_PUZZLES: CmsPatternPuzzle[] = serializePatternPuzzles(PATTERN_PUZZLES);

const DEFAULT_CHALLENGE_SUBMISSIONS: ChallengeSubmission[] = [
  {
    id: 'SUB-203',
    challengeId: 'xlookup-case-sensitive',
    challengeCode: 'BEC-005',
    challengeTitle: 'XLOOKUP Case Sensitive',
    solverName: 'Salsabila Putri',
    formula: '=INDEX(B2:B20, MATCH(TRUE, EXACT(E2, A2:A20), 0))',
    status: 'Pending',
    submittedAt: '11 Des 2026, 08:40',
  },
  {
    id: 'SUB-202',
    challengeId: 'kalender-dinamis-satu-rumus',
    challengeCode: 'BEC-003',
    challengeTitle: 'Kalender Bulanan Dinamis 1 Formula',
    solverName: 'Rizky Pratama Putra',
    formula: '=LET(t,DATE(B1,A1,1), SEQUENCE(6,7,t-WEEKDAY(t,2)+1))',
    status: 'Pending',
    submittedAt: '10 Des 2026, 21:15',
  },
  {
    id: 'SUB-201',
    challengeId: 'rekap-jam-lembur-shift',
    challengeCode: 'BEC-001',
    challengeTitle: 'Hitung Jam Lembur Lintas Tengah Malam',
    solverName: 'Nabila Azzahra',
    formula: '=MOD(C2-B2, 1)*24',
    status: 'Disetujui',
    awardedPoints: 50,
    submittedAt: '09 Des 2026, 17:05',
  },
];

const DEFAULT_TICKETS: SupportTicket[] = [
  {
    id: 'TKT-104',
    source: 'Bantuan',
    name: 'Raka Pratama',
    email: 'raka.pratama@gmail.com',
    topic: 'Pengecekan Otomatis XL-Test',
    message:
      'Halo Min, di soal SBEM008 apakah pemisah rumus menggunakan titik koma (;) tetap diterima sistem?',
    status: 'Baru',
    createdAt: '10 Des 2026, 19:42',
  },
  {
    id: 'TKT-103',
    source: 'Contact',
    name: 'Dewi Sartika (HR PT Nusantara)',
    email: 'dewi.hr@nusantaracorp.id',
    topic: 'Kerja Sama Pelatihan Corporate Excel',
    message:
      'Kami berencana mengadakan In-House Training Excel Intermediate & Dashboard untuk 40 staf bulan depan.',
    status: 'Diproses',
    createdAt: '10 Des 2026, 14:15',
    reply: 'Terima kasih Bu Dewi, proposal silabus sudah kami kirimkan via email.',
  },
  {
    id: 'TKT-102',
    source: 'Bantuan',
    name: 'Fadhil Hakim',
    email: 'fadhil.hakim@outlook.com',
    topic: 'Kendala Rumus / Materi Excel',
    message:
      'Rumus XLOOKUP saya muncul #NAME? di Excel 2019, alternatif terbaiknya pakai INDEX MATCH ya min?',
    status: 'Selesai',
    createdAt: '09 Des 2026, 11:05',
    reply:
      'Betul kak Fadhil! Untuk Excel 2019 gunakan INDEX-MATCH karena XLOOKUP tersedia mulai Excel 2021/365.',
  },
];

const DEFAULT_MEMBERS: MemberUser[] = [
  {
    id: 'USR-001',
    name: 'Andi Setiadi',
    email: 'andi@perdalamexcel.id',
    tier: 'Admin',
    joinedAt: '01 Jan 2025',
    xlTestsDone: 48,
    status: 'Aktif',
  },
  {
    id: 'USR-002',
    name: 'Mohammad Ibnu Sabilillah',
    email: 'ibnu.solver@gmail.com',
    tier: 'Pro Member',
    joinedAt: '14 Feb 2025',
    xlTestsDone: 34,
    status: 'Aktif',
  },
  {
    id: 'USR-003',
    name: 'Nabila Azzahra',
    email: 'nabila.azz@gmail.com',
    tier: 'Pro Member',
    joinedAt: '03 Apr 2025',
    xlTestsDone: 27,
    status: 'Aktif',
  },
  {
    id: 'USR-004',
    name: 'Rizky Pratama Putra',
    email: 'rizky.pp@yahoo.com',
    tier: 'Pro Member',
    joinedAt: '22 Mei 2025',
    xlTestsDone: 21,
    status: 'Aktif',
  },
  {
    id: 'USR-005',
    name: 'Salsabila Putri',
    email: 'salsa.putri@gmail.com',
    tier: 'Gratis',
    joinedAt: '18 Agu 2025',
    xlTestsDone: 9,
    status: 'Aktif',
  },
  {
    id: 'USR-006',
    name: 'Bagus Setiawan',
    email: 'bagus.setiawan@company.id',
    tier: 'Gratis',
    joinedAt: '05 Nov 2025',
    xlTestsDone: 5,
    status: 'Nonaktif',
  },
];

const DEFAULT_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'LOG-003',
    action: 'Sinkronisasi',
    module: 'Sistem',
    detail: 'Modul Admin Mini-Task, Pattern Grid, Video, FAQ & Moderasi Submisi aktif.',
    timestamp: '11 Des 2026, 09:20',
  },
  {
    id: 'LOG-002',
    action: 'Balas Tiket',
    module: 'Inbox',
    detail: 'Membalas tiket TKT-102 (Fadhil Hakim) terkait alternatif XLOOKUP di Excel 2019.',
    timestamp: '09 Des 2026, 11:20',
  },
  {
    id: 'LOG-001',
    action: 'Publikasi',
    module: 'XL-Test',
    detail: 'Soal SBEC001 (Running Balance dengan SCAN LAMBDA) diterbitkan.',
    timestamp: '08 Des 2026, 15:10',
  },
];

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'PerdalamExcel',
  heroBadge: 'Platform Belajar Excel terbaik di Indonesia',
  heroTitleLine1: 'Perdalam Excel',
  heroTitleLine2: 'dari Dasar hingga Mahir',
  heroDescription:
    'Platform belajar Microsoft Excel dengan materi terstruktur, latihan interaktif, dan evaluasi rumus otomatis untuk pemula hingga tingkat lanjut.',
  championHighlight: 'Juara Indonesia Excel Championship 2026',
  copyrightText: 'Copyright © 2026 PerdalamExcel. All rights reserved.',
  showWhatsAppButton: true,
  announcementBanner: '',
};

export function createDefaultCmsState(): CmsState {
  return {
    categories: DOC_CATEGORIES,
    customArticles: {},
    xlTestProblems: XL_TEST_PROBLEMS,
    challenges: BE_CHALLENGES,
    challengeSubmissions: DEFAULT_CHALLENGE_SUBMISSIONS,
    leaderboard: LEADERBOARD_SOLVERS,
    miniTasks: MINI_TASKS,
    patternPuzzles: DEFAULT_PATTERN_PUZZLES,
    screencasts: SCREENCASTS,
    faqs: FAQS_LIST,
    products: MEMBER_PRODUCTS,
    subscriptionPlans: DEFAULT_SUBSCRIPTION_PLANS,
    orders: DEFAULT_ORDERS,
    tickets: DEFAULT_TICKETS,
    members: DEFAULT_MEMBERS,
    auditLogs: DEFAULT_AUDIT_LOGS,
    settings: DEFAULT_SETTINGS,
  };
}

function normalizeCategories(cats: DocCategory[]): DocCategory[] {
  return cats.map((cat) => {
    if (cat.accessModel) return cat;
    const pricing = DEFAULT_CATEGORY_PRICING[cat.slug];
    return {
      ...cat,
      accessModel: pricing?.accessModel ?? 'free',
      price: pricing?.price ?? 0,
      previewCount: pricing?.previewCount ?? 1,
    };
  });
}

function migrateBrandSettings(raw: Partial<SiteSettings> | undefined, def: SiteSettings): SiteSettings {
  const merged = { ...def, ...(raw ?? {}) };
  if (merged.siteName === 'BelajarExcel.id') merged.siteName = def.siteName;
  if (merged.heroTitleLine1 === 'Belajar Excel') merged.heroTitleLine1 = def.heroTitleLine1;
  if (merged.copyrightText === 'Copyright © 2026 Belajar Excel. All rights reserved.') {
    merged.copyrightText = def.copyrightText;
  }
  return merged;
}

function hydrateState(parsed: Partial<CmsState>): CmsState {
  const def = createDefaultCmsState();
  return {
    categories: parsed.categories?.length
      ? normalizeCategories(parsed.categories)
      : def.categories,
    customArticles: parsed.customArticles ?? def.customArticles,
    xlTestProblems: parsed.xlTestProblems?.length ? parsed.xlTestProblems : def.xlTestProblems,
    challenges: parsed.challenges?.length ? parsed.challenges : def.challenges,
    challengeSubmissions: parsed.challengeSubmissions ?? def.challengeSubmissions,
    leaderboard: parsed.leaderboard?.length ? parsed.leaderboard : def.leaderboard,
    miniTasks: parsed.miniTasks?.length ? parsed.miniTasks : def.miniTasks,
    patternPuzzles: parsed.patternPuzzles?.length ? parsed.patternPuzzles : def.patternPuzzles,
    screencasts: parsed.screencasts?.length ? parsed.screencasts : def.screencasts,
    faqs: parsed.faqs?.length ? parsed.faqs : def.faqs,
    products: parsed.products?.length ? parsed.products : def.products,
    subscriptionPlans: parsed.subscriptionPlans?.length
      ? parsed.subscriptionPlans
      : def.subscriptionPlans,
    orders: parsed.orders ?? def.orders,
    tickets: parsed.tickets ?? def.tickets,
    members: parsed.members?.length ? parsed.members : def.members,
    auditLogs: parsed.auditLogs ?? def.auditLogs,
    settings: migrateBrandSettings(parsed.settings, def.settings),
  };
}

function loadUserAccess(): UserAccessState {
  try {
    const raw = localStorage.getItem(USER_ACCESS_KEY);
    if (!raw) {
      return {
        subscriptionPlanId: null,
        subscriptionPlanName: null,
        subscriptionExpiresAt: null,
        purchasedCategorySlugs: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<UserAccessState>;
    return {
      subscriptionPlanId: parsed.subscriptionPlanId ?? null,
      subscriptionPlanName: parsed.subscriptionPlanName ?? null,
      subscriptionExpiresAt: parsed.subscriptionExpiresAt ?? null,
      purchasedCategorySlugs: Array.isArray(parsed.purchasedCategorySlugs)
        ? parsed.purchasedCategorySlugs
        : [],
    };
  } catch {
    return {
      subscriptionPlanId: null,
      subscriptionPlanName: null,
      subscriptionExpiresAt: null,
      purchasedCategorySlugs: [],
    };
  }
}

function loadInitialState(): CmsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultCmsState();
    const parsed = JSON.parse(raw) as Partial<CmsState>;
    return hydrateState(parsed);
  } catch {
    return createDefaultCmsState();
  }
}

function appendLog(
  logs: AuditLogEntry[],
  module: AuditLogEntry['module'],
  action: string,
  detail: string
): AuditLogEntry[] {
  const entry: AuditLogEntry = {
    id: `LOG-${Date.now().toString().slice(-5)}`,
    module,
    action,
    detail,
    timestamp: formatNow(),
  };
  return [entry, ...logs].slice(0, 40);
}

function loadMemberSession(): MemberSession | null {
  try {
    const raw = localStorage.getItem(MEMBER_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MemberSession;
    if (!parsed?.memberId || !parsed?.email || !parsed?.token) return null;
    if (typeof parsed.expiresAt === 'number' && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(MEMBER_SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export type DbSyncStatus = 'connecting' | 'connected' | 'syncing' | 'offline';

export interface MemberAuthResult {
  ok: boolean;
  error?: string;
  code?: 'INVALID_CREDENTIALS' | 'ACCOUNT_INACTIVE' | 'EMAIL_EXISTS' | 'WEAK_PASSWORD';
}

interface CmsContextValue {
  state: CmsState;
  userAccess: UserAccessState;
  memberSession: MemberSession | null;
  activeMember: MemberUser | null;
  dbStatus: DbSyncStatus;
  lastSyncedAt: string | null;
  syncNow: () => Promise<boolean>;
  loginMember: (email: string, password: string) => Promise<MemberAuthResult>;
  registerMember: (name: string, email: string, password: string) => Promise<MemberAuthResult>;
  logoutMember: () => void;
  hasCategoryAccess: (category: DocCategory) => boolean;
  hasArticleAccess: (category: DocCategory, topicIndex: number) => boolean;
  completePurchase: (params: {
    buyerName: string;
    buyerEmail: string;
    type: 'one_time' | 'subscription';
    itemId: string;
    itemTitle: string;
    amount: number;
    paymentMethod: PaymentOrder['paymentMethod'];
    billingCycle?: SubscriptionPlan['billingCycle'];
  }) => PaymentOrder;
  cancelUserSubscription: () => void;
  upsertSubscriptionPlan: (plan: SubscriptionPlan, originalId?: string) => void;
  deleteSubscriptionPlan: (id: string) => void;
  updateOrderStatus: (id: string, status: PaymentOrder['status']) => void;
  deleteOrder: (id: string) => void;
  getArticle: (slug: string) => ArticleContent;
  upsertArticle: (categorySlug: string, article: ArticleContent, originalSlug?: string) => void;
  deleteArticle: (categorySlug: string, articleSlug: string) => void;
  upsertCategory: (cat: DocCategory, originalSlug?: string) => void;
  deleteCategory: (slug: string) => void;
  upsertXlTest: (problem: XlTestProblem, originalCode?: string) => void;
  deleteXlTest: (code: string) => void;
  upsertChallenge: (challenge: BeChallenge, originalId?: string) => void;
  deleteChallenge: (id: string) => void;
  addChallengeSubmission: (
    submission: Omit<ChallengeSubmission, 'id' | 'status' | 'submittedAt'>
  ) => void;
  reviewChallengeSubmission: (
    id: string,
    decision: 'Disetujui' | 'Ditolak',
    awardPoints?: number
  ) => void;
  deleteChallengeSubmission: (id: string) => void;
  updateSolverPoints: (name: string, points: number, challenges: number, badge?: string) => void;
  addSolver: (solver: Omit<LeaderboardSolver, 'rank'>) => void;
  deleteSolver: (name: string) => void;
  upsertMiniTask: (task: MiniTaskItem, originalId?: string) => void;
  deleteMiniTask: (id: string) => void;
  upsertPatternPuzzle: (puzzle: CmsPatternPuzzle, originalId?: string) => void;
  deletePatternPuzzle: (id: string) => void;
  upsertScreencast: (item: ScreencastItem, originalId?: string) => void;
  deleteScreencast: (id: string) => void;
  upsertFaq: (item: FaqItem, originalId?: string) => void;
  deleteFaq: (id: string) => void;
  upsertProduct: (product: MemberProduct, originalId?: string) => void;
  deleteProduct: (id: string) => void;
  addTicket: (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => void;
  updateTicket: (id: string, patch: Partial<SupportTicket>) => void;
  deleteTicket: (id: string) => void;
  toggleMemberStatus: (id: string) => void;
  updateMemberTier: (id: string, tier: MemberUser['tier']) => void;
  updateMember: (id: string, patch: Partial<Omit<MemberUser, 'id'>>) => void;
  addMember: (member: Omit<MemberUser, 'id' | 'joinedAt'>) => void;
  deleteMember: (id: string) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  importCmsState: (jsonText: string) => { ok: boolean; error?: string };
  clearAuditLogs: () => void;
  resetAllData: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CmsState>(loadInitialState);
  const [userAccess, setUserAccess] = useState<UserAccessState>(loadUserAccess);
  const [memberSession, setMemberSession] = useState<MemberSession | null>(loadMemberSession);
  const [dbStatus, setDbStatus] = useState<DbSyncStatus>('connecting');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const skipNextRemoteSyncRef = useRef(true);
  const hydratedFromApiRef = useRef(false);

  // Hydrate live state from MongoDB API on mount (seamless localStorage fallback if offline)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/cms/state');
        if (!res.ok) throw new Error('API unavailable');
        const remote = (await res.json()) as Partial<CmsState>;
        if (!cancelled) {
          skipNextRemoteSyncRef.current = true;
          hydratedFromApiRef.current = true;
          setState(hydrateState(remote));
          setDbStatus('connected');
          setLastSyncedAt(formatNow());
        }
      } catch {
        if (!cancelled) {
          setDbStatus('offline');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const syncStateToApi = async (payload: CmsState): Promise<boolean> => {
    setDbStatus('syncing');
    try {
      const res = await fetch('/api/cms/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Sync failed');
      hydratedFromApiRef.current = true;
      setDbStatus('connected');
      setLastSyncedAt(formatNow());
      return true;
    } catch {
      setDbStatus('offline');
      return false;
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }

    if (skipNextRemoteSyncRef.current) {
      skipNextRemoteSyncRef.current = false;
      return;
    }
    if (!hydratedFromApiRef.current) return;

    const timer = setTimeout(() => {
      void syncStateToApi(state);
    }, 350);
    return () => clearTimeout(timer);
  }, [state]);

  const syncNow = () => syncStateToApi(state);

  useEffect(() => {
    try {
      localStorage.setItem(USER_ACCESS_KEY, JSON.stringify(userAccess));
    } catch {
      // ignore
    }
  }, [userAccess]);

  useEffect(() => {
    try {
      if (memberSession) {
        localStorage.setItem(MEMBER_SESSION_KEY, JSON.stringify(memberSession));
        localStorage.setItem('be_member_name', memberSession.name);
      } else {
        localStorage.removeItem(MEMBER_SESSION_KEY);
      }
    } catch {
      // ignore
    }
  }, [memberSession]);

  const activeMember = memberSession
    ? state.members.find(
        (m) =>
          m.id === memberSession.memberId ||
          m.email.toLowerCase() === memberSession.email.toLowerCase()
      ) ?? null
    : null;

  const hydrateMemberAccessFromOrders = (email: string, orders: PaymentOrder[], plans: SubscriptionPlan[]) => {
    const paidForEmail = orders.filter(
      (o) => o.buyerEmail.toLowerCase() === email.toLowerCase() && o.status === 'Lunas'
    );
    const subOrder = paidForEmail.find((o) => o.type === 'subscription');
    const boughtSlugs = paidForEmail
      .filter((o) => o.type === 'one_time')
      .map((o) => o.itemId);

    setUserAccess((prev) => {
      const mergedSlugs = Array.from(new Set([...prev.purchasedCategorySlugs, ...boughtSlugs]));
      if (subOrder) {
        const matchedPlan = plans.find((p) => p.id === subOrder.itemId);
        return {
          subscriptionPlanId: subOrder.itemId,
          subscriptionPlanName: matchedPlan?.name ?? subOrder.itemTitle,
          subscriptionExpiresAt: subOrder.expiresAt ?? 'Aktif',
          purchasedCategorySlugs: mergedSlugs,
        };
      }
      return {
        ...prev,
        purchasedCategorySlugs: mergedSlugs,
      };
    });
  };

  const loginMember = async (email: string, password: string): Promise<MemberAuthResult> => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    if (!cleanEmail || !cleanPassword) {
      return {
        ok: false,
        code: 'INVALID_CREDENTIALS',
        error: 'Masukkan email dan kata sandi kamu.',
      };
    }

    // Try Express + MongoDB auth endpoint first when online
    try {
      const res = await fetch('/api/auth/member/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password: cleanPassword }),
      });
      if (res.status !== 404 && res.status !== 502 && res.status !== 503) {
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          code?: MemberAuthResult['code'];
          session?: MemberSession;
        };
        if (!res.ok || !data.ok || !data.session) {
          return {
            ok: false,
            code: data.code ?? 'INVALID_CREDENTIALS',
            error: data.error ?? 'Email atau kata sandi tidak sesuai.',
          };
        }
        setMemberSession(data.session);
        hydrateMemberAccessFromOrders(data.session.email, state.orders, state.subscriptionPlans);
        return { ok: true };
      }
    } catch {
      // fallback to local CMS store verification when API server is offline
    }

    const found = state.members.find((m) => m.email.toLowerCase() === cleanEmail);
    if (!found) {
      return {
        ok: false,
        code: 'INVALID_CREDENTIALS',
        error: 'Email belum terdaftar sebagai member. Silakan daftar akun baru terlebih dahulu.',
      };
    }
    if (found.status !== 'Aktif') {
      return {
        ok: false,
        code: 'ACCOUNT_INACTIVE',
        error: 'Akun member kamu sedang dinonaktifkan oleh Admin. Hubungi Pusat Bantuan.',
      };
    }

    const inputHash = await hashMemberPassword(cleanPassword);
    const expectedHash = found.passwordHash ?? DEFAULT_MEMBER_PASSWORD_HASH;
    if (inputHash !== expectedHash) {
      return {
        ok: false,
        code: 'INVALID_CREDENTIALS',
        error: 'Kata sandi salah. Periksa kembali atau gunakan kata sandi yang terdaftar.',
      };
    }

    const session: MemberSession = {
      memberId: found.id,
      name: found.name,
      email: found.email,
      tier: found.tier,
      token: generateSessionToken(),
      loggedInAt: formatNow(),
      expiresAt: Date.now() + SESSION_TTL_MS,
    };
    setMemberSession(session);
    hydrateMemberAccessFromOrders(found.email, state.orders, state.subscriptionPlans);
    return { ok: true };
  };

  const registerMember = async (
    name: string,
    email: string,
    password: string
  ): Promise<MemberAuthResult> => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanName || !cleanEmail) {
      return { ok: false, error: 'Nama lengkap dan email wajib diisi.' };
    }
    if (cleanPassword.length < 6) {
      return {
        ok: false,
        code: 'WEAK_PASSWORD',
        error: 'Kata sandi minimal 6 karakter agar akun aman.',
      };
    }

    // Try Express + MongoDB register endpoint first
    try {
      const res = await fetch('/api/auth/member/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: cleanName, email: cleanEmail, password: cleanPassword }),
      });
      if (res.status !== 404 && res.status !== 502 && res.status !== 503) {
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          code?: MemberAuthResult['code'];
          member?: MemberUser;
          session?: MemberSession;
        };
        if (!res.ok || !data.ok || !data.session) {
          return {
            ok: false,
            code: data.code,
            error: data.error ?? 'Gagal mendaftarkan akun member.',
          };
        }
        if (data.member) {
          setState((prev) => ({
            ...prev,
            members: [data.member!, ...prev.members.filter((m) => m.id !== data.member!.id)],
          }));
        }
        setMemberSession(data.session);
        return { ok: true };
      }
    } catch {
      // fallback to local CMS store
    }

    const exists = state.members.some((m) => m.email.toLowerCase() === cleanEmail);
    if (exists) {
      return {
        ok: false,
        code: 'EMAIL_EXISTS',
        error: 'Email ini sudah terdaftar. Silakan masuk menggunakan tab Masuk.',
      };
    }

    const passwordHash = await hashMemberPassword(cleanPassword);
    const newMember: MemberUser = {
      id: `USR-${String(state.members.length + 1).padStart(3, '0')}`,
      name: cleanName,
      email: cleanEmail,
      passwordHash,
      tier: 'Gratis',
      joinedAt: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      xlTestsDone: 0,
      status: 'Aktif',
    };

    setState((prev) => ({
      ...prev,
      members: [newMember, ...prev.members],
      auditLogs: appendLog(
        prev.auditLogs,
        'Member',
        'Registrasi',
        `Member baru ${newMember.name} (${newMember.email}) mendaftar melalui Portal Member.`
      ),
    }));

    const session: MemberSession = {
      memberId: newMember.id,
      name: newMember.name,
      email: newMember.email,
      tier: newMember.tier,
      token: generateSessionToken(),
      loggedInAt: formatNow(),
      expiresAt: Date.now() + SESSION_TTL_MS,
    };
    setMemberSession(session);
    return { ok: true };
  };

  const logoutMember = () => {
    setMemberSession(null);
    try {
      localStorage.removeItem(MEMBER_SESSION_KEY);
      localStorage.removeItem('be_member_name');
    } catch {
      // ignore
    }
  };

  const hasCategoryAccess = (category: DocCategory): boolean => {
    const model = category.accessModel ?? 'free';
    if (model === 'free') return true;
    const isLifetime = userAccess.subscriptionPlanId === 'plan-lifetime';
    if (isLifetime) return true;
    const hasSub = Boolean(userAccess.subscriptionPlanId);
    const hasBought = userAccess.purchasedCategorySlugs.includes(category.slug);
    if (model === 'one_time') return hasBought;
    if (model === 'subscription') return hasSub;
    return hasSub || hasBought;
  };

  const hasArticleAccess = (category: DocCategory, topicIndex: number): boolean => {
    if (hasCategoryAccess(category)) return true;
    const previewCount = category.previewCount ?? 1;
    return topicIndex >= 0 && topicIndex < previewCount;
  };

  const completePurchase: CmsContextValue['completePurchase'] = (params) => {
    const now = new Date();
    let expiresAt: string | undefined;
    if (params.type === 'subscription') {
      if (params.billingCycle === 'lifetime') {
        expiresAt = 'Selamanya (Lifetime)';
      } else {
        const exp = new Date(now);
        if (params.billingCycle === 'yearly') exp.setFullYear(exp.getFullYear() + 1);
        else exp.setMonth(exp.getMonth() + 1);
        expiresAt = exp.toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
      }
    }

    const order: PaymentOrder = {
      id: `INV-${now.getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`,
      buyerName: params.buyerName.trim() || 'Member PerdalamExcel',
      buyerEmail: params.buyerEmail.trim() || 'member@perdalamexcel.id',
      type: params.type,
      itemId: params.itemId,
      itemTitle: params.itemTitle,
      amount: params.amount,
      paymentMethod: params.paymentMethod,
      status: 'Lunas',
      createdAt: formatNow(),
      expiresAt,
    };

    // Unlock access immediately for user
    if (params.type === 'subscription') {
      setUserAccess((prev) => ({
        ...prev,
        subscriptionPlanId: params.itemId,
        subscriptionPlanName: params.itemTitle,
        subscriptionExpiresAt: expiresAt ?? 'Aktif',
      }));
    } else {
      setUserAccess((prev) => ({
        ...prev,
        purchasedCategorySlugs: prev.purchasedCategorySlugs.includes(params.itemId)
          ? prev.purchasedCategorySlugs
          : [...prev.purchasedCategorySlugs, params.itemId],
      }));
    }

    // Save member name locally for seamless portal experience
    try {
      localStorage.setItem('be_member_name', order.buyerName);
    } catch {
      // ignore
    }

    // Persist order + upgrade member tier in CMS/MongoDB
    setState((prev) => {
      const existingMember = prev.members.find(
        (m) => m.email.toLowerCase() === order.buyerEmail.toLowerCase()
      );
      const members = existingMember
        ? prev.members.map((m) =>
            m.id === existingMember.id
              ? {
                  ...m,
                  tier: params.type === 'subscription' ? ('Pro Member' as const) : m.tier,
                  status: 'Aktif' as const,
                }
              : m
          )
        : [
            {
              id: `USR-${String(prev.members.length + 1).padStart(3, '0')}`,
              name: order.buyerName,
              email: order.buyerEmail,
              tier:
                params.type === 'subscription' ? ('Pro Member' as const) : ('Gratis' as const),
              joinedAt: now.toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              }),
              xlTestsDone: 0,
              status: 'Aktif' as const,
            },
            ...prev.members,
          ];

      return {
        ...prev,
        orders: [order, ...prev.orders],
        members,
        auditLogs: appendLog(
          prev.auditLogs,
          'Transaksi',
          params.type === 'subscription' ? 'Langganan Baru' : 'Beli Kurikulum',
          `${order.id} · ${order.buyerName} membeli ${order.itemTitle} (Rp${order.amount.toLocaleString('id-ID')}).`
        ),
      };
    });

    return order;
  };

  const cancelUserSubscription = () => {
    setUserAccess((prev) => ({
      ...prev,
      subscriptionPlanId: null,
      subscriptionPlanName: null,
      subscriptionExpiresAt: null,
    }));
  };

  const upsertSubscriptionPlan = (plan: SubscriptionPlan, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? plan.id;
      const exists = prev.subscriptionPlans.some((p) => p.id === key);
      const subscriptionPlans = exists
        ? prev.subscriptionPlans.map((p) => (p.id === key ? plan : p))
        : [...prev.subscriptionPlans, plan];
      return {
        ...prev,
        subscriptionPlans,
        auditLogs: appendLog(
          prev.auditLogs,
          'Langganan',
          exists ? 'Perbarui Paket' : 'Tambah Paket',
          `Paket "${plan.name}" (Rp${plan.price.toLocaleString('id-ID')} ${plan.billingLabel}).`
        ),
      };
    });
  };

  const deleteSubscriptionPlan = (id: string) => {
    setState((prev) => ({
      ...prev,
      subscriptionPlans: prev.subscriptionPlans.filter((p) => p.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'Langganan', 'Hapus Paket', `Menghapus paket ${id}.`),
    }));
  };

  const updateOrderStatus = (id: string, status: PaymentOrder['status']) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
      auditLogs: appendLog(
        prev.auditLogs,
        'Transaksi',
        'Status Order',
        `Order ${id} diubah menjadi ${status}.`
      ),
    }));
  };

  const deleteOrder = (id: string) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.filter((o) => o.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'Transaksi', 'Hapus Order', `Menghapus transaksi ${id}.`),
    }));
  };

  const getArticle = (slug: string): ArticleContent => {
    if (state.customArticles[slug]) {
      return state.customArticles[slug];
    }
    const base = getArticleContent(slug);
    for (const cat of state.categories) {
      const found = cat.topics.find((t) => t.slug === slug);
      if (found) {
        return {
          ...base,
          title: found.title,
          categoryTitle: cat.title,
          categorySlug: cat.slug,
        };
      }
    }
    return base;
  };

  const upsertArticle = (categorySlug: string, article: ArticleContent, originalSlug?: string) => {
    setState((prev) => {
      const categories = prev.categories.map((cat) => {
        const filtered = originalSlug
          ? cat.topics.filter((t) => t.slug !== originalSlug && t.slug !== article.slug)
          : cat.topics.filter((t) => t.slug !== article.slug);

        if (cat.slug === categorySlug) {
          const updatedTopics = [{ title: article.title, slug: article.slug }, ...filtered];
          return {
            ...cat,
            topics: updatedTopics,
            topicCount: Math.max(cat.topicCount, updatedTopics.length),
          };
        }
        return { ...cat, topics: filtered };
      });

      const nextCustom = { ...prev.customArticles };
      if (originalSlug && originalSlug !== article.slug) {
        delete nextCustom[originalSlug];
      }
      nextCustom[article.slug] = article;

      return {
        ...prev,
        categories,
        customArticles: nextCustom,
        auditLogs: appendLog(
          prev.auditLogs,
          'Artikel',
          originalSlug ? 'Perbarui' : 'Publikasi',
          `Artikel "${article.title}" (/${article.slug}).`
        ),
      };
    });
  };

  const deleteArticle = (categorySlug: string, articleSlug: string) => {
    setState((prev) => {
      const categories = prev.categories.map((cat) => {
        if (cat.slug !== categorySlug) return cat;
        const topics = cat.topics.filter((t) => t.slug !== articleSlug);
        return { ...cat, topics, topicCount: Math.max(topics.length, cat.topicCount - 1) };
      });
      const nextCustom = { ...prev.customArticles };
      delete nextCustom[articleSlug];
      return {
        ...prev,
        categories,
        customArticles: nextCustom,
        auditLogs: appendLog(prev.auditLogs, 'Artikel', 'Hapus', `Menghapus artikel /${articleSlug}.`),
      };
    });
  };

  const upsertCategory = (cat: DocCategory, originalSlug?: string) => {
    setState((prev) => {
      const exists = prev.categories.some((c) => c.slug === (originalSlug ?? cat.slug));
      const categories = exists
        ? prev.categories.map((c) => (c.slug === (originalSlug ?? cat.slug) ? cat : c))
        : [cat, ...prev.categories];
      return {
        ...prev,
        categories,
        auditLogs: appendLog(
          prev.auditLogs,
          'Kategori',
          exists ? 'Perbarui' : 'Tambah',
          `Kategori "${cat.title}" (/docs/${cat.slug}).`
        ),
      };
    });
  };

  const deleteCategory = (slug: string) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.slug !== slug),
      auditLogs: appendLog(prev.auditLogs, 'Kategori', 'Hapus', `Menghapus kategori /docs/${slug}.`),
    }));
  };

  const upsertXlTest = (problem: XlTestProblem, originalCode?: string) => {
    setState((prev) => {
      const key = originalCode ?? problem.code;
      const exists = prev.xlTestProblems.some((p) => p.code === key);
      const xlTestProblems = exists
        ? prev.xlTestProblems.map((p) => (p.code === key ? problem : p))
        : [problem, ...prev.xlTestProblems];
      return {
        ...prev,
        xlTestProblems,
        auditLogs: appendLog(
          prev.auditLogs,
          'XL-Test',
          exists ? 'Perbarui' : 'Tambah',
          `Soal ${problem.code} — ${problem.title} (${problem.level}).`
        ),
      };
    });
  };

  const deleteXlTest = (code: string) => {
    setState((prev) => ({
      ...prev,
      xlTestProblems: prev.xlTestProblems.filter((p) => p.code !== code),
      auditLogs: appendLog(prev.auditLogs, 'XL-Test', 'Hapus', `Menghapus soal ${code}.`),
    }));
  };

  const upsertChallenge = (challenge: BeChallenge, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? challenge.id;
      const exists = prev.challenges.some((c) => c.id === key);
      const challenges = exists
        ? prev.challenges.map((c) => (c.id === key ? challenge : c))
        : [challenge, ...prev.challenges];
      return {
        ...prev,
        challenges,
        auditLogs: appendLog(
          prev.auditLogs,
          'BE-Challenge',
          exists ? 'Perbarui' : 'Tambah',
          `Challenge ${challenge.code} — ${challenge.title}.`
        ),
      };
    });
  };

  const deleteChallenge = (id: string) => {
    setState((prev) => ({
      ...prev,
      challenges: prev.challenges.filter((c) => c.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'BE-Challenge', 'Hapus', `Menghapus challenge ${id}.`),
    }));
  };

  const rerank = (list: LeaderboardSolver[]): LeaderboardSolver[] =>
    [...list]
      .sort((a, b) => b.points - a.points)
      .map((s, idx) => ({ ...s, rank: idx + 1 }));

  const badgeForPoints = (pts: number) => {
    if (pts >= 400) return 'Grandmaster';
    if (pts >= 340) return 'Master';
    if (pts >= 280) return 'Expert';
    return 'Solver';
  };

  const addChallengeSubmission = (
    submission: Omit<ChallengeSubmission, 'id' | 'status' | 'submittedAt'>
  ) => {
    const entry: ChallengeSubmission = {
      ...submission,
      id: `SUB-${Math.floor(300 + Math.random() * 699)}`,
      status: 'Pending',
      submittedAt: formatNow(),
    };
    setState((prev) => ({
      ...prev,
      challengeSubmissions: [entry, ...prev.challengeSubmissions],
      auditLogs: appendLog(
        prev.auditLogs,
        'BE-Challenge',
        'Submisi Baru',
        `${entry.solverName} mengirim solusi untuk ${entry.challengeCode}.`
      ),
    }));
  };

  const reviewChallengeSubmission = (
    id: string,
    decision: 'Disetujui' | 'Ditolak',
    awardPoints = 50
  ) => {
    setState((prev) => {
      const target = prev.challengeSubmissions.find((s) => s.id === id);
      if (!target) return prev;

      const challengeSubmissions = prev.challengeSubmissions.map((s) =>
        s.id === id
          ? {
              ...s,
              status: decision,
              awardedPoints: decision === 'Disetujui' ? awardPoints : 0,
            }
          : s
      );

      let leaderboard = prev.leaderboard;
      let challenges = prev.challenges;

      if (decision === 'Disetujui' && target.status !== 'Disetujui') {
        const existingSolver = prev.leaderboard.find(
          (l) => l.name.toLowerCase() === target.solverName.toLowerCase()
        );
        if (existingSolver) {
          const nextPts = existingSolver.points + awardPoints;
          leaderboard = rerank(
            prev.leaderboard.map((l) =>
              l.name === existingSolver.name
                ? {
                    ...l,
                    points: nextPts,
                    challenges: l.challenges + 1,
                    badge: badgeForPoints(nextPts),
                  }
                : l
            )
          );
        } else {
          leaderboard = rerank([
            ...prev.leaderboard,
            {
              rank: prev.leaderboard.length + 1,
              name: target.solverName,
              points: awardPoints,
              challenges: 1,
              badge: badgeForPoints(awardPoints),
            },
          ]);
        }

        challenges = prev.challenges.map((c) =>
          c.id === target.challengeId ? { ...c, submissions: c.submissions + 1 } : c
        );
      }

      return {
        ...prev,
        challengeSubmissions,
        leaderboard,
        challenges,
        auditLogs: appendLog(
          prev.auditLogs,
          'BE-Challenge',
          decision === 'Disetujui' ? 'Setujui Submisi' : 'Tolak Submisi',
          `${target.id} (${target.solverName} · ${target.challengeCode})${
            decision === 'Disetujui' ? ` +${awardPoints} poin` : ''
          }.`
        ),
      };
    });
  };

  const deleteChallengeSubmission = (id: string) => {
    setState((prev) => ({
      ...prev,
      challengeSubmissions: prev.challengeSubmissions.filter((s) => s.id !== id),
    }));
  };

  const updateSolverPoints = (
    name: string,
    points: number,
    challenges: number,
    badge?: string
  ) => {
    const safePoints = Math.max(0, points);
    const safeChallenges = Math.max(0, challenges);
    setState((prev) => ({
      ...prev,
      leaderboard: rerank(
        prev.leaderboard.map((s) =>
          s.name === name
            ? {
                ...s,
                points: safePoints,
                challenges: safeChallenges,
                badge: badge ?? badgeForPoints(safePoints),
              }
            : s
        )
      ),
      auditLogs: appendLog(
        prev.auditLogs,
        'BE-Challenge',
        'Skor Solver',
        `Skor ${name} diperbarui menjadi ${safePoints} poin (${safeChallenges} challenge).`
      ),
    }));
  };

  const addSolver = (solver: Omit<LeaderboardSolver, 'rank'>) => {
    setState((prev) => ({
      ...prev,
      leaderboard: rerank([...prev.leaderboard, { ...solver, rank: prev.leaderboard.length + 1 }]),
      auditLogs: appendLog(
        prev.auditLogs,
        'BE-Challenge',
        'Tambah Solver',
        `Menambahkan ${solver.name} (${solver.points} pt) ke Leaderboard.`
      ),
    }));
  };

  const deleteSolver = (name: string) => {
    setState((prev) => ({
      ...prev,
      leaderboard: rerank(prev.leaderboard.filter((s) => s.name !== name)),
      auditLogs: appendLog(
        prev.auditLogs,
        'BE-Challenge',
        'Hapus Solver',
        `Menghapus ${name} dari Leaderboard.`
      ),
    }));
  };

  const upsertMiniTask = (task: MiniTaskItem, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? task.id;
      const exists = prev.miniTasks.some((m) => m.id === key);
      const miniTasks = exists
        ? prev.miniTasks.map((m) => (m.id === key ? task : m))
        : [task, ...prev.miniTasks];
      return {
        ...prev,
        miniTasks,
        auditLogs: appendLog(
          prev.auditLogs,
          'Mini-Task',
          exists ? 'Perbarui' : 'Tambah',
          `Soal ${task.code} — ${task.title}.`
        ),
      };
    });
  };

  const deleteMiniTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      miniTasks: prev.miniTasks.filter((m) => m.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'Mini-Task', 'Hapus', `Menghapus Mini-Task ${id}.`),
    }));
  };

  const upsertPatternPuzzle = (puzzle: CmsPatternPuzzle, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? puzzle.id;
      const exists = prev.patternPuzzles.some((p) => p.id === key);
      const patternPuzzles = exists
        ? prev.patternPuzzles.map((p) => (p.id === key ? puzzle : p))
        : [puzzle, ...prev.patternPuzzles];
      return {
        ...prev,
        patternPuzzles,
        auditLogs: appendLog(
          prev.auditLogs,
          'Pattern',
          exists ? 'Perbarui' : 'Tambah',
          `Pattern ${puzzle.code} — ${puzzle.title} (${puzzle.targetCells.length} sel aktif).`
        ),
      };
    });
  };

  const deletePatternPuzzle = (id: string) => {
    setState((prev) => ({
      ...prev,
      patternPuzzles: prev.patternPuzzles.filter((p) => p.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'Pattern', 'Hapus', `Menghapus Pattern Challenge ${id}.`),
    }));
  };

  const upsertScreencast = (item: ScreencastItem, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? item.id;
      const exists = prev.screencasts.some((v) => v.id === key);
      const screencasts = exists
        ? prev.screencasts.map((v) => (v.id === key ? item : v))
        : [item, ...prev.screencasts];
      return {
        ...prev,
        screencasts,
        auditLogs: appendLog(
          prev.auditLogs,
          'Video',
          exists ? 'Perbarui' : 'Tambah',
          `Video "${item.title}" (${item.duration}).`
        ),
      };
    });
  };

  const deleteScreencast = (id: string) => {
    setState((prev) => ({
      ...prev,
      screencasts: prev.screencasts.filter((v) => v.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'Video', 'Hapus', `Menghapus Tutorial Video ${id}.`),
    }));
  };

  const upsertFaq = (item: FaqItem, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? item.id;
      const exists = prev.faqs.some((f) => f.id === key);
      const faqs = exists
        ? prev.faqs.map((f) => (f.id === key ? item : f))
        : [item, ...prev.faqs];
      return {
        ...prev,
        faqs,
        auditLogs: appendLog(
          prev.auditLogs,
          'FAQ',
          exists ? 'Perbarui' : 'Tambah',
          `FAQ [${item.category}]: "${item.question}".`
        ),
      };
    });
  };

  const deleteFaq = (id: string) => {
    setState((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((f) => f.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'FAQ', 'Hapus', `Menghapus item FAQ ${id}.`),
    }));
  };

  const upsertProduct = (product: MemberProduct, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? product.id;
      const exists = prev.products.some((p) => p.id === key);
      const products = exists
        ? prev.products.map((p) => (p.id === key ? product : p))
        : [product, ...prev.products];
      return {
        ...prev,
        products,
        auditLogs: appendLog(
          prev.auditLogs,
          'Produk',
          exists ? 'Perbarui' : 'Tambah',
          `Produk "${product.title}" (${product.price}).`
        ),
      };
    });
  };

  const deleteProduct = (id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'Produk', 'Hapus', `Menghapus produk ${id}.`),
    }));
  };

  const addTicket = (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => {
    const newTicket: SupportTicket = {
      ...ticket,
      id: `TKT-${Math.floor(200 + Math.random() * 799)}`,
      status: 'Baru',
      createdAt: formatNow(),
    };
    setState((prev) => ({
      ...prev,
      tickets: [newTicket, ...prev.tickets],
      auditLogs: appendLog(
        prev.auditLogs,
        'Inbox',
        'Tiket Masuk',
        `${newTicket.id} dari ${newTicket.name} (${newTicket.source}).`
      ),
    }));
  };

  const updateTicket = (id: string, patch: Partial<SupportTicket>) => {
    setState((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      auditLogs: appendLog(
        prev.auditLogs,
        'Inbox',
        patch.reply ? 'Balas Tiket' : 'Ubah Status',
        `Tiket ${id}${patch.status ? ` → ${patch.status}` : ''}.`
      ),
    }));
  };

  const deleteTicket = (id: string) => {
    setState((prev) => ({
      ...prev,
      tickets: prev.tickets.filter((t) => t.id !== id),
      auditLogs: appendLog(prev.auditLogs, 'Inbox', 'Hapus', `Menghapus tiket ${id}.`),
    }));
  };

  const toggleMemberStatus = (id: string) => {
    setState((prev) => {
      const target = prev.members.find((m) => m.id === id);
      return {
        ...prev,
        members: prev.members.map((m) =>
          m.id === id ? { ...m, status: m.status === 'Aktif' ? 'Nonaktif' : 'Aktif' } : m
        ),
        auditLogs: appendLog(
          prev.auditLogs,
          'Member',
          'Status Akun',
          `Toggle status akun ${target?.name ?? id}.`
        ),
      };
    });
  };

  const updateMemberTier = (id: string, tier: MemberUser['tier']) => {
    setState((prev) => {
      const target = prev.members.find((m) => m.id === id);
      return {
        ...prev,
        members: prev.members.map((m) => (m.id === id ? { ...m, tier } : m)),
        auditLogs: appendLog(
          prev.auditLogs,
          'Member',
          'Ubah Role',
          `${target?.name ?? id} diubah ke ${tier}.`
        ),
      };
    });
  };

  const updateMember = (id: string, patch: Partial<Omit<MemberUser, 'id'>>) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, ...patch } : m)),
      auditLogs: appendLog(
        prev.auditLogs,
        'Member',
        'Perbarui',
        `Data member ${patch.name ?? id} diperbarui.`
      ),
    }));
  };

  const addMember = (member: Omit<MemberUser, 'id' | 'joinedAt'>) => {
    setState((prev) => {
      const exists = prev.members.some(
        (m) => m.email.toLowerCase() === member.email.trim().toLowerCase()
      );
      if (exists) return prev;
      const next: MemberUser = {
        ...member,
        id: `USR-${String(prev.members.length + 1).padStart(3, '0')}`,
        joinedAt: new Date().toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };
      return {
        ...prev,
        members: [next, ...prev.members],
        auditLogs: appendLog(
          prev.auditLogs,
          'Member',
          'Tambah',
          `Member baru ${next.name} (${next.tier}).`
        ),
      };
    });
  };

  const deleteMember = (id: string) => {
    setState((prev) => {
      const target = prev.members.find((m) => m.id === id);
      return {
        ...prev,
        members: prev.members.filter((m) => m.id !== id),
        auditLogs: appendLog(
          prev.auditLogs,
          'Member',
          'Hapus',
          `Menghapus member ${target?.name ?? id}.`
        ),
      };
    });
  };

  const updateSettings = (patch: Partial<SiteSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
      auditLogs: appendLog(
        prev.auditLogs,
        'Sistem',
        'Simpan Konfigurasi',
        'Pengaturan Hero, banner, dan situs publik diperbarui.'
      ),
    }));
  };

  const importCmsState = (jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<CmsState>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Format JSON tidak valid.' };
      }
      const next = hydrateState(parsed);
      setState({
        ...next,
        auditLogs: appendLog(
          next.auditLogs,
          'Sistem',
          'Import Backup',
          'Seluruh data CMS dipulihkan dari file backup JSON.'
        ),
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Gagal membaca file JSON. Pastikan format sesuai hasil export.' };
    }
  };

  const clearAuditLogs = () => {
    setState((prev) => ({ ...prev, auditLogs: [] }));
  };

  const resetAllData = () => {
    const def = createDefaultCmsState();
    setState(def);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    if (hydratedFromApiRef.current) {
      void fetch('/api/cms/reset', { method: 'POST' })
        .then((r) => {
          if (r.ok) {
            setDbStatus('connected');
            setLastSyncedAt(formatNow());
          }
        })
        .catch(() => {
          setDbStatus('offline');
        });
    }
  };

  return (
    <CmsContext.Provider
      value={{
        state,
        userAccess,
        memberSession,
        activeMember,
        dbStatus,
        lastSyncedAt,
        syncNow,
        loginMember,
        registerMember,
        logoutMember,
        hasCategoryAccess,
        hasArticleAccess,
        completePurchase,
        cancelUserSubscription,
        upsertSubscriptionPlan,
        deleteSubscriptionPlan,
        updateOrderStatus,
        deleteOrder,
        getArticle,
        upsertArticle,
        deleteArticle,
        upsertCategory,
        deleteCategory,
        upsertXlTest,
        deleteXlTest,
        upsertChallenge,
        deleteChallenge,
        addChallengeSubmission,
        reviewChallengeSubmission,
        deleteChallengeSubmission,
        updateSolverPoints,
        addSolver,
        deleteSolver,
        upsertMiniTask,
        deleteMiniTask,
        upsertPatternPuzzle,
        deletePatternPuzzle,
        upsertScreencast,
        deleteScreencast,
        upsertFaq,
        deleteFaq,
        upsertProduct,
        deleteProduct,
        addTicket,
        updateTicket,
        deleteTicket,
        toggleMemberStatus,
        updateMemberTier,
        updateMember,
        addMember,
        deleteMember,
        updateSettings,
        importCmsState,
        clearAuditLogs,
        resetAllData,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used inside CmsProvider');
  return ctx;
}
