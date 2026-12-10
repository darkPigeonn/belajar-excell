import { findTopicContext } from './categories';

export interface ArticleParam {
  name: string;
  required: boolean;
  description: string;
}

export interface ArticleExample {
  title: string;
  description: string;
  formula: string;
  result: string;
  tableHeaders: string[];
  tableRows: string[][];
}

export interface ArticleContent {
  slug: string;
  title: string;
  categoryTitle: string;
  categorySlug: string;
  author: string;
  updatedAt: string;
  readTime: string;
  summary: string;
  intro: string[];
  syntax: string;
  parameters: ArticleParam[];
  examples: ArticleExample[];
  tips: string[];
  shortcuts?: { keys: string[]; label: string }[];
}

const FEATURED_ARTICLES: Record<string, Omit<ArticleContent, 'slug' | 'categoryTitle' | 'categorySlug'>> = {
  'fungsi-vlookup': {
    title: 'Fungsi VLOOKUP',
    author: 'Andi Setiadi',
    updatedAt: '26 Juni, 2025',
    readTime: '3 min read',
    summary:
      'Fungsi VLOOKUP digunakan untuk mencari nilai secara vertikal pada kolom paling kiri sebuah tabel referensi, lalu mengembalikan data yang sejajar dari kolom tertentu.',
    intro: [
      'Fungsi VLOOKUP (Vertical Lookup) adalah salah satu fungsi Excel paling populer di dunia kerja. Fungsi ini memungkinkan kamu mengambil informasi terkait — seperti nama produk, harga, atau jabatan karyawan — dari tabel referensi berdasarkan sebuah kode unik.',
      'Agar VLOOKUP bekerja akurat, nilai kunci yang dicari wajib berada di kolom pertama (paling kiri) dari range tabel referensi yang kamu pilih.',
    ],
    syntax: '=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])',
    parameters: [
      {
        name: 'lookup_value',
        required: true,
        description: 'Nilai atau referensi cell yang ingin dicari pada kolom pertama tabel referensi.',
      },
      {
        name: 'table_array',
        required: true,
        description: 'Rentang tabel sumber data. Gunakan referensi absolut ($A$2:$D$10) agar tidak bergeser saat rumus disalin.',
      },
      {
        name: 'col_index_num',
        required: true,
        description: 'Nomor urut kolom hasil di dalam table_array (dihitung mulai dari 1 untuk kolom paling kiri).',
      },
      {
        name: '[range_lookup]',
        required: false,
        description: 'Isi FALSE atau 0 untuk pencarian persis (exact match), atau TRUE / 1 untuk pendekatan (approximate match).',
      },
    ],
    examples: [
      {
        title: 'Contoh 1: Mencari Harga Produk (Exact Match / FALSE)',
        description:
          'Kita ingin mencari harga untuk kode produk "PRD-02" dari tabel master produk menggunakan pencocokan persis (FALSE).',
        formula: '=VLOOKUP("PRD-02", A2:C5, 3, FALSE)',
        result: 'Rp85.000',
        tableHeaders: ['Kode (A)', 'Nama Produk (B)', 'Harga (C)'],
        tableRows: [
          ['PRD-01', 'Keyboard Mechanical', 'Rp450.000'],
          ['PRD-02', 'Mouse Wireless', 'Rp85.000'],
          ['PRD-03', 'USB-C Hub 6in1', 'Rp210.000'],
          ['PRD-04', 'Stand Laptop Alloy', 'Rp145.000'],
        ],
      },
      {
        title: 'Contoh 2: Menentukan Grade Nilai (Approximate Match / TRUE)',
        description:
          'Untuk rentang angka seperti nilai ujian atau komisi bertingkat, urutkan batas bawah dari terkecil ke terbesar lalu gunakan TRUE.',
        formula: '=VLOOKUP(84, A2:B5, 2, TRUE)',
        result: 'B',
        tableHeaders: ['Batas Nilai (A)', 'Grade (B)'],
        tableRows: [
          ['0', 'D'],
          ['60', 'C'],
          ['75', 'B'],
          ['90', 'A'],
        ],
      },
    ],
    tips: [
      'Selalu kunci range table_array dengan tombol F4 agar muncul tanda $ (contoh: $A$2:$C$5) sebelum meng-copy rumus ke bawah.',
      'Jika muncul error #N/A, periksa spasi tersembunyi (gunakan TRIM) atau perbedaan tipe data teks vs angka.',
      'Jika menggunakan Excel 365 atau Excel 2021+, pertimbangkan XLOOKUP yang lebih fleksibel karena dapat mencari ke kiri maupun ke kanan.',
    ],
    shortcuts: [
      { keys: ['F4'], label: 'Mengunci referensi absolut ($A$2:$C$5)' },
      { keys: ['Ctrl', 'D'], label: 'Salin rumus VLOOKUP ke baris bawah' },
    ],
  },
  'fungsi-sum': {
    title: 'Fungsi SUM',
    author: 'Andi Setiadi',
    updatedAt: '14 Mei, 2025',
    readTime: '2 min read',
    summary:
      'Fungsi SUM menjumlahkan seluruh angka dalam satu atau beberapa rentang cell, sekaligus mengabaikan teks dan cell kosong secara otomatis.',
    intro: [
      'Fungsi SUM merupakan fungsi matematika paling mendasar di Microsoft Excel. Alih-alih mengetik =B2+B3+B4+B5 secara manual, kamu cukup memakai SUM untuk menjumlahkan puluhan hingga ribuan baris data dengan rapi.',
    ],
    syntax: '=SUM(number1, [number2], ...)',
    parameters: [
      {
        name: 'number1',
        required: true,
        description: 'Angka pertama, referensi cell, atau range (seperti B2:B10) yang ingin dijumlahkan.',
      },
      {
        name: '[number2], ...',
        required: false,
        description: 'Hingga 255 argumen tambahan berupa angka atau range lain yang ikut dijumlahkan.',
      },
    ],
    examples: [
      {
        title: 'Menjumlahkan Total Penjualan Mingguan',
        description: 'Hitung total omzet dari cell B2 sampai B5 dalam satu rumus singkat.',
        formula: '=SUM(B2:B5)',
        result: 'Rp14.750.000',
        tableHeaders: ['Cabang (A)', 'Omzet (B)'],
        tableRows: [
          ['Jakarta', 'Rp4.500.000'],
          ['Bandung', 'Rp3.250.000'],
          ['Surabaya', 'Rp4.100.000'],
          ['Yogyakarta', 'Rp2.900.000'],
        ],
      },
    ],
    tips: [
      'Tekan Alt + = (AutoSum) di bawah kolom angka untuk menyisipkan fungsi SUM secara instan.',
      'Angka yang tersimpan sebagai teks akan diabaikan oleh SUM; pastikan format cell berupa Number.',
    ],
    shortcuts: [{ keys: ['Alt', '='], label: 'AutoSum otomatis pada kolom/baris angka' }],
  },
  'fungsi-sumifs': {
    title: 'Fungsi SUMIFS',
    author: 'Andi Setiadi',
    updatedAt: '19 Juni, 2025',
    readTime: '4 min read',
    summary:
      'Fungsi SUMIFS menjumlahkan nilai berdasarkan satu atau banyak kriteria sekaligus, sangat ideal untuk rekap laporan penjualan, stok, dan keuangan.',
    intro: [
      'Berbeda dengan SUMIF yang hanya menerima satu kriteria, SUMIFS mampu menyaring penjumlahan dengan hingga 127 pasangan kriteria sekaligus — misalnya menjumlahkan omzet khusus cabang "Jakarta" pada bulan "Januari".',
      'Perhatikan urutan argumennya: pada SUMIFS, sum_range (kolom yang dijumlahkan) selalu diletakkan di urutan paling pertama.',
    ],
    syntax: '=SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)',
    parameters: [
      { name: 'sum_range', required: true, description: 'Rentang cell berisi angka yang akan dijumlahkan.' },
      { name: 'criteria_range1', required: true, description: 'Rentang cell pertama yang diuji terhadap criteria1.' },
      { name: 'criteria1', required: true, description: 'Syarat pertama (teks, angka, ekspresi seperti ">1000", atau referensi cell).' },
      { name: '[criteria_range2, criteria2]', required: false, description: 'Pasangan rentang dan syarat tambahan.' },
    ],
    examples: [
      {
        title: 'Total Penjualan Cabang Jakarta Kategori Laptop',
        description: 'Menjumlahkan kolom C hanya jika kolom A = "Jakarta" dan kolom B = "Laptop".',
        formula: '=SUMIFS(C2:C5, A2:A5, "Jakarta", B2:B5, "Laptop")',
        result: 'Rp26.500.000',
        tableHeaders: ['Cabang (A)', 'Kategori (B)', 'Omzet (C)'],
        tableRows: [
          ['Jakarta', 'Laptop', 'Rp14.000.000'],
          ['Bandung', 'Laptop', 'Rp11.500.000'],
          ['Jakarta', 'Monitor', 'Rp4.200.000'],
          ['Jakarta', 'Laptop', 'Rp12.500.000'],
        ],
      },
    ],
    tips: [
      'Pastikan jumlah baris pada sum_range dan semua criteria_range sama persis agar tidak muncul error #VALUE!.',
      'Kamu bisa menggunakan wildcard "*" dan "?" untuk pencocokan teks sebagian.',
    ],
  },
  'fungsi-filter': {
    title: 'Fungsi FILTER',
    author: 'Andi Setiadi',
    updatedAt: '02 Juli, 2025',
    readTime: '4 min read',
    summary:
      'Fungsi FILTER (Dynamic Array) menyaring rentang data secara otomatis berdasarkan satu atau lebih kondisi logika dan langsung menumpahkan (spill) hasilnya.',
    intro: [
      'Fungsi FILTER adalah game-changer di Excel modern (Excel 365 & Excel 2021+). Tidak seperti Filter manual di tab Data, hasil fungsi FILTER selalu diperbarui secara real-time saat data sumber berubah.',
    ],
    syntax: '=FILTER(array, include, [if_empty])',
    parameters: [
      { name: 'array', required: true, description: 'Tabel atau range data yang akan disaring.' },
      { name: 'include', required: true, description: 'Ekspresi logika TRUE/FALSE dengan tinggi/lebar sama dengan array.' },
      { name: '[if_empty]', required: false, description: 'Nilai cadangan jika tidak ada satu pun data yang memenuhi syarat.' },
    ],
    examples: [
      {
        title: 'Menyaring Karyawan Divisi Finance dengan Skor >= 85',
        description: 'Gunakan tanda perkalian (*) untuk menggabungkan dua kondisi AND pada argumen include.',
        formula: '=FILTER(A2:C5, (B2:B5="Finance")*(C2:C5>=85), "Tidak ada data")',
        result: 'Rina (Finance, 92) & Bagas (Finance, 88)',
        tableHeaders: ['Nama (A)', 'Divisi (B)', 'Skor (C)'],
        tableRows: [
          ['Rina', 'Finance', '92'],
          ['Dimas', 'HRD', '89'],
          ['Bagas', 'Finance', '88'],
          ['Tari', 'Finance', '78'],
        ],
      },
    ],
    tips: [
      'Gunakan tanda * untuk kondisi AND dan tanda + untuk kondisi OR di dalam argumen include.',
      'Pastikan area di bawah hasil FILTER kosong agar tidak muncul error #SPILL!.',
    ],
  },
  'mulai-belajar-excel-dari-nol': {
    title: 'Mulai Belajar Excel Dari Nol',
    author: 'Andi Setiadi',
    updatedAt: '10 Juni, 2025',
    readTime: '5 min read',
    summary:
      'Panduan terstruktur untuk pemula mutlak yang ingin menguasai Microsoft Excel dari dasar hingga siap pakai di dunia kerja.',
    intro: [
      'Selamat datang di BelajarExcel.id! Banyak pemula merasa kewalahan melihat ratusan menu dan fungsi di Microsoft Excel. Padahal, 80% pekerjaan kantor sehari-hari hanya bertumpu pada fondasi yang kuat: struktur tabel yang rapi, format data yang tepat, dan sekitar 15–20 fungsi inti.',
      'Ikuti peta belajar bertahap berikut: mulai dari Pengenalan Antarmuka, Format Cells, Formula Dasar (SUM, AVERAGE, IF), Fungsi Lookup (VLOOKUP/XLOOKUP), hingga Pivot Table dan latihan soal di XL-Test.',
    ],
    syntax: '=NAMA_FUNGSI(argumen_1, argumen_2)',
    parameters: [
      { name: 'Tanda Sama Dengan (=)', required: true, description: 'Setiap rumus di Excel wajib diawali karakter sama dengan (=).' },
      { name: 'Referensi Cell', required: true, description: 'Alamat gabungan kolom dan baris seperti A1, B2:B10 agar perhitungan otomatis dinamis.' },
      { name: 'Pemisah Argumen', required: true, description: 'Gunakan koma (,) atau titik koma (;) sesuai pengaturan Regional Windows/Mac kamu.' },
    ],
    examples: [
      {
        title: 'Rumus Pertama Kamu: Menghitung Total Belanja',
        description: 'Kalikan kolom Qty dengan Harga Satuan, lalu jumlahkan seluruh baris menggunakan SUM.',
        formula: '=B2*C2  dan  =SUM(D2:D4)',
        result: 'Rp175.000',
        tableHeaders: ['Item (A)', 'Qty (B)', 'Harga (C)', 'Subtotal (D)'],
        tableRows: [
          ['Buku Catatan', '3', 'Rp25.000', 'Rp75.000'],
          ['Pulpen Gel', '5', 'Rp10.000', 'Rp50.000'],
          ['Map Folder', '2', 'Rp25.000', 'Rp50.000'],
        ],
      },
    ],
    tips: [
      'Biasakan memisahkan data mentah (raw data) dengan tabel laporan agar mudah diolah dengan Pivot Table.',
      'Praktikkan langsung setiap materi minimal 10 menit sehari menggunakan fitur Mini-Task atau XL-Test.',
    ],
    shortcuts: [
      { keys: ['Ctrl', 'Arrow'], label: 'Lompat cepat ke ujung tabel data' },
      { keys: ['Ctrl', 'T'], label: 'Ubah range menjadi Excel Table terstruktur' },
      { keys: ['Ctrl', 'Z'], label: 'Membatalkan perubahan terakhir (Undo)' },
    ],
  },
  'membuat-fungsi-terbilang-dengan-lambda': {
    title: 'Membuat Fungsi Terbilang Dengan LAMBDA',
    author: 'Andi Setiadi',
    updatedAt: '05 Juli, 2025',
    readTime: '6 min read',
    summary:
      'Ubah angka rupiah menjadi teks terbilang bahasa Indonesia secara native tanpa VBA/Macro menggunakan fitur rekursif LAMBDA di Excel 365.',
    intro: [
      'Sebelumnya, membuat fungsi =TERBILANG(A1) di Excel selalu membutuhkan add-in VBA (.xlam) yang sering terblokir kebijakan keamanan kantor. Kini dengan LAMBDA di Excel 365, kita dapat menyimpan fungsi rekursif langsung di Name Manager dalam file .xlsx biasa!',
    ],
    syntax: '=TERBILANG(1250000)  // didefinisikan via Name Manager dengan LAMBDA',
    parameters: [
      { name: 'n', required: true, description: 'Angka numerik positif (hingga ratusan triliun) yang akan dikonversi menjadi teks terbilang.' },
    ],
    examples: [
      {
        title: 'Hasil Konversi Angka Invoice ke Terbilang',
        description: 'Setelah definisi LAMBDA disimpan pada Name Manager dengan nama TERBILANG, cukup panggil seperti rumus bawaan Excel.',
        formula: '=PROPER(TRIM(TERBILANG(A2))) & " Rupiah"',
        result: 'Satu Juta Dua Ratus Lima Puluh Ribu Rupiah',
        tableHeaders: ['Nominal (A)', 'Hasil Terbilang (B)'],
        tableRows: [
          ['1250000', 'Satu Juta Dua Ratus Lima Puluh Ribu Rupiah'],
          ['450000', 'Empat Ratus Lima Puluh Ribu Rupiah'],
          ['11500', 'Sebelas Ribu Lima Ratus Rupiah'],
        ],
      },
    ],
    tips: [
      'Buka Formulas > Name Manager > New, isi Name dengan TERBILANG, lalu tempelkan rumus LAMBDA di kolom Refers to.',
      'Kombinasikan dengan PROPER() dan TRIM() untuk kapitalisasi rapi di kwitansi atau faktur.',
    ],
  },
};

export function getArticleContent(slug: string): ArticleContent {
  const ctx = findTopicContext(slug);
  const categoryTitle = ctx?.category.title ?? 'Panduan Excel';
  const categorySlug = ctx?.category.slug ?? 'pengenalan-excel';
  const topicTitle = ctx?.topic.title ?? slug.replace(/-/g, ' ');

  if (FEATURED_ARTICLES[slug]) {
    return {
      slug,
      categoryTitle,
      categorySlug,
      ...FEATURED_ARTICLES[slug],
    };
  }

  // Generate clean, authentic Indonesian Excel tutorial for any other topic in the 24 categories
  const upperFn = topicTitle
    .replace(/^Fungsi\s+/i, '')
    .split(/\s+/)[0]
    .replace(/[^A-Za-z0-9]/g, '')
    .toUpperCase();

  const isFunctionArticle = /^Fungsi\s/i.test(topicTitle);

  return {
    slug,
    title: topicTitle,
    categoryTitle,
    categorySlug,
    author: 'Andi Setiadi',
    updatedAt: '28 Juni, 2025',
    readTime: '3 min read',
    summary: `Panduan praktis memahami ${topicTitle} dalam kategori ${categoryTitle} lengkap dengan penjelasan sintaks, contoh tabel nyata, dan tips penerapan di pekerjaan sehari-hari.`,
    intro: [
      `Materi "${topicTitle}" merupakan bagian penting dari seri ${categoryTitle} di BelajarExcel.id. Dengan menguasai konsep ini, proses pengolahan data di Microsoft Excel menjadi jauh lebih cepat, minim kesalahan manual, dan mudah diperbarui.`,
      `Di bawah ini kamu dapat mempelajari struktur penerapan, argumen utama, serta contoh studi kasus siap praktik yang bisa langsung dicoba di worksheet Excel kamu.`,
    ],
    syntax: isFunctionArticle
      ? `=${upperFn || 'FORMULA'}(nilai_1, [nilai_2], ...)`
      : `=IF(A2<>"", "Siap Olah: " & A2, "-")`,
    parameters: [
      {
        name: 'data_utama',
        required: true,
        description: `Referensi cell atau rentang tabel yang menjadi objek utama pada penerapan ${topicTitle}.`,
      },
      {
        name: '[kriteria_tambahan]',
        required: false,
        description: 'Pengaturan kondisi, format, atau parameter opsional sesuai kebutuhan laporan.',
      },
    ],
    examples: [
      {
        title: `Contoh Penerapan ${topicTitle}`,
        description: `Perhatikan bagaimana ${topicTitle} memproses data tabel penjualan sederhana berikut secara otomatis.`,
        formula: isFunctionArticle ? `=${upperFn || 'SUM'}(B2:B5)` : '=SUMIFS(C2:C5, B2:B5, "Aktif")',
        result: isFunctionArticle ? 'Hasil Otomatis Valid' : 'Rp9.850.000',
        tableHeaders: ['Item / Kode (A)', 'Status / Nilai (B)', 'Keterangan (C)'],
        tableRows: [
          ['DATA-01', 'Aktif', 'Rp3.500.000'],
          ['DATA-02', 'Aktif', 'Rp2.750.000'],
          ['DATA-03', 'Pending', 'Rp1.900.000'],
          ['DATA-04', 'Aktif', 'Rp3.600.000'],
        ],
      },
    ],
    tips: [
      'Gunakan tombol Ctrl + ` (grave accent) untuk menampilkan seluruh rumus pada worksheet saat mengecek error.',
      `Uji pemahaman kamu tentang ${categoryTitle} dengan mencoba soal interaktif di halaman XL-Test atau Mini-Task.`,
    ],
    shortcuts: [
      { keys: ['F2'], label: 'Masuk ke mode edit rumus di dalam cell aktif' },
      { keys: ['Ctrl', 'Shift', 'L'], label: 'Aktifkan atau matikan Filter tabel' },
    ],
  };
}
