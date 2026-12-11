import { DEFAULT_CATEGORY_PRICING, type AccessModel } from './monetization';

export interface TopicItem {
  title: string;
  slug: string;
}

export interface DocCategory {
  id: string;
  title: string;
  slug: string;
  topicCount: number;
  accentColor: string;
  description: string;
  topics: TopicItem[];
  accessModel?: AccessModel;
  price?: number;
  previewCount?: number;
}

const RAW_DOC_CATEGORIES: DocCategory[] = [
  {
    id: 'pengenalan-excel',
    title: 'Pengenalan Excel',
    slug: 'pengenalan-excel',
    topicCount: 7,
    accentColor: '#03936c',
    description:
      'Langkah awal mengenal Microsoft Excel dari nol, tampilan antarmuka, workbook, hingga cara navigasi dasar.',
    topics: [
      { title: 'Mulai Belajar Excel Dari Nol', slug: 'mulai-belajar-excel-dari-nol' },
      { title: 'Berkenalan Dengan Excel', slug: 'berkenalan-dengan-excel' },
      { title: 'Cara Membuka Excel', slug: 'cara-membuka-excel' },
      { title: 'Antarmuka Excel', slug: 'antarmuka-excel' },
      { title: 'Mengenal Ribbon dan Quick Access Toolbar', slug: 'mengenal-ribbon-excel' },
      { title: 'Memahami Workbook, Worksheet, dan Cell', slug: 'memahami-workbook-worksheet-cell' },
      { title: 'Cara Menyimpan dan Membuka File Excel', slug: 'cara-menyimpan-file-excel' },
    ],
  },
  {
    id: 'excel-dasar',
    title: 'Excel Dasar',
    slug: 'excel-dasar',
    topicCount: 5,
    accentColor: '#81d742',
    description:
      'Keterampilan fundamental menginput data, menggunakan Flash Fill, dan mengelola worksheet secara rapi.',
    topics: [
      { title: 'Cara Mengisi Cell Excel', slug: 'cara-mengisi-cell-excel' },
      { title: 'Cara Mengisi Cell Excel Text', slug: 'cara-mengisi-cell-excel-text' },
      { title: 'Flash Fill', slug: 'flash-fill' },
      { title: 'Panduan Dasar Tab Worksheet', slug: 'panduan-dasar-tab-worksheet' },
      { title: 'AutoFill dan Series Data Otomatis', slug: 'autofill-series-data-excel' },
    ],
  },
  {
    id: 'format-cells',
    title: 'Format Cells',
    slug: 'format-cells',
    topicCount: 4,
    accentColor: '#03936c',
    description:
      'Mengatur tampilan angka, tanggal, mata uang, dan kode Custom Number Format agar laporan mudah dibaca.',
    topics: [
      { title: 'Type Data dan Format Data', slug: 'type-data-dan-format-data' },
      { title: 'Apa Itu Format Cells?', slug: 'apa-itu-format-cells' },
      { title: 'Format Cells : Number Custom', slug: 'format-cells-number-custom' },
      { title: 'Custom Format Kondisi Warna', slug: 'custom-format-kondisi-warna' },
    ],
  },
  {
    id: 'formula-dasar',
    title: 'Formula Dasar',
    slug: 'formula-dasar',
    topicCount: 18,
    accentColor: '#1e73be',
    description:
      'Memahami aturan penulisan rumus, referensi cell absolut/relatif, serta cara menangani error formula.',
    topics: [
      { title: 'Dasar Sintaks Fungsi Excel', slug: 'dasar-sintaks-fungsi-excel' },
      { title: 'Istilah Formula, Rumus atau Function', slug: 'istilah-formula-rumus-atau-function' },
      { title: 'Jenis-jenis Error Pada Formula', slug: 'jenis-jenis-error-pada-formula' },
      { title: 'Error Circular Reference', slug: 'error-circular-reference' },
      { title: 'Referensi Relatif, Absolut ($), dan Campuran', slug: 'referensi-relatif-absolut-campuran' },
      { title: 'Operator Matematika dan Perbandingan Excel', slug: 'operator-matematika-excel' },
      { title: 'Fungsi IFERROR dan IFNA', slug: 'fungsi-iferror-dan-ifna' },
    ],
  },
  {
    id: 'fungsi-matematika-dan-trigonometri',
    title: 'Fungsi Matematika dan Trigonometri',
    slug: 'fungsi-matematika-dan-trigonometri',
    topicCount: 12,
    accentColor: '#1e73be',
    description:
      'Fungsi perhitungan angka mulai dari penjumlahan dasar, perkalian, pembulatan, hingga penjumlahan bersyarat.',
    topics: [
      { title: 'Fungsi SUM', slug: 'fungsi-sum' },
      { title: 'Fungsi PRODUCT', slug: 'fungsi-product' },
      { title: 'Fungsi SUMIF', slug: 'fungsi-sumif' },
      { title: 'Fungsi SUMIFS', slug: 'fungsi-sumifs' },
      { title: 'Fungsi SUMPRODUCT', slug: 'fungsi-sumproduct' },
      { title: 'Fungsi ROUND, ROUNDUP, dan ROUNDDOWN', slug: 'fungsi-round-roundup-rounddown' },
      { title: 'Fungsi MOD dan INT', slug: 'fungsi-mod-dan-int' },
    ],
  },
  {
    id: 'fungsi-statistik',
    title: 'Fungsi Statistik',
    slug: 'fungsi-statistik',
    topicCount: 11,
    accentColor: '#c9bc12',
    description:
      'Analisis cepat data numerik menggunakan MIN, MAX, AVERAGE, COUNT, COUNTIF, dan fungsi statistik lainnya.',
    topics: [
      { title: 'Fungsi MIN', slug: 'fungsi-min' },
      { title: 'Fungsi MAX', slug: 'fungsi-max' },
      { title: 'Fungsi MAXIFS', slug: 'fungsi-maxifs' },
      { title: 'Fungsi COUNT', slug: 'fungsi-count' },
      { title: 'Fungsi COUNTA dan COUNTBLANK', slug: 'fungsi-counta-countblank' },
      { title: 'Fungsi COUNTIF dan COUNTIFS', slug: 'fungsi-countif-countifs' },
      { title: 'Fungsi AVERAGE dan AVERAGEIFS', slug: 'fungsi-average-averageifs' },
    ],
  },
  {
    id: 'fungsi-logika',
    title: 'Fungsi Logika',
    slug: 'fungsi-logika',
    topicCount: 10,
    accentColor: '#13bfb9',
    description:
      'Membuat keputusan otomatis berbasis kondisi dengan IF, IFS, AND, OR, XOR, NOT, dan SWITCH.',
    topics: [
      { title: 'Fungsi AND', slug: 'fungsi-and' },
      { title: 'Fungsi OR', slug: 'fungsi-or' },
      { title: 'Fungsi XOR', slug: 'fungsi-xor' },
      { title: 'Fungsi NOT', slug: 'fungsi-not' },
      { title: 'Fungsi IF Tunggal dan Bertingkat', slug: 'fungsi-if-bertingkat' },
      { title: 'Fungsi IFS dan SWITCH', slug: 'fungsi-ifs-dan-switch' },
    ],
  },
  {
    id: 'fungsi-text',
    title: 'Fungsi Text',
    slug: 'fungsi-text',
    topicCount: 14,
    accentColor: '#81d742',
    description:
      'Mengolah, memotong, menggabungkan, dan membersihkan data teks secara efisien dengan formula.',
    topics: [
      { title: 'Fungsi LEN', slug: 'fungsi-len' },
      { title: 'Fungsi LEFT', slug: 'fungsi-left' },
      { title: 'Fungsi RIGHT', slug: 'fungsi-right' },
      { title: 'Fungsi MID', slug: 'fungsi-mid' },
      { title: 'Fungsi TEXTJOIN dan CONCAT', slug: 'fungsi-textjoin-concat' },
      { title: 'Fungsi TRIM dan CLEAN', slug: 'fungsi-trim-clean' },
      { title: 'Fungsi FIND dan SEARCH', slug: 'fungsi-find-search' },
    ],
  },
  {
    id: 'fungsi-lookup-dan-referensi',
    title: 'Fungsi Lookup dan Referensi',
    slug: 'fungsi-lookup-dan-referensi',
    topicCount: 9,
    accentColor: '#2e963e',
    description:
      'Mencari dan menarik data lintas tabel secara dinamis menggunakan VLOOKUP, XLOOKUP, INDEX, dan MATCH.',
    topics: [
      { title: 'Fungsi LOOKUP', slug: 'fungsi-lookup' },
      { title: 'Fungsi VLOOKUP', slug: 'fungsi-vlookup' },
      { title: 'Hasil #NA Pada VLOOKUP', slug: 'hasil-na-pada-vlookup' },
      { title: 'Fungsi VLOOKUP Ke Kiri', slug: 'fungsi-vlookup-ke-kiri' },
      { title: 'Fungsi INDEX dan MATCH', slug: 'fungsi-index-match' },
      { title: 'Fungsi XLOOKUP Modern', slug: 'fungsi-xlookup' },
    ],
  },
  {
    id: 'fungsi-tanggal-dan-waktu',
    title: 'Fungsi Tanggal dan Waktu',
    slug: 'fungsi-tanggal-dan-waktu',
    topicCount: 12,
    accentColor: '#9241e2',
    description:
      'Mengelola data tanggal, durasi kerja, usia, dan jatuh tempo secara akurat di Excel.',
    topics: [
      { title: 'Memahami Konsep Tanggal dan Waktu di Excel', slug: 'konsep-tanggal-dan-waktu-excel' },
      { title: 'Cara Mengecek Tanggal', slug: 'cara-mengecek-tanggal' },
      { title: 'Fungsi TODAY', slug: 'fungsi-today' },
      { title: 'Fungsi NOW', slug: 'fungsi-now' },
      { title: 'Fungsi DATEDIF dan EDATE', slug: 'fungsi-datedif-edate' },
      { title: 'Fungsi EOMONTH dan NETWORKDAYS', slug: 'fungsi-eomonth-networkdays' },
    ],
  },
  {
    id: 'fungsi-web',
    title: 'Fungsi Web',
    slug: 'fungsi-web',
    topicCount: 6,
    accentColor: '#8224e3',
    description:
      'Mengambil data dari web, encoding URL, parsing XML, hingga deteksi bahasa langsung di worksheet.',
    topics: [
      { title: 'Fungsi ENCODEURL', slug: 'fungsi-encodeurl' },
      { title: 'Fungsi DETECTLANGUAGE', slug: 'fungsi-detectlanguage' },
      { title: 'Fungsi WEBSERVICE', slug: 'fungsi-webservice' },
      { title: 'Fungsi FILTERXML', slug: 'fungsi-filterxml' },
      { title: 'Fungsi IMAGE di Excel 365', slug: 'fungsi-image-excel' },
    ],
  },
  {
    id: 'fungsi-keuangan',
    title: 'Fungsi Keuangan',
    slug: 'fungsi-keuangan',
    topicCount: 9,
    accentColor: '#03936c',
    description:
      'Menghitung angsuran kredit, nilai investasi masa depan, suku bunga, dan analisis finansial.',
    topics: [
      { title: 'Fungsi PV', slug: 'fungsi-pv' },
      { title: 'Fungsi FV', slug: 'fungsi-fv' },
      { title: 'Fungsi RATE', slug: 'fungsi-rate' },
      { title: 'Fungsi NPER', slug: 'fungsi-nper' },
      { title: 'Fungsi PMT Untuk Simulasi Kredit', slug: 'fungsi-pmt-kredit' },
    ],
  },
  // 12 Additional categories shown on "More Docs"
  {
    id: 'conditional-formating',
    title: 'Conditional Formating',
    slug: 'conditional-formating',
    topicCount: 4,
    accentColor: '#3eb489',
    description:
      'Menyorot data penting, duplikat, dan pola warna otomatis berdasarkan aturan formula.',
    topics: [
      { title: 'Apa Itu Conditional Formating', slug: 'apa-itu-conditional-formating' },
      { title: 'CF : Duplicate Value', slug: 'cf-duplicate-value' },
      { title: 'CF : Duplikat Untuk Number 16 Digit', slug: 'cf-duplikat-number-16-digit' },
      { title: 'CF : Menandai Duplikat Banyak Kolom', slug: 'cf-menandai-duplikat-banyak-kolom' },
    ],
  },
  {
    id: 'formula-baru',
    title: 'Formula Baru',
    slug: 'formula-baru',
    topicCount: 15,
    accentColor: '#19b897',
    description:
      'Kuasai Dynamic Array modern Excel 365: FILTER, UNIQUE, SORT, TAKE, DROP, VSTACK, dan TRANSLATE.',
    topics: [
      { title: 'Fungsi FILTER', slug: 'fungsi-filter' },
      { title: 'Fungsi TRANSLATE', slug: 'fungsi-translate' },
      { title: 'Fungsi DETECTLANGUAGE', slug: 'fungsi-detectlanguage-baru' },
      { title: 'Fungsi TAKE', slug: 'fungsi-take' },
      { title: 'Fungsi UNIQUE dan SORT', slug: 'fungsi-unique-sort' },
      { title: 'Fungsi VSTACK dan HSTACK', slug: 'fungsi-vstack-hstack' },
    ],
  },
  {
    id: 'pivot-table',
    title: 'Pivot Table',
    slug: 'pivot-table',
    topicCount: 1,
    accentColor: '#03936c',
    description:
      'Ringkas ribuan baris data menjadi laporan interaktif hanya dalam beberapa klik.',
    topics: [{ title: 'Apa itu Pivot', slug: 'apa-itu-pivot' }],
  },
  {
    id: 'powerpivot',
    title: 'PowerPivot',
    slug: 'powerpivot',
    topicCount: 1,
    accentColor: '#03936c',
    description:
      'Pemodelan data lanjutan dengan DAX dan PowerPivot untuk analisis skala besar.',
    topics: [
      {
        title: 'Menggabungkan Text Menjadi Satu Kolom dengan CONCATENATEX di PowerPivot',
        slug: 'concatenatex-powerpivot',
      },
    ],
  },
  {
    id: 'chart',
    title: 'Chart',
    slug: 'chart',
    topicCount: 2,
    accentColor: '#1a81ad',
    description:
      'Visualisasi data menarik menggunakan grafik dinamis, progress bar, dan shortcut chart.',
    topics: [
      { title: 'Loading Chart Dinamis', slug: 'loading-chart-dinamis' },
      { title: 'Shortcut Chart', slug: 'shortcut-chart' },
    ],
  },
  {
    id: 'fungsi-lambda',
    title: 'Fungsi LAMBDA',
    slug: 'fungsi-lambda',
    topicCount: 3,
    accentColor: '#03936c',
    description:
      'Ciptakan fungsi kustom sendiri tanpa VBA menggunakan LAMBDA, LET, REDUCE, dan SCAN.',
    topics: [
      { title: 'Menghitung Usia Lengkap Dengan LAMBDA DATEDIF', slug: 'usia-lengkap-lambda-datedif' },
      { title: 'Membuat Rumus Kalender Dengan Fungsi LAMBDA', slug: 'rumus-kalender-lambda' },
      { title: 'Membuat Fungsi Terbilang Dengan LAMBDA', slug: 'membuat-fungsi-terbilang-dengan-lambda' },
    ],
  },
  {
    id: 'google-sheet',
    title: 'Google Sheet',
    slug: 'google-sheet',
    topicCount: 19,
    accentColor: '#9300ef',
    description:
      'Trik kolaborasi cloud spreadsheet: IMPORTRANGE, QUERY, GOOGLETRANSLATE, dan integrasi Google Form.',
    topics: [
      { title: 'Cara Mengambil Data dari Google SpreadSheet lain', slug: 'ambil-data-google-spreadsheet-lain' },
      { title: 'Membuat Fungsi Terbilang di Google Spreadsheet', slug: 'fungsi-terbilang-google-spreadsheet' },
      { title: 'Memanfaatkan Rumus Translate di Google Spreadsheet', slug: 'rumus-translate-google-spreadsheet' },
      { title: 'Cara Menambahkan Formula ke Submit Google Form', slug: 'formula-submit-google-form' },
      { title: 'Panduan Lengkap Fungsi QUERY di Google Sheets', slug: 'panduan-fungsi-query' },
    ],
  },
  {
    id: 'soal-latihan-excel',
    title: 'Soal Latihan Excel',
    slug: 'soal-latihan-excel',
    topicCount: 10,
    accentColor: '#22b838',
    description:
      'Kumpulan studi latihan terstruktur untuk mengasah kecepatan rumus dan persiapan tes kerja admin.',
    topics: [
      { title: 'Latihan Soal : Operator Matematika', slug: 'latihan-soal-operator-matematika' },
      { title: 'Latihan Soal : Fungsi Matematika', slug: 'latihan-soal-fungsi-matematika' },
      { title: 'Latihan Soal : Table Gaji Sederhana', slug: 'latihan-soal-table-gaji-sederhana' },
      { title: 'Soal Excel Untuk Test Kerja', slug: 'soal-excel-untuk-test-kerja' },
      { title: 'Latihan Soal : Rekap Penjualan Harian', slug: 'latihan-soal-rekap-penjualan' },
    ],
  },
  {
    id: 'studi-kasus',
    title: 'Studi Kasus',
    slug: 'studi-kasus',
    topicCount: 13,
    accentColor: '#8224e3',
    description:
      'Pemecahan masalah dunia kerja nyata di HR, finance, logistik, dan administrasi dengan Excel.',
    topics: [
      {
        title: '[Studi Kasus] Mencari Tanggal Awal Bulan dan Akhir Bulan',
        slug: 'studi-kasus-tanggal-awal-akhir-bulan',
      },
      {
        title: '[Studi Kasus] Menghitung Tanggal Pensiun hingga Akhir Bulan',
        slug: 'studi-kasus-tanggal-pensiun',
      },
      {
        title: '[Studi Kasus] Menghitung Menit Keterlambatan',
        slug: 'studi-kasus-menit-keterlambatan',
      },
      {
        title: '[Studi Kasus] Beda Bahasa Format Tanggal',
        slug: 'studi-kasus-beda-bahasa-format-tanggal',
      },
    ],
  },
  {
    id: 'blog',
    title: 'Blog',
    slug: 'blog',
    topicCount: 15,
    accentColor: '#e58d34',
    description:
      'Tips kreatif, trik formula tersembunyi, dan solusi cerdas untuk semua versi Microsoft Excel.',
    topics: [
      { title: 'LOOKUP Nilai Terakhir', slug: 'lookup-nilai-terakhir' },
      { title: 'Menentukan Status Aktif Berdasarkan Tanggal', slug: 'status-aktif-berdasarkan-tanggal' },
      { title: 'Membuat Kode Rahasia Untuk Harga', slug: 'membuat-kode-rahasia-untuk-harga' },
      { title: 'Menghitung Data Unik Untuk Semua Versi Excel', slug: 'menghitung-data-unik-semua-versi-excel' },
    ],
  },
  {
    id: 'libreoffice',
    title: 'LibreOffice',
    slug: 'libreoffice',
    topicCount: 4,
    accentColor: '#13bfb9',
    description:
      'Panduan LibreOffice Calc, Data Validation bertingkat, dan otomatisasi macro open-source.',
    topics: [
      { title: 'Membuat Macro Tombol Print Preview di LibreOffice', slug: 'macro-print-preview-libreoffice' },
      { title: 'Cara Memanggil Dialog UserForm di Macro LibreOffice', slug: 'dialog-userform-macro-libreoffice' },
      {
        title: 'Membuat DropDown List dengan Data Validation di LibreOffice Calc',
        slug: 'dropdown-list-libreoffice-calc',
      },
      {
        title: 'Membuat Dropdown List dengan Dua Kondisi di Libre Office Calc',
        slug: 'dropdown-dua-kondisi-libreoffice-calc',
      },
    ],
  },
  {
    id: 'custom-ui',
    title: 'Custom UI',
    slug: 'custom-ui',
    topicCount: 5,
    accentColor: '#03936c',
    description:
      'Kustomisasi antarmuka Ribbon Office dengan RibbonX XML untuk add-in Excel profesional.',
    topics: [
      { title: 'Cara Membuat Custom Ribbon Menu Hanya dengan Notepad', slug: 'custom-ribbon-menu-notepad' },
      { title: 'Download Custom UI Editor dan RibbonX Editor', slug: 'download-custom-ui-editor-ribbonx' },
      { title: 'Custom UI - Membuat Split Button Pada Ribbon', slug: 'custom-ui-split-button-ribbon' },
      {
        title: 'Membuat Dan Menggunakan Dialog Box Launcher Pada Ribbon Office',
        slug: 'dialog-box-launcher-ribbon-office',
      },
    ],
  },
];

export const DOC_CATEGORIES: DocCategory[] = RAW_DOC_CATEGORIES.map((cat) => {
  const pricing = DEFAULT_CATEGORY_PRICING[cat.slug];
  return {
    ...cat,
    accessModel: pricing?.accessModel ?? 'free',
    price: pricing?.price ?? 0,
    previewCount: pricing?.previewCount ?? 1,
  };
});

export function findCategoryBySlug(slug: string): DocCategory | undefined {
  return DOC_CATEGORIES.find((c) => c.slug === slug);
}

export function findTopicContext(articleSlug: string): {
  category: DocCategory;
  topic: TopicItem;
  index: number;
} | null {
  for (const cat of DOC_CATEGORIES) {
    const idx = cat.topics.findIndex((t) => t.slug === articleSlug);
    if (idx !== -1) {
      return { category: cat, topic: cat.topics[idx], index: idx };
    }
  }
  return null;
}
