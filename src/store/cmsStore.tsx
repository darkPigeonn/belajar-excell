import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { DOC_CATEGORIES, type DocCategory } from '../data/categories';
import { getArticleContent, type ArticleContent } from '../data/articles';
import {
  BE_CHALLENGES,
  LEADERBOARD_SOLVERS,
  MEMBER_PRODUCTS,
  XL_TEST_PROBLEMS,
  type BeChallenge,
  type MemberProduct,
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
  leaderboard: LeaderboardSolver[];
  products: MemberProduct[];
  tickets: SupportTicket[];
  members: MemberUser[];
  settings: SiteSettings;
}

const STORAGE_KEY = 'be_cms_state_v1';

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
    reply: 'Betul kak Fadhil! Untuk Excel 2019 gunakan INDEX-MATCH karena XLOOKUP tersedia mulai Excel 2021/365.',
  },
];

const DEFAULT_MEMBERS: MemberUser[] = [
  {
    id: 'USR-001',
    name: 'Andi Setiadi',
    email: 'andi@belajarexcel.id',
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

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'BelajarExcel.id',
  heroBadge: 'Platform Belajar Excel terbaik di Indonesia',
  heroTitleLine1: 'Belajar Excel',
  heroTitleLine2: 'dari Dasar hingga Mahir',
  heroDescription:
    'Platform belajar Microsoft Excel gratis dengan materi lengkap, latihan interaktif, dan evaluasi kemampuan untuk pemula hingga tingkat lanjut.',
  championHighlight: 'Juara Indonesia Excel Championship 2026',
  copyrightText: 'Copyright © 2026 Belajar Excel. All rights reserved.',
  showWhatsAppButton: true,
  announcementBanner: '',
};

export function createDefaultCmsState(): CmsState {
  return {
    categories: DOC_CATEGORIES,
    customArticles: {},
    xlTestProblems: XL_TEST_PROBLEMS,
    challenges: BE_CHALLENGES,
    leaderboard: LEADERBOARD_SOLVERS,
    products: MEMBER_PRODUCTS,
    tickets: DEFAULT_TICKETS,
    members: DEFAULT_MEMBERS,
    settings: DEFAULT_SETTINGS,
  };
}

function loadInitialState(): CmsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultCmsState();
    const parsed = JSON.parse(raw) as Partial<CmsState>;
    const def = createDefaultCmsState();
    return {
      categories: parsed.categories?.length ? parsed.categories : def.categories,
      customArticles: parsed.customArticles ?? def.customArticles,
      xlTestProblems: parsed.xlTestProblems?.length ? parsed.xlTestProblems : def.xlTestProblems,
      challenges: parsed.challenges?.length ? parsed.challenges : def.challenges,
      leaderboard: parsed.leaderboard?.length ? parsed.leaderboard : def.leaderboard,
      products: parsed.products?.length ? parsed.products : def.products,
      tickets: parsed.tickets ?? def.tickets,
      members: parsed.members?.length ? parsed.members : def.members,
      settings: { ...def.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return createDefaultCmsState();
  }
}

interface CmsContextValue {
  state: CmsState;
  getArticle: (slug: string) => ArticleContent;
  upsertArticle: (categorySlug: string, article: ArticleContent, originalSlug?: string) => void;
  deleteArticle: (categorySlug: string, articleSlug: string) => void;
  upsertCategory: (cat: DocCategory, originalSlug?: string) => void;
  deleteCategory: (slug: string) => void;
  upsertXlTest: (problem: XlTestProblem, originalCode?: string) => void;
  deleteXlTest: (code: string) => void;
  upsertChallenge: (challenge: BeChallenge, originalId?: string) => void;
  deleteChallenge: (id: string) => void;
  updateSolverPoints: (name: string, points: number, challenges: number) => void;
  addSolver: (solver: Omit<LeaderboardSolver, 'rank'>) => void;
  upsertProduct: (product: MemberProduct, originalId?: string) => void;
  deleteProduct: (id: string) => void;
  addTicket: (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => void;
  updateTicket: (id: string, patch: Partial<SupportTicket>) => void;
  deleteTicket: (id: string) => void;
  toggleMemberStatus: (id: string) => void;
  updateMemberTier: (id: string, tier: MemberUser['tier']) => void;
  addMember: (member: Omit<MemberUser, 'id' | 'joinedAt'>) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  resetAllData: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CmsState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const getArticle = (slug: string): ArticleContent => {
    if (state.customArticles[slug]) {
      return state.customArticles[slug];
    }
    const base = getArticleContent(slug);
    // Sync category title if edited in CMS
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
        // Remove old slug if moved or renamed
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

      return { ...prev, categories, customArticles: nextCustom };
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
      return { ...prev, categories, customArticles: nextCustom };
    });
  };

  const upsertCategory = (cat: DocCategory, originalSlug?: string) => {
    setState((prev) => {
      const exists = prev.categories.some((c) => c.slug === (originalSlug ?? cat.slug));
      const categories = exists
        ? prev.categories.map((c) => (c.slug === (originalSlug ?? cat.slug) ? cat : c))
        : [cat, ...prev.categories];
      return { ...prev, categories };
    });
  };

  const deleteCategory = (slug: string) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.slug !== slug),
    }));
  };

  const upsertXlTest = (problem: XlTestProblem, originalCode?: string) => {
    setState((prev) => {
      const key = originalCode ?? problem.code;
      const exists = prev.xlTestProblems.some((p) => p.code === key);
      const xlTestProblems = exists
        ? prev.xlTestProblems.map((p) => (p.code === key ? problem : p))
        : [problem, ...prev.xlTestProblems];
      return { ...prev, xlTestProblems };
    });
  };

  const deleteXlTest = (code: string) => {
    setState((prev) => ({
      ...prev,
      xlTestProblems: prev.xlTestProblems.filter((p) => p.code !== code),
    }));
  };

  const upsertChallenge = (challenge: BeChallenge, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? challenge.id;
      const exists = prev.challenges.some((c) => c.id === key);
      const challenges = exists
        ? prev.challenges.map((c) => (c.id === key ? challenge : c))
        : [challenge, ...prev.challenges];
      return { ...prev, challenges };
    });
  };

  const deleteChallenge = (id: string) => {
    setState((prev) => ({
      ...prev,
      challenges: prev.challenges.filter((c) => c.id !== id),
    }));
  };

  const rerank = (list: LeaderboardSolver[]): LeaderboardSolver[] =>
    [...list]
      .sort((a, b) => b.points - a.points)
      .map((s, idx) => ({ ...s, rank: idx + 1 }));

  const updateSolverPoints = (name: string, points: number, challenges: number) => {
    setState((prev) => ({
      ...prev,
      leaderboard: rerank(
        prev.leaderboard.map((s) => (s.name === name ? { ...s, points, challenges } : s))
      ),
    }));
  };

  const addSolver = (solver: Omit<LeaderboardSolver, 'rank'>) => {
    setState((prev) => ({
      ...prev,
      leaderboard: rerank([...prev.leaderboard, { ...solver, rank: prev.leaderboard.length + 1 }]),
    }));
  };

  const upsertProduct = (product: MemberProduct, originalId?: string) => {
    setState((prev) => {
      const key = originalId ?? product.id;
      const exists = prev.products.some((p) => p.id === key);
      const products = exists
        ? prev.products.map((p) => (p.id === key ? product : p))
        : [product, ...prev.products];
      return { ...prev, products };
    });
  };

  const deleteProduct = (id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  const addTicket = (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => {
    const newTicket: SupportTicket = {
      ...ticket,
      id: `TKT-${Math.floor(200 + Math.random() * 799)}`,
      status: 'Baru',
      createdAt: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setState((prev) => ({ ...prev, tickets: [newTicket, ...prev.tickets] }));
  };

  const updateTicket = (id: string, patch: Partial<SupportTicket>) => {
    setState((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  };

  const deleteTicket = (id: string) => {
    setState((prev) => ({
      ...prev,
      tickets: prev.tickets.filter((t) => t.id !== id),
    }));
  };

  const toggleMemberStatus = (id: string) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === id ? { ...m, status: m.status === 'Aktif' ? 'Nonaktif' : 'Aktif' } : m
      ),
    }));
  };

  const updateMemberTier = (id: string, tier: MemberUser['tier']) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, tier } : m)),
    }));
  };

  const addMember = (member: Omit<MemberUser, 'id' | 'joinedAt'>) => {
    const next: MemberUser = {
      ...member,
      id: `USR-${String(state.members.length + 1).padStart(3, '0')}`,
      joinedAt: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setState((prev) => ({ ...prev, members: [next, ...prev.members] }));
  };

  const updateSettings = (patch: Partial<SiteSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  };

  const resetAllData = () => {
    const def = createDefaultCmsState();
    setState(def);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <CmsContext.Provider
      value={{
        state,
        getArticle,
        upsertArticle,
        deleteArticle,
        upsertCategory,
        deleteCategory,
        upsertXlTest,
        deleteXlTest,
        upsertChallenge,
        deleteChallenge,
        updateSolverPoints,
        addSolver,
        upsertProduct,
        deleteProduct,
        addTicket,
        updateTicket,
        deleteTicket,
        toggleMemberStatus,
        updateMemberTier,
        addMember,
        updateSettings,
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
