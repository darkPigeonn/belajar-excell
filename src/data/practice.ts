export interface XlTestProblem {
  code: string;
  title: string;
  level: 'Easy' | 'Medium' | 'Hard' | 'Championship';
  topic: string;
  instruction: string;
  targetCell: string;
  tableHeaders: string[];
  tableRows: string[][];
  expectedValue: string;
  optimalFormulas: string[];
  acceptedKeywords: string[];
  hint: string;
}

export const XL_TEST_PROBLEMS: XlTestProblem[] = [
  {
    code: 'SBEE012',
    title: 'Total Penjualan Wilayah Jakarta',
    level: 'Easy',
    topic: 'SUMIF / SUMIFS',
    instruction:
      'Hitung total penjualan (kolom C) khusus untuk cabang "Jakarta" pada cell E2 menggunakan fungsi SUMIF atau SUMIFS.',
    targetCell: 'E2',
    tableHeaders: ['A (Cabang)', 'B (Produk)', 'C (Penjualan)'],
    tableRows: [
      ['Jakarta', 'Excel Kit', '450000'],
      ['Bandung', 'Excel Kit', '300000'],
      ['Jakarta', 'Template Pro', '550000'],
      ['Surabaya', 'Excel Kit', '250000'],
      ['Jakarta', 'Dashboard Pack', '600000'],
    ],
    expectedValue: '1.600.000',
    optimalFormulas: ['=SUMIF(A2:A6,"Jakarta",C2:C6)', '=SUMIFS(C2:C6,A2:A6,"Jakarta")'],
    acceptedKeywords: ['SUMIF', 'SUMIFS', 'SUMPRODUCT'],
    hint: 'Gunakan =SUMIF(A2:A6,"Jakarta",C2:C6) atau =SUMIFS(C2:C6,A2:A6,"Jakarta")',
  },
  {
    code: 'SBEE002',
    title: 'Lookup Harga Berdasarkan Kode Produk',
    level: 'Easy',
    topic: 'VLOOKUP / XLOOKUP',
    instruction:
      'Cari harga untuk kode produk di cell E1 ("P-003") dari tabel A2:C5 secara persis (exact match) di cell E2.',
    targetCell: 'E2',
    tableHeaders: ['A (Kode)', 'B (Produk)', 'C (Harga)'],
    tableRows: [
      ['P-001', 'Mouse Ergonomic', '175000'],
      ['P-002', 'Keyboard Wireless', '320000'],
      ['P-003', 'Monitor 24 Inch', '1850000'],
      ['P-004', 'Webcam HD', '410000'],
    ],
    expectedValue: '1.850.000',
    optimalFormulas: ['=VLOOKUP(E1,A2:C5,3,FALSE)', '=XLOOKUP(E1,A2:A5,C2:C5)'],
    acceptedKeywords: ['VLOOKUP', 'XLOOKUP', 'INDEX'],
    hint: 'Gunakan =VLOOKUP(E1,A2:C5,3,FALSE) atau =XLOOKUP(E1,A2:A5,C2:C5)',
  },
  {
    code: 'SBEM008',
    title: 'Status Kelulusan Dua Kriteria',
    level: 'Medium',
    topic: 'IF + AND',
    instruction:
      'Tentukan status "Lulus" jika Nilai Teori (B2) >= 75 DAN Nilai Praktik (C2) >= 80, selain itu "Remedial".',
    targetCell: 'D2',
    tableHeaders: ['A (Peserta)', 'B (Teori)', 'C (Praktik)'],
    tableRows: [
      ['Andini', '82', '88'],
      ['Budi', '78', '74'],
      ['Citra', '90', '85'],
    ],
    expectedValue: 'Lulus',
    optimalFormulas: ['=IF(AND(B2>=75,C2>=80),"Lulus","Remedial")'],
    acceptedKeywords: ['IF', 'AND'],
    hint: 'Gunakan =IF(AND(B2>=75,C2>=80),"Lulus","Remedial")',
  },
  {
    code: 'SBEM015',
    title: 'Ekstrak Nama Depan dari Nama Lengkap',
    level: 'Medium',
    topic: 'LEFT + FIND / TEXTBEFORE',
    instruction:
      'Ambil kata pertama (nama depan) dari cell A2 ("Siti Rahmawati") secara dinamis tanpa hardcode panjang karakter.',
    targetCell: 'B2',
    tableHeaders: ['A (Nama Lengkap)', 'B (Output Target)'],
    tableRows: [
      ['Siti Rahmawati', 'Siti'],
      ['Bambang Pamungkas', 'Bambang'],
      ['Nadia Putri', 'Nadia'],
    ],
    expectedValue: 'Siti',
    optimalFormulas: ['=LEFT(A2,FIND(" ",A2)-1)', '=TEXTBEFORE(A2," ")'],
    acceptedKeywords: ['LEFT', 'FIND', 'SEARCH', 'TEXTBEFORE'],
    hint: 'Gunakan =TEXTBEFORE(A2," ") atau =LEFT(A2,FIND(" ",A2)-1)',
  },
  {
    code: 'SBEH004',
    title: 'Dynamic Filter Produk Stok Menipis',
    level: 'Hard',
    topic: 'FILTER + SORT',
    instruction:
      'Tampilkan daftar produk (A2:C5) yang memiliki Stok (C2:C5) < 10 dan urutkan berdasarkan stok terkecil.',
    targetCell: 'E2',
    tableHeaders: ['A (SKU)', 'B (Barang)', 'C (Stok)'],
    tableRows: [
      ['SKU-01', 'Kertas A4', '25'],
      ['SKU-02', 'Tinta Hitam', '4'],
      ['SKU-03', 'Stapler', '8'],
      ['SKU-04', 'Binder Clip', '15'],
    ],
    expectedValue: 'SKU-02 (4), SKU-03 (8)',
    optimalFormulas: ['=SORT(FILTER(A2:C5,C2:C5<10),3,1)'],
    acceptedKeywords: ['FILTER', 'SORT'],
    hint: 'Gunakan =SORT(FILTER(A2:C5,C2:C5<10),3,1)',
  },
  {
    code: 'SBEC001',
    title: 'Running Balance dengan SCAN LAMBDA',
    level: 'Championship',
    topic: 'SCAN + LAMBDA',
    instruction:
      'Buat rumus saldo berjalan (running balance) dinamis dalam satu array untuk kolom mutasi B2:B6 dengan saldo awal 0.',
    targetCell: 'C2',
    tableHeaders: ['A (Tanggal)', 'B (Mutasi)'],
    tableRows: [
      ['01/07', '1000000'],
      ['02/07', '-250000'],
      ['03/07', '500000'],
      ['04/07', '-150000'],
      ['05/07', '300000'],
    ],
    expectedValue: '1.400.000 (saldo akhir)',
    optimalFormulas: ['=SCAN(0,B2:B6,LAMBDA(a,b,a+b))'],
    acceptedKeywords: ['SCAN', 'LAMBDA'],
    hint: 'Gunakan =SCAN(0,B2:B6,LAMBDA(a,b,a+b))',
  },
];

export interface BeChallenge {
  id: string;
  code: string;
  title: string;
  level: 'Pemula' | 'Menengah' | 'Lanjutan';
  downloads: number;
  submissions: number;
  description: string;
  tags: string[];
  sampleGoal: string;
  topSolution: string;
}

export const BE_CHALLENGES: BeChallenge[] = [
  {
    id: 'xlookup-case-sensitive',
    code: 'BEC-005',
    title: 'XLOOKUP Case Sensitive',
    level: 'Menengah',
    downloads: 429,
    submissions: 68,
    description:
      'Secara default XLOOKUP dan VLOOKUP tidak membedakan huruf besar dan kecil. Buat rumus pencarian yang bisa membedakan kode "ab12" dengan "AB12" secara akurat.',
    tags: ['XLOOKUP', 'EXACT', 'INDEX'],
    sampleGoal: 'Cocokkan kode produk case-sensitive tanpa kolom bantu (helper column).',
    topSolution: '=XLOOKUP(TRUE, EXACT(E2, A2:A20), B2:B20, "Tidak ditemukan")',
  },
  {
    id: 'extract-nomor-hp-unik',
    code: 'BEC-004',
    title: 'Normalisasi & Ekstrak Nomor WhatsApp',
    level: 'Pemula',
    downloads: 384,
    submissions: 54,
    description:
      'Bersihkan berbagai format nomor telepon (+62, 08, spasi, tanda hubung) menjadi format seragam 628xxxxxxxxx dalam satu formula bersih.',
    tags: ['SUBSTITUTE', 'REPLACE', 'LET'],
    sampleGoal: 'Ubah "0812-3456-7890" dan "+62 812 3456 7890" menjadi "6281234567890".',
    topSolution: '=LET(x,SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(A2,"-","")," ",""),"+",""),IF(LEFT(x,1)="0","62"&MID(x,2,20),x))',
  },
  {
    id: 'kalender-dinamis-satu-rumus',
    code: 'BEC-003',
    title: 'Kalender Bulanan Dinamis 1 Formula',
    level: 'Lanjutan',
    downloads: 512,
    submissions: 41,
    description:
      'Bangun grid kalender 7 kolom (Senin–Minggu) yang otomatis berubah mengikuti input Bulan dan Tahun hanya dengan satu formula dynamic array.',
    tags: ['SEQUENCE', 'WEEKDAY', 'DATE'],
    sampleGoal: 'Generate matriks 6x7 tanggal tanpa VBA hanya dari sel Bulan & Tahun.',
    topSolution: '=LET(d,DATE(B1,A1,1), s,d-WEEKDAY(d,2)+1, SEQUENCE(6,7,s))',
  },
  {
    id: 'ranking-tanpa-duplikat',
    code: 'BEC-002',
    title: 'Ranking Tie-Breaker Tanpa Duplikat',
    level: 'Menengah',
    downloads: 295,
    submissions: 39,
    description:
      'Berikan peringkat unik 1 sampai N untuk daftar skor kompetisi yang memiliki nilai seri, dengan prioritas waktu submit lebih cepat.',
    tags: ['RANK', 'COUNTIFS', 'SORTBY'],
    sampleGoal: 'Skor sama harus diurutkan berdasarkan timestamp tercepat tanpa rank kembar.',
    topSolution: '=RANK(B2,$B$2:$B$20)+COUNTIFS($B$2:$B$20,B2,$C$2:$C$20,"<"&C2)',
  },
  {
    id: 'rekap-jam-lembur-shift',
    code: 'BEC-001',
    title: 'Hitung Jam Lembur Lintas Tengah Malam',
    level: 'Pemula',
    downloads: 348,
    submissions: 62,
    description:
      'Hitung durasi kerja shift malam (misal masuk 22:00 pulang 06:30) tanpa menghasilkan nilai negatif atau error #######.',
    tags: ['MOD', 'TIME', 'MAX'],
    sampleGoal: 'Formula ringkas yang bekerja untuk shift pagi maupun shift lintas hari.',
    topSolution: '=MOD(C2-B2, 1)*24',
  },
];

export const LEADERBOARD_SOLVERS = [
  { rank: 1, name: 'Mohammad Ibnu Sabilillah', points: 400, challenges: 5, badge: 'Grandmaster' },
  { rank: 2, name: 'Rizky Pratama Putra', points: 365, challenges: 5, badge: 'Master' },
  { rank: 3, name: 'Nabila Azzahra', points: 340, challenges: 4, badge: 'Master' },
  { rank: 4, name: 'Fajar Nugroho', points: 310, challenges: 4, badge: 'Expert' },
  { rank: 5, name: 'Dian Kusuma Wardani', points: 285, challenges: 4, badge: 'Expert' },
  { rank: 6, name: 'Hendra Wijaya', points: 250, challenges: 3, badge: 'Solver' },
  { rank: 7, name: 'Salsabila Putri', points: 230, challenges: 3, badge: 'Solver' },
  { rank: 8, name: 'Bagus Setiawan', points: 205, challenges: 3, badge: 'Solver' },
  { rank: 9, name: 'Yusuf Maulana', points: 180, challenges: 2, badge: 'Solver' },
  { rank: 10, name: 'Mega Lestari', points: 160, challenges: 2, badge: 'Solver' },
];

export interface PatternPuzzle {
  id: string;
  code: string;
  title: string;
  difficulty: 'Pemula' | 'Menengah' | 'Lanjutan';
  description: string;
  gridSize: number;
  targetFn: (r: number, c: number) => boolean;
  exampleFormula: string;
  secretKey: string;
  presets: { label: string; formula: string; fn: (r: number, c: number) => boolean }[];
}

export const PATTERN_PUZZLES: PatternPuzzle[] = [
  {
    id: 'checkerboard',
    code: 'PAT-01',
    title: 'Pola Papan Catur (Checkerboard)',
    difficulty: 'Pemula',
    description:
      'Warnai sel secara selang-seling menyerupai papan catur menggunakan fungsi ROW(), COLUMN(), dan MOD().',
    gridSize: 6,
    targetFn: (r, c) => (r + c) % 2 === 0,
    exampleFormula: '=MOD(ROW()+COLUMN(),2)=0',
    secretKey: 'BE-PAT-CHKR-2026',
    presets: [
      { label: 'MOD(ROW()+COLUMN(),2)=0', formula: '=MOD(ROW()+COLUMN(),2)=0', fn: (r, c) => (r + c) % 2 === 0 },
      { label: 'MOD(ROW(),2)=0', formula: '=MOD(ROW(),2)=0', fn: (r) => r % 2 === 0 },
      { label: 'ROW()=COLUMN()', formula: '=ROW()=COLUMN()', fn: (r, c) => r === c },
    ],
  },
  {
    id: 'cross-diagonal',
    code: 'PAT-02',
    title: 'Diagonal Silang (X Matrix)',
    difficulty: 'Menengah',
    description:
      'Bentuk pola huruf X penuh pada grid 6x6 dengan menggabungkan kondisi diagonal utama dan diagonal balik menggunakan fungsi OR().',
    gridSize: 6,
    targetFn: (r, c) => r === c || r + c === 7,
    exampleFormula: '=OR(ROW()=COLUMN(), ROW()+COLUMN()=7)',
    secretKey: 'BE-PAT-XMTX-2026',
    presets: [
      { label: 'OR(ROW()=COLUMN(), ROW()+COLUMN()=7)', formula: '=OR(ROW()=COLUMN(), ROW()+COLUMN()=7)', fn: (r, c) => r === c || r + c === 7 },
      { label: 'ROW()=COLUMN()', formula: '=ROW()=COLUMN()', fn: (r, c) => r === c },
      { label: 'ROW()<=COLUMN()', formula: '=ROW()<=COLUMN()', fn: (r, c) => r <= c },
    ],
  },
  {
    id: 'border-frame',
    code: 'PAT-03',
    title: 'Bingkai Persegi (Frame Border)',
    difficulty: 'Lanjutan',
    description:
      'Warnai hanya sisi terluar (baris 1, baris 6, kolom 1, kolom 6) menggunakan Conditional Formatting tanpa mewarnai bagian tengah.',
    gridSize: 6,
    targetFn: (r, c) => r === 1 || r === 6 || c === 1 || c === 6,
    exampleFormula: '=OR(ROW()=1, ROW()=6, COLUMN()=1, COLUMN()=6)',
    secretKey: 'BE-PAT-FRME-2026',
    presets: [
      { label: 'OR(ROW()=1,ROW()=6,COLUMN()=1,COLUMN()=6)', formula: '=OR(ROW()=1, ROW()=6, COLUMN()=1, COLUMN()=6)', fn: (r, c) => r === 1 || r === 6 || c === 1 || c === 6 },
      { label: 'AND(ROW()>1,ROW()<6)', formula: '=AND(ROW()>1,ROW()<6)', fn: (r) => r > 1 && r < 6 },
      { label: 'MOD(COLUMN(),2)=1', formula: '=MOD(COLUMN(),2)=1', fn: (_, c) => c % 2 === 1 },
    ],
  },
];

export interface MiniTaskItem {
  id: string;
  code: string;
  topic: string;
  title: string;
  duration: string;
  prompt: string;
  sampleData: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MINI_TASKS: MiniTaskItem[] = [
  {
    id: 'mt-01',
    code: 'MT-01',
    topic: 'Fungsi Text',
    title: 'Ambil 3 Huruf Pertama Kode Divisi',
    duration: '2 menit',
    prompt: 'Sel A2 berisi teks "FIN-2026-001". Rumus manakah yang tepat untuk mengambil "FIN"?',
    sampleData: 'A2 = "FIN-2026-001"',
    options: ['=LEFT(A2, 3)', '=RIGHT(A2, 3)', '=MID(A2, 3, 1)', '=LEN(A2, 3)'],
    correctIndex: 0,
    explanation: 'Fungsi LEFT(text, num_chars) mengambil sejumlah karakter dari sisi kiri teks.',
  },
  {
    id: 'mt-02',
    code: 'MT-02',
    topic: 'Fungsi Logika',
    title: 'Menandai Bonus Penjualan',
    duration: '2 menit',
    prompt: 'Jika omzet di B2 lebih besar atau sama dengan 10.000.000 maka "Bonus", selain itu "Target".',
    sampleData: 'B2 = 12500000',
    options: [
      '=IF(B2>10000000,"Bonus","Target")',
      '=IF(B2>=10000000,"Bonus","Target")',
      '=AND(B2>=10000000,"Bonus","Target")',
      '=SUMIF(B2,">=10000000","Bonus")',
    ],
    correctIndex: 1,
    explanation: 'Operator "lebih besar atau sama dengan" di Excel ditulis sebagai >= di dalam fungsi IF.',
  },
  {
    id: 'mt-03',
    code: 'MT-03',
    topic: 'Lookup & Referensi',
    title: 'Mencegah Error #N/A pada VLOOKUP',
    duration: '3 menit',
    prompt: 'Bagaimana cara membungkus VLOOKUP agar saat data tidak ditemukan tampil teks "Belum Terdaftar"?',
    sampleData: '=VLOOKUP(A2,$E$2:$F$10,2,FALSE)',
    options: [
      '=ISERROR(VLOOKUP(A2,$E$2:$F$10,2,FALSE),"Belum Terdaftar")',
      '=IFERROR(VLOOKUP(A2,$E$2:$F$10,2,FALSE),"Belum Terdaftar")',
      '=ERROR.TYPE(VLOOKUP(A2,$E$2:$F$10,2,FALSE),"Belum Terdaftar")',
      '=IF(VLOOKUP(A2,$E$2:$F$10,2,FALSE)=0,"Belum Terdaftar")',
    ],
    correctIndex: 1,
    explanation: 'IFERROR(value, value_if_error) menangkap seluruh jenis error termasuk #N/A dan menggantinya dengan nilai cadangan.',
  },
  {
    id: 'mt-04',
    code: 'MT-04',
    topic: 'Tanggal & Waktu',
    title: 'Mencari Tanggal Terakhir Bulan Berjalan',
    duration: '2 menit',
    prompt: 'Sel A2 berisi tanggal 15/02/2026. Rumus mana yang mengembalikan 28/02/2026?',
    sampleData: 'A2 = 15/02/2026',
    options: ['=EDATE(A2, 0)', '=EOMONTH(A2, 0)', '=EOMONTH(A2, 1)', '=DAY(A2)+13'],
    correctIndex: 1,
    explanation: 'EOMONTH(start_date, 0) otomatis mengembalikan tanggal terakhir pada bulan yang sama, termasuk menyesuaikan tahun kabisat.',
  },
  {
    id: 'mt-05',
    code: 'MT-05',
    topic: 'Formula Baru',
    title: 'Mengambil Daftar Unik Tanpa Duplikat',
    duration: '2 menit',
    prompt: 'Kolom A2:A50 berisi nama kota yang berulang. Rumus tercepat di Excel 365 untuk mengambil daftar kota unik yang urut A-Z adalah:',
    sampleData: 'A2:A50 = ["Jakarta", "Bandung", "Jakarta", "Surabaya", ...]',
    options: [
      '=SORT(UNIQUE(A2:A50))',
      '=FILTER(A2:A50, UNIQUE(A2:A50))',
      '=COUNTUNIQUE(A2:A50)',
      '=REMOVE.DUP(A2:A50)',
    ],
    correctIndex: 0,
    explanation: 'Kombinasi SORT(UNIQUE(range)) menghasilkan array dinamis berisi data unik yang langsung terurut alfabetis.',
  },
];

export interface MemberProduct {
  id: string;
  code?: string;
  category: 'Jawaban XL-Test' | 'Ebook' | 'Akses PDF' | 'Kursus';
  title: string;
  description: string;
  price: string;
  isFree: boolean;
  highlight?: string;
}

export const MEMBER_PRODUCTS: MemberProduct[] = [
  {
    id: 'prod-sbee002',
    code: 'SBEE002',
    category: 'Jawaban XL-Test',
    title: 'Kunci Jawaban & Pembahasan XL-Test SBEE002',
    description:
      'File Excel lengkap berisi rumus alternatif optimal (VLOOKUP, INDEX-MATCH, XLOOKUP) dan catatan efisiensi formula.',
    price: 'Gratis',
    isFree: true,
    highlight: 'Populer',
  },
  {
    id: 'prod-sbee012',
    code: 'SBEE012',
    category: 'Jawaban XL-Test',
    title: 'Kunci Jawaban & Pembahasan XL-Test SBEE012',
    description:
      'Pembahasan langkah demi langkah soal rekap multi-kriteria SUMIFS dan validasi otomatis skor 100.',
    price: 'Rp10.000',
    isFree: false,
  },
  {
    id: 'prod-sbem015',
    code: 'SBEM015',
    category: 'Jawaban XL-Test',
    title: 'Kunci Jawaban & Pembahasan XL-Test SBEM015',
    description:
      'Bedah rumus pengolahan teks dinamis (LEFT, MID, FIND, TEXTBEFORE/TEXTAFTER) untuk data kotor.',
    price: 'Rp15.000',
    isFree: false,
  },
  {
    id: 'prod-ebook-dasar',
    category: 'Ebook',
    title: 'Ebook Panduan Lengkap Excel Untuk Kerja (200+ Halaman)',
    description:
      'Ringkasan terstruktur 50+ rumus paling sering dipakai di HR, Finance, dan Admin beserta file latihan.',
    price: 'Rp20.000',
    isFree: false,
    highlight: 'Best Seller',
  },
  {
    id: 'prod-pdf-cheat',
    category: 'Akses PDF',
    title: 'Cheat Sheet Shortcut & Rumus Excel Modern (PDF HD)',
    description:
      'Ringkasan visual siap cetak berisi 80 shortcut keyboard wajib dan sintaks Dynamic Array Excel 365.',
    price: 'Gratis',
    isFree: true,
  },
  {
    id: 'prod-kursus-champ',
    category: 'Kursus',
    title: 'Kelas Intensif Formula & Dynamic Array Excel 365',
    description:
      'Video pembelajaran terstruktur dari nol hingga LAMBDA, LET, dan dashboard interaktif bersama Juara Excel.',
    price: 'Rp20.000',
    isFree: false,
    highlight: 'Baru',
  },
];

export interface ScreencastItem {
  id: string;
  tag: string;
  title: string;
  duration: string;
  views: string;
  description: string;
  formulaPreview: string;
  keyTakeaways: string[];
}

export const SCREENCASTS: ScreencastItem[] = [
  {
    id: 'lookup-data-terakhir',
    tag: 'Excel Tutorial',
    title: 'Lookup Data Terakhir di Semua Versi Excel',
    duration: '08:42',
    views: '18.4K ditonton',
    description:
      'Pelajari trik menarik transaksi paling akhir berdasarkan kode pelanggan menggunakan LOOKUP(2,1/...) maupun XLOOKUP search_mode -1.',
    formulaPreview: '=LOOKUP(2, 1/(A2:A100=E2), C2:C100)',
    keyTakeaways: [
      'Menggunakan search_mode = -1 pada XLOOKUP untuk pencarian dari bawah ke atas',
      'Solusi kompatibel Excel 2010–2019 memakai trik LOOKUP(2, 1/(kriteria), hasil)',
      'Menghindari error saat terdapat baris kosong di tengah tabel',
    ],
  },
  {
    id: 'rumus-saldo-otomatis',
    tag: 'Excel Tutorial',
    title: 'Rumus Saldo Otomatis Excel Modern dengan SCAN',
    duration: '11:15',
    views: '14.2K ditonton',
    description:
      'Tinggalkan rumus drag manual yang rawan rusak saat baris disisipkan. Buat kolom saldo kas otomatis dalam 1 formula array.',
    formulaPreview: '=SCAN(0, C2:C50-D2:D50, LAMBDA(saldo, mutasi, saldo+mutasi))',
    keyTakeaways: [
      'Memahami cara kerja accumulator pada fungsi SCAN + LAMBDA',
      'Menangani kolom Debit dan Kredit sekaligus dalam satu formula spill',
      'Kombinasi dengan TRIMRANGE untuk tabel yang terus bertumbuh',
    ],
  },
  {
    id: 'vlookup-ke-kiri',
    tag: 'Excel Tutorial',
    title: 'Cara VLOOKUP Ke Kiri Tanpa Ubah Struktur Tabel',
    duration: '07:20',
    views: '29.1K ditonton',
    description:
      'Atasi keterbatasan klasik VLOOKUP menggunakan kombinasi CHOOSE({1,2},...), INDEX-MATCH, hingga transisi mulus ke XLOOKUP.',
    formulaPreview: '=VLOOKUP(E2, CHOOSE({1,2}, B2:B20, A2:A20), 2, FALSE)',
    keyTakeaways: [
      'Trik array virtual CHOOSE({1,2}) untuk membalik urutan kolom sementara',
      'Perbandingan kecepatan INDEX-MATCH vs XLOOKUP pada dataset besar',
    ],
  },
  {
    id: 'conditional-formatting-duplikat',
    tag: 'Excel Tutorial',
    title: 'Menandai Duplikat Banyak Kolom & Angka 16 Digit',
    duration: '09:50',
    views: '11.8K ditonton',
    description:
      'Mengapa fitur Duplicate Values bawaan salah mendeteksi NIK 16 digit? Simak solusi akurat menggunakan SUMPRODUCT.',
    formulaPreview: '=SUMPRODUCT(--($A$2:$A$100=A2))>1',
    keyTakeaways: [
      'Penyebab keterbatasan presisi 15 digit pada COUNTIF untuk NIK / nomor rekening',
      'Penggunaan SUMPRODUCT untuk pengecekan duplikat multi-kolom secara presisi',
    ],
  },
];

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQS_LIST: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Umum',
    question: 'Apakah seluruh materi panduan di BelajarExcel.id benar-benar gratis?',
    answer:
      'Ya! Seluruh panduan belajar Excel dari dasar hingga lanjutan, soal latihan dasar, serta sebagian besar tantangan komunitas dapat diakses secara gratis tanpa biaya langganan.',
  },
  {
    id: 'faq-2',
    category: 'XL-Test',
    question: 'Bagaimana cara kerja pengecekan otomatis di XL-Test?',
    answer:
      'Setelah kamu mengunduh file soal atau menuliskan rumus pada simulator, sistem mengevaluasi nilai akhir, struktur sintaks rumus, dan tingkat efisiensi (apakah dinamis atau hardcode) dalam hitungan ~3 detik.',
  },
  {
    id: 'faq-3',
    category: 'XL-Test',
    question: 'Apa arti hasil "Benar, Inefisien" pada evaluasi XL-Test?',
    answer:
      'Artinya hasil akhir angka/teks yang kamu peroleh sudah sesuai kunci jawaban, tetapi rumus yang digunakan masih bisa disederhanakan — misalnya terlalu panjang, tidak dinamis, atau masih menggunakan angka hardcode.',
  },
  {
    id: 'faq-4',
    category: 'Belajar Excel',
    question: 'Mengapa rumus saya error #NAME? atau tidak mau jalan saat memakai koma (,)?',
    answer:
      'Pengaturan Regional Windows/Mac di Indonesia umumnya menggunakan titik koma (;) sebagai pemisah argumen rumus, bukan koma (,). Coba ganti koma menjadi titik koma, misal =SUMIF(A2:A6;"Jakarta";C2:C6).',
  },
  {
    id: 'faq-5',
    category: 'BE-Challenge',
    question: 'Bagaimana cara ikut BE-Challenge dan masuk Community Leaderboard?',
    answer:
      'Buka menu BE-Challenge, pilih tantangan yang tersedia, unduh atau pelajari soalnya, lalu kirimkan solusi rumus terbaikmu. Solusi yang valid dan efisien akan memperoleh poin menuju Top Score Solver.',
  },
  {
    id: 'faq-6',
    category: 'Member',
    question: 'Apakah saya perlu menginstal aplikasi tambahan untuk menggunakan fitur latihan?',
    answer:
      'Tidak perlu instalasi apa pun. Seluruh pengecekan XL-Test, Pattern Challenge, dan Mini-Task berjalan langsung di browser, sedangkan untuk praktik penuh kamu cukup memakai Microsoft Excel atau Google Sheets.',
  },
];
