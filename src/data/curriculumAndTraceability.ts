import { IKTPCode } from '../types/mpi';

export const SCHOOL_INFO = {
  schoolName: 'SMA Negeri 1 Pagerbarang',
  teacher: 'Ida Yuniar Tryastuti, S.Pd.',
  subject: 'Matematika',
  phase: 'Fase E / Kelas X',
  classes: ['X.5', 'X.6', 'X.7', 'X.8'] as const,
  academicYear: '2026/2027',
  title: 'MPI Sistem Persamaan dan Pertidaksamaan Linear',
  logoUrl:
    'https://sman1pgb.sch.id/media_library/images/3ee593c389650e784fcc5b8b3de9c8e8.png',
  targetContext: 'Siswa kelas X SMA yang terbiasa menggunakan HP dan PID (Papan Interaktif Digital)',
};

export const CURRICULUM_STRUCTURE = {
  bab: {
    label: 'BAB 1 / CP',
    title: 'Sistem Persamaan dan Pertidaksamaan Linear',
    statement:
      'Setelah mempelajari bab ini, diharapkan siswa dapat memodelkan masalah ke dalam sistem persamaan linear dan pertidaksamaan linear serta menyelesaikannya.',
  },
  subbabs: [
    {
      id: '1.1',
      label: 'Subbab 1.1 / TP',
      title: 'Sistem Persamaan Linear',
      statement:
        'Siswa dapat memodelkan masalah ke dalam sistem persamaan linear serta menyelesaikannya.',
      iktps: [
        {
          code: '1.1.1' as IKTPCode,
          label: 'IKTP 1.1.1',
          statement: 'Siswa dapat menyelesaikan sistem persamaan linear tiga variabel',
        },
        {
          code: '1.1.2' as IKTPCode,
          label: 'IKTP 1.1.2',
          statement:
            'Siswa dapat mengaplikasikan sistem persamaan linear tiga variabel dalam menyelesaikan masalah kontekstual',
        },
      ],
    },
    {
      id: '1.2',
      label: 'Subbab 1.2 / TP',
      title: 'Sistem Pertidaksamaan Linear',
      statement:
        'Siswa dapat memodelkan masalah ke dalam sistem pertidaksamaan linear serta menyelesaikannya.',
      iktps: [
        {
          code: '1.2.1' as IKTPCode,
          label: 'IKTP 1.2.1',
          statement:
            'Siswa dapat menetukan daerah penyelesaian sistem pertidaksamaan linear dua variabel',
          spellingNote:
            'Rumusan dipertahankan sesuai dokumen kurikulum sekolah; bermakna menentukan daerah himpunan penyelesaian (DHP).',
        },
        {
          code: '1.2.2' as IKTPCode,
          label: 'IKTP 1.2.2',
          statement:
            'Siswa dapat mengaplikasikan sistem pertidaksamaan linear dalam menyelesaikan masalah kontekstual',
        },
      ],
    },
  ],
};

export const PEDAGOGICAL_RATIONALE = {
  model: 'Kombinasi Problem-Based Learning (PBL) & Discovery Learning dalam Kerangka Pembelajaran Mendalam (PM) + TPACK',
  reasons: [
    'Materi SPLTV dan SPtLDV pada Buku Siswa Matematika Kelas X (Bab 4) dibangun dari eksplorasi masalah nyata (menimbang bola, menimbang buah di timbangan bebek, anggaran lomba kemerdekaan) yang menuntut siswa menemukan pola dan memodelkannya sendiri (Discovery + PBL).',
    'Tahapan Pembelajaran Mendalam (Berkesadaran, Bermakna, Menggembirakan) diwujudkan secara eksplisit melalui alur Memahami → Mengaplikasi → Merefleksi pada setiap IKTP.',
    'Integrasi TPACK memanfaatkan HP siswa dan PID (Papan Interaktif Digital) di kelas untuk memanipulasi grafik pertidaksamaan (garis utuh vs putus-putus, uji titik, irisan DHP) dan langkah eliminasi SPLTV secara langsung.',
  ],
};

export interface TraceabilityRow {
  iktp: IKTPCode;
  cpInduk: string;
  tpInduk: string;
  rumusanIktp: string;
  prasyarat: string;
  materiInti: string;
  contohKonteks: string;
  aktivitasMemahami: string;
  aktivitasMengaplikasi: string;
  aktivitasMerefleksi: string;
  bentukAsesmen: string;
  nomorSoalEvaluasi: string;
  kriteriaKeberhasilan: string;
  tindakLanjut: string;
}

export const TRACEABILITY_MATRIX: TraceabilityRow[] = [
  {
    iktp: '1.1.1',
    cpInduk: 'BAB 1 / CP: Sistem Persamaan dan Pertidaksamaan Linear',
    tpInduk: 'Subbab 1.1 / TP: Sistem Persamaan Linear',
    rumusanIktp: 'Siswa dapat menyelesaikan sistem persamaan linear tiga variabel',
    prasyarat: 'SPLDV (eliminasi & substitusi 2 variabel), operasi aljabar bilangan real.',
    materiInti:
      'Definisi & bentuk umum SPLTV; metode eliminasi-substitusi bertahap; klasifikasi jenis solusi (satu solusi, tak hingga banyak solusi, tidak ada solusi) & identifikasi sistem non-linear.',
    contohKonteks:
      'Eksplorasi 4.1 Menimbang Bola (2x+y+3z=2500, x+2y+2z=2050, 2x+z=1550) serta analisis jenis solusi pada Latihan 4.1 & Uji Kompetensi.',
    aktivitasMemahami:
      'Cek prasyarat SPLDV, video explainer interaktif alur reduksi 3 variabel → 2 variabel, flowchart identifikasi jenis solusi.',
    aktivitasMengaplikasi:
      'Lab Eliminasi SPLTV langkah demi langkah, E-LKPD Eksplorasi 4.1 Menimbang Bola, coding playground metode determinan/Cramer.',
    aktivitasMerefleksi:
      'Analisis miskonsepsi tanda negatif saat eliminasi & kasus 0 = k vs 0 = 0; jurnal refleksi diri.',
    bentukAsesmen:
      'Formatif terintegrasi (2 butir), Kuis Adaptif, dan Evaluasi Sumatif (7 soal: PG, PGK, B/S, Menjodohkan, Uraian).',
    nomorSoalEvaluasi: 'S01, S02, S08, S11, S16, S21, S26 (7 soal)',
    kriteriaKeberhasilan:
      'Skor IKTP ≥ 75% dan mampu menentukan himpunan penyelesaian maupun jenis solusi SPLTV tanpa kesalahan tanda.',
    tindakLanjut:
      'Remedial: scaffolding eliminasi 2 langkah berpandu; Pengayaan: analisis parameter agar SPLTV memiliki solusi tak hingga.',
  },
  {
    iktp: '1.1.2',
    cpInduk: 'BAB 1 / CP: Sistem Persamaan dan Pertidaksamaan Linear',
    tpInduk: 'Subbab 1.1 / TP: Sistem Persamaan Linear',
    rumusanIktp:
      'Siswa dapat mengaplikasikan sistem persamaan linear tiga variabel dalam menyelesaikan masalah kontekstual',
    prasyarat: 'IKTP 1.1.1 (penyelesaian SPLTV), menerjemahkan kalimat verbal ke persamaan aljabar.',
    materiInti:
      'Pemodelan masalah nyata ke dalam 3 variabel (definisi variabel lengkap dengan satuan), interpretasi solusi (termasuk kondisi tidak ada/banyak solusi dalam konteks harga/massa/tiket).',
    contohKonteks:
      'Tongkat Asep (k, h, b), kemasan minuman Bonar, buah Bu Wati, campuran beras Pak Musa, paket promo Toko A vs Toko B, tiket sirkus Maria.',
    aktivitasMemahami:
      'Pemetaan masalah kontekstual menjadi variabel & persamaan pada materi terstruktur serta flowchart pemodelan.',
    aktivitasMengaplikasi:
      'Game Arena Timbangan 3 Variabel, latihan pemodelan Toko A vs Toko B, dan pemecahan masalah berbasis data tabel.',
    aktivitasMerefleksi:
      'Evaluasi kewajaran nilai solusi dalam konteks nyata (mis. mengapa hasil negatif atau sistem tak konsisten berarti tidak mungkin secara riil).',
    bentukAsesmen:
      'Formatif terintegrasi (2 butir), Kuis Adaptif, dan Evaluasi Sumatif (7 soal: PG, PGK, B/S, Menjodohkan, Isian Singkat).',
    nomorSoalEvaluasi: 'S03, S04, S12, S13, S17, S22, S24 (7 soal)',
    kriteriaKeberhasilan:
      'Skor IKTP ≥ 75%, tepat mendefinisikan variabel beserta satuan, dan tepat menafsirkan solusi kontekstual.',
    tindakLanjut:
      'Remedial: latihan terpandu tabel-ke-persamaan; Pengayaan: membandingkan efisiensi paket promo antartoko menggunakan SPLTV.',
  },
  {
    iktp: '1.2.1',
    cpInduk: 'BAB 1 / CP: Sistem Persamaan dan Pertidaksamaan Linear',
    tpInduk: 'Subbab 1.2 / TP: Sistem Pertidaksamaan Linear',
    rumusanIktp:
      'Siswa dapat menetukan daerah penyelesaian sistem pertidaksamaan linear dua variabel',
    prasyarat: 'Persamaan garis lurus pada bidang Kartesius, gradien & titik potong sumbu, pertidaksamaan satu variabel.',
    materiInti:
      'Mengubah tanda pertidaksamaan menjadi garis batas; aturan garis utuh (≤, ≥) vs garis putus-putus (<, >); teknik uji titik mis. (0,0); irisan Daerah Himpunan Penyelesaian (DHP) & menentukan SPtLDV dari grafik.',
    contohKonteks:
      'Eksplorasi 4.2 Menimbang Buah (2x+5y<10 dan 6x+2y>10), sistem {3x+y<10, x-2y≥5}, pembacaan grafik terarsir.',
    aktivitasMemahami:
      'Animasi langkah menggambar garis batas → memilih jenis garis → uji titik → menentukan irisan arsiran.',
    aktivitasMengaplikasi:
      'Simulasi Grafik SPtLDV interaktif (geser titik uji, ubah tanda < ≤ > ≥), Game "Tantangan Titik & Zona" (Pengayaan hal. 127), E-LKPD Eksplorasi 4.2.',
    aktivitasMerefleksi:
      'Membandingkan mengapa titik tepat di garis putus-putus BUKAN solusi sedangkan di garis utuh adalah solusi; refleksi visual.',
    bentukAsesmen:
      'Formatif terintegrasi (2 butir), Kuis Adaptif, dan Evaluasi Sumatif (7 soal: PG, PGK, B/S, Menjodohkan, Isian Singkat).',
    nomorSoalEvaluasi: 'S05, S06, S09, S14, S18, S23, S25 (7 soal)',
    kriteriaKeberhasilan:
      'Skor IKTP ≥ 75%, akurat membedakan garis utuh/putus-putus serta menguji titik pada irisan seluruh pertidaksamaan.',
    tindakLanjut:
      'Remedial: eksplorasi 1 pertidaksamaan dulu di simulator sebelum menggabungkan sistem; Pengayaan: menyusun sistem pertidaksamaan tertutup untuk mengisolasi titik target.',
  },
  {
    iktp: '1.2.2',
    cpInduk: 'BAB 1 / CP: Sistem Persamaan dan Pertidaksamaan Linear',
    tpInduk: 'Subbab 1.2 / TP: Sistem Pertidaksamaan Linear',
    rumusanIktp:
      'Siswa dapat mengaplikasikan sistem pertidaksamaan linear dalam menyelesaikan masalah kontekstual',
    prasyarat: 'IKTP 1.2.1 (DHP SPtLDV), menerjemahkan kendala verbal ("paling banyak", "minimal", "kurang dari", "lebih dari").',
    materiInti:
      'Pemodelan kendala anggaran, kapasitas, waktu, & komposisi menjadi SPtLDV (termasuk kendala non-negatif x ≥ 0, y ≥ 0); menentukan & mengevaluasi kombinasi solusi layak bilangan bulat dalam konteks nyata.',
    contohKonteks:
      'Eksplorasi 4.3 Lomba Hari Kemerdekaan (20x+40y ≤ 500, x > 13), pekerjaan Bonar, UMKM sabun cair, dan sewa bus studi lapangan (168 siswa + 12 guru).',
    aktivitasMemahami:
      'Kamus frasa pertidaksamaan ("tidak lebih dari" → ≤, "sekurang-kurangnya" → ≥, "lebih dari" → >) + contoh terpandu E-LKPD 4.3.',
    aktivitasMengaplikasi:
      'E-LKPD Eksplorasi 4.3 Panitia Lomba, uji kelayakan kombinasi bus studi lapangan di simulator grafik & playground JS.',
    aktivitasMerefleksi:
      'Refleksi pentingnya kendala diskrit (bilangan cacah untuk orang/bus) dan syarat non-negatif pada aplikasi dunia nyata.',
    bentukAsesmen:
      'Formatif terintegrasi (2 butir), Kuis Adaptif, dan Evaluasi Sumatif (6 soal: PG, PGK, B/S, Uraian).',
    nomorSoalEvaluasi: 'S07, S10, S15, S19, S20, S27 (6 soal)',
    kriteriaKeberhasilan:
      'Skor IKTP ≥ 75%, tepat memilih tanda ketidaksamaan & mampu menjustifikasi kombinasi solusi layak.',
    tindakLanjut:
      'Remedial: latihan membedakan ≤ vs < dari konteks soal cerita; Pengayaan: mencari kombinasi dengan biaya terendah pada titik pojok/bulat layak (jembatan program linear).',
  },
];

export const QUIZ_DISTRIBUTION_SUMMARY = [
  { typeLabel: 'Pilihan Ganda Tunggal', count: 10, maxRawPerItem: 2, iktpSpread: '1.1.1 (3), 1.1.2 (2), 1.2.1 (3), 1.2.2 (2)' },
  { typeLabel: 'Pilihan Ganda Kompleks', count: 5, maxRawPerItem: 4, iktpSpread: '1.1.1 (1), 1.1.2 (2), 1.2.1 (1), 1.2.2 (1)' },
  { typeLabel: 'Benar / Salah', count: 5, maxRawPerItem: 2, iktpSpread: '1.1.1 (1), 1.1.2 (1), 1.2.1 (1), 1.2.2 (2)' },
  { typeLabel: 'Menjodohkan', count: 3, maxRawPerItem: 3, iktpSpread: '1.1.1 (1), 1.1.2 (1), 1.2.1 (1)' },
  { typeLabel: 'Isian Singkat', count: 2, maxRawPerItem: 3, iktpSpread: '1.1.2 (1), 1.2.1 (1)' },
  { typeLabel: 'Uraian (Rubrik Analitik)', count: 2, maxRawPerItem: 6, iktpSpread: '1.1.1 (1), 1.2.2 (1)' },
];

export interface PlatformWorkflowNote {
  platform: string;
  category: 'App Builder / Sandbox' | 'AI Percakapan / Asisten Koding';
  workflow: string;
  limitation: string;
}

export const PLATFORM_WORKFLOWS: PlatformWorkflowNote[] = [
  {
    platform: 'Google AI Studio',
    category: 'App Builder / Sandbox',
    workflow:
      'Menghasilkan proyek Vite + React + TypeScript + Tailwind secara utuh dengan pratinjau langsung, lalu ekspor zip / sinkron GitHub untuk build statis ke GitHub Pages.',
    limitation: 'Jika tidak dihubungkan ke Firebase/Cloud SQL, penyimpanan progres dan leaderboard bersifat lokal browser (localStorage).',
  },
  {
    platform: 'Replit Agent / Bolt.new / Lovable / v0 by Vercel',
    category: 'App Builder / Sandbox',
    workflow:
      'Dapat mengimpor struktur React/Vite + Tailwind ini secara langsung (atau via GitHub repo), menjalankan npm install & vite build, serta menerbitkan ke Vercel/Netlify/Replit Static.',
    limitation: 'Konfigurasi base path pada vite.config.ts perlu disesuaikan jika di-deploy pada sub-path GitHub Pages (mis. /nama-repo/).',
  },
  {
    platform: 'Canva Code & Gemini Canvas',
    category: 'AI Percakapan / Asisten Koding',
    workflow:
      'Cocok untuk prototipe komponen tunggal (single-file React atau HTML/CSS/JS) dan pratinjau cepat di canvas; untuk aplikasi multi-modul dengan PWA penuh, ekspor kode lalu jalankan via Vite lokal.',
    limitation: 'Pratinjau canvas satu berkas tidak mendukung Service Worker PWA penuh (vite-plugin-pwa) secara langsung tanpa build Vite.',
  },
  {
    platform: 'ChatGPT / Claude / DeepSeek / Grok / Microsoft Copilot',
    category: 'AI Percakapan / Asisten Koding',
    workflow:
      'Menghasilkan atau memodifikasi berkas TypeScript/React secara modular; pengguna menyalin berkas ke editor lokal (VS Code), menjalankan npm run build, lalu mendorong ke GitHub Pages (gh-pages / GitHub Actions).',
    limitation: 'Tidak menyediakan hosting atau compile sandbox otomatis kecuali menggunakan fitur artifact/canvas terbatas untuk tampilan tunggal.',
  },
];

export const SOURCE_DISCLOSURE = {
  primarySources: [
    'Buku Siswa Matematika SMA/SMK Kelas X Edisi Revisi (Dicky Susanto, dkk., 2023) — Bab 4: Sistem Persamaan dan Pertidaksamaan Linear (hal. 107–128) & Glosarium (hal. 271–273).',
    'Panduan Mata Pelajaran Matematika Fase A–F (Kemendikdasmen, Revisi 2025) — Kerangka Pembelajaran Mendalam (hal. 242–268) dan Capaian & Pemetaan Aljabar Fase E (hal. 17, 184–185).',
  ],
  assumptionsAndBoundaries: [
    'Pada Buku Siswa Bab 4, judul resmi subbab adalah "Sistem Persamaan Linear" dan "Sistem Pertidaksamaan Linear". Istilah SPLTV dan SPtLDV digunakan pada rumusan IKTP sekolah dan selaras dengan catatan pendalaman Fase E di Panduan Mapel 2025 (hal. 184–185).',
    'Karena tautan video QR eksternal khusus Bab 4 tidak tersedia secara eksplisit pada dokumen sumber, modul Video Pembelajaran disediakan sebagai pemutar animasi interaktif offline bawaan agar dapat diputar di HP maupun PID tanpa risiko tautan rusak.',
    'Karena aplikasi dirancang portabel untuk GitHub Pages / hosting statis tanpa server basis data, data portofolio murid, E-LKPD, dan leaderboard tersimpan per peramban menggunakan localStorage (dapat diekspor sebagai laporan JSON/cetak).',
  ],
};
