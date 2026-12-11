import { DOC_CATEGORIES, type DocCategory } from '../src/data/categories';
import { getArticleContent, type ArticleContent } from '../src/data/articles';
import {
  DEFAULT_ORDERS,
  DEFAULT_SUBSCRIPTION_PLANS,
  type PaymentOrder,
  type SubscriptionPlan,
} from '../src/data/monetization';
import { DEFAULT_MEMBER_PASSWORD_HASH } from '../src/utils/memberAuth';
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
} from '../src/data/practice';

export interface SeedDataset {
  categories: DocCategory[];
  articles: ArticleContent[];
  xl_test_problems: XlTestProblem[];
  challenges: BeChallenge[];
  challenge_submissions: {
    id: string;
    challengeId: string;
    challengeCode: string;
    challengeTitle: string;
    solverName: string;
    formula: string;
    status: 'Pending' | 'Disetujui' | 'Ditolak';
    awardedPoints?: number;
    submittedAt: string;
  }[];
  leaderboard: {
    rank: number;
    name: string;
    points: number;
    challenges: number;
    badge: string;
  }[];
  mini_tasks: MiniTaskItem[];
  pattern_puzzles: {
    id: string;
    code: string;
    title: string;
    difficulty: 'Pemula' | 'Menengah' | 'Lanjutan';
    description: string;
    gridSize: number;
    targetCells: string[];
    exampleFormula: string;
    secretKey: string;
    presets: { label: string; formula: string; cells: string[] }[];
  }[];
  screencasts: ScreencastItem[];
  faqs: FaqItem[];
  products: MemberProduct[];
  subscription_plans: SubscriptionPlan[];
  orders: PaymentOrder[];
  tickets: {
    id: string;
    source: 'Bantuan' | 'Contact';
    name: string;
    email: string;
    topic: string;
    message: string;
    status: 'Baru' | 'Diproses' | 'Selesai';
    createdAt: string;
    reply?: string;
  }[];
  members: {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    tier: 'Gratis' | 'Pro Member' | 'Admin';
    joinedAt: string;
    xlTestsDone: number;
    status: 'Aktif' | 'Nonaktif';
  }[];
  audit_logs: {
    id: string;
    action: string;
    module: string;
    detail: string;
    timestamp: string;
  }[];
  site_settings: {
    key: 'default';
    siteName: string;
    heroBadge: string;
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroDescription: string;
    championHighlight: string;
    copyrightText: string;
    showWhatsAppButton: boolean;
    announcementBanner: string;
  }[];
}

function serializePatterns(source: PatternPuzzle[]) {
  return source.map((p) => {
    const coords = Array.from({ length: p.gridSize }, (_, i) => i + 1);
    const targetCells: string[] = [];
    for (const r of coords) {
      for (const c of coords) {
        if (p.targetFn(r, c)) targetCells.push(`${r}-${c}`);
      }
    }
    const presets = p.presets.map((pr) => {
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

export function buildSeedDataset(): SeedDataset {
  const seenArticleSlugs = new Set<string>();
  const articles: ArticleContent[] = [];

  for (const cat of DOC_CATEGORIES) {
    for (const topic of cat.topics) {
      if (seenArticleSlugs.has(topic.slug)) continue;
      seenArticleSlugs.add(topic.slug);
      articles.push(getArticleContent(topic.slug));
    }
  }

  return {
    categories: DOC_CATEGORIES,
    articles,
    xl_test_problems: XL_TEST_PROBLEMS,
    challenges: BE_CHALLENGES,
    challenge_submissions: [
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
    ],
    leaderboard: LEADERBOARD_SOLVERS,
    mini_tasks: MINI_TASKS,
    pattern_puzzles: serializePatterns(PATTERN_PUZZLES),
    screencasts: SCREENCASTS,
    faqs: FAQS_LIST,
    products: MEMBER_PRODUCTS,
    subscription_plans: DEFAULT_SUBSCRIPTION_PLANS,
    orders: DEFAULT_ORDERS,
    tickets: [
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
    ],
    members: [
      {
        id: 'USR-001',
        name: 'Andi Setiadi',
        email: 'andi@perdalamexcel.id',
        passwordHash: DEFAULT_MEMBER_PASSWORD_HASH,
        tier: 'Admin',
        joinedAt: '01 Jan 2025',
        xlTestsDone: 48,
        status: 'Aktif',
      },
      {
        id: 'USR-002',
        name: 'Mohammad Ibnu Sabilillah',
        email: 'ibnu.solver@gmail.com',
        passwordHash: DEFAULT_MEMBER_PASSWORD_HASH,
        tier: 'Pro Member',
        joinedAt: '14 Feb 2025',
        xlTestsDone: 34,
        status: 'Aktif',
      },
      {
        id: 'USR-003',
        name: 'Nabila Azzahra',
        email: 'nabila.azz@gmail.com',
        passwordHash: DEFAULT_MEMBER_PASSWORD_HASH,
        tier: 'Pro Member',
        joinedAt: '03 Apr 2025',
        xlTestsDone: 27,
        status: 'Aktif',
      },
      {
        id: 'USR-004',
        name: 'Rizky Pratama Putra',
        email: 'rizky.pp@yahoo.com',
        passwordHash: DEFAULT_MEMBER_PASSWORD_HASH,
        tier: 'Pro Member',
        joinedAt: '22 Mei 2025',
        xlTestsDone: 21,
        status: 'Aktif',
      },
      {
        id: 'USR-005',
        name: 'Salsabila Putri',
        email: 'salsa.putri@gmail.com',
        passwordHash: DEFAULT_MEMBER_PASSWORD_HASH,
        tier: 'Gratis',
        joinedAt: '18 Agu 2025',
        xlTestsDone: 9,
        status: 'Aktif',
      },
      {
        id: 'USR-006',
        name: 'Bagus Setiawan',
        email: 'bagus.setiawan@company.id',
        passwordHash: DEFAULT_MEMBER_PASSWORD_HASH,
        tier: 'Gratis',
        joinedAt: '05 Nov 2025',
        xlTestsDone: 5,
        status: 'Nonaktif',
      },
    ],
    audit_logs: [
      {
        id: 'LOG-003',
        action: 'Seed MongoDB',
        module: 'Sistem',
        detail: 'Seluruh 17 koleksi PerdalamExcel diinisialisasi ke MongoDB.',
        timestamp: '11 Des 2026, 09:50',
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
    ],
    site_settings: [
      {
        key: 'default',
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
      },
    ],
  };
}
