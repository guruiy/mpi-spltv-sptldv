import { IKTPCode } from '../types/mpi';

export interface FormativeItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PrerequisiteCheck {
  prompt: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface UnitModuleData {
  iktp: IKTPCode;
  subbabLabel: string;
  subbabTitle: string;
  iktpTitle: string;
  apersepsi: {
    hookQuestion: string;
    contextStory: string;
  };
  tujuanPembelajaran: string;
  prasyarat: {
    list: string[];
    diagnostic: PrerequisiteCheck;
  };
  konsepInti: {
    summary: string;
    keyDefinitions: { term: string; detail: string }[];
    mathNotation: string[];
  };
  contohKonkret: {
    title: string;
    sourceRef: string;
    problem: string;
    steps: string[];
    conclusion: string;
  };
  diagramCaption: string;
  miskonsepsiUmum: {
    myth: string;
    correction: string;
  }[];
  tahapPembelajaran: {
    memahami: {
      prompt: string;
      scaffolding: string[];
    };
    mengaplikasi: {
      prompt: string;
      recommendedToolLabel: string;
      targetSection: 'simulasi' | 'aktivitas';
    };
    merefleksi: {
      prompts: string[];
    };
  };
  diferensiasi: {
    dukungan: string;
    reguler: string;
    pengayaan: string;
  };
  latihanFormatif: FormativeItem[];
  penerapanKontekstual: string;
  rangkuman: string[];
  tindakLanjut: {
    remedial: string;
    pengayaan: string;
  };
}

export const LEARNING_MODULES: Record<IKTPCode, UnitModuleData> = {
  '1.1.1': {
    iktp: '1.1.1',
    subbabLabel: 'Subbab 1.1 / TP: Sistem Persamaan Linear',
    subbabTitle: 'Sistem Persamaan Linear',
    iktpTitle: 'Menyelesaikan Sistem Persamaan Linear Tiga Variabel (SPLTV)',
    apersepsi: {
      hookQuestion:
        'Jika kamu punya 2 timbangan berisi campuran bola basket dan voli, dua variabel cukup. Bagaimana jika ada bola kaki juga (3 jenis bola) dan baru tersedia 3 hasil timbangan gabungan?',
      contextStory:
        'Pada awal Bab 4 Buku Siswa, kamu melihat masalah promo paket alat tulis dengan 2 barang. Kini bayangkan toko olahraga menimbang tiga jenis bola sekaligus tanpa menimbang satu per satu. Untuk menemukannya, kita memerlukan Sistem Persamaan Linear Tiga Variabel (SPLTV).',
    },
    tujuanPembelajaran:
      'Siswa dapat menyelesaikan sistem persamaan linear tiga variabel dengan strategi eliminasi-substitusi serta mengklasifikasikan apakah sistem memiliki satu solusi, banyak solusi, atau tidak memiliki solusi.',
    prasyarat: {
      list: [
        'Menyelesaikan Sistem Persamaan Linear Dua Variabel (SPLDV) dengan eliminasi dan substitusi.',
        'Operasi aljabar dasar (mengalikan persamaan dengan konstanta dan menjumlahkan/mengurangkan suku sejenis).',
      ],
      diagnostic: {
        prompt:
          'Cek Prasyarat SPLDV: Diketahui 2x + y = 9 dan x - y = 3. Berapakah nilai x?',
        options: ['x = 2', 'x = 3', 'x = 4', 'x = 6'],
        correctIndex: 2,
        feedbackCorrect:
          'Tepat! Menjumlahkan kedua persamaan langsung mengeliminasi y: 3x = 12 sehingga x = 4 (dan y = 1).',
        feedbackWrong:
          'Belum tepat. Coba jumlahkan kedua persamaan: (2x + y) + (x - y) = 9 + 3 menjadi 3x = 12, jadi x = 4.',
      },
    },
    konsepInti: {
      summary:
        'SPLTV terdiri atas dua atau lebih persamaan linear dengan tiga variabel (umumnya x, y, z) berpangkat satu. Strategi utamanya adalah mereduksi 3 variabel menjadi 2 variabel (SPLDV) melalui eliminasi variabel yang sama pada dua pasangan persamaan.',
      keyDefinitions: [
        {
          term: 'Bentuk Umum SPLTV',
          detail:
            'a1x + b1y + c1z = d1; a2x + b2y + c2z = d2; a3x + b3y + c3z = d3 dengan a, b, c, d bilangan real.',
        },
        {
          term: 'Solusi Tunggal (Satu Solusi)',
          detail:
            'Tiga bidang datar berpotongan tepat di satu titik (x, y, z) yang memenuhi seluruh persamaan.',
        },
        {
          term: 'Banyak Solusi (Tak Hingga)',
          detail:
            'Muncul identitas 0 = 0 saat eliminasi (bidang berimpit atau berpotongan pada satu garis yang sama).',
        },
        {
          term: 'Tidak Memiliki Solusi',
          detail:
            'Muncul pernyataan kontradiktif misal 0 = -3 atau 0 = 5 saat eliminasi (ada bidang yang sejajar).',
        },
      ],
      mathNotation: [
        'Langkah 1: Pilih 1 variabel target (mis. y) untuk dieliminasi dari Persamaan (1) & (2) -> hasilkan Persamaan (4).',
        'Langkah 2: Eliminasi variabel yang SAMA (y) dari Persamaan (1) & (3) atau (2) & (3) -> hasilkan Persamaan (5).',
        'Langkah 3: Selesaikan SPLDV dari (4) & (5), lalu substitusi balik untuk menemukan variabel ketiga.',
      ],
    },
    contohKonkret: {
      title: 'Eksplorasi 4.1: Menimbang Bola (Buku Siswa hal. 111–113)',
      sourceRef: 'Buku Siswa Matematika Kelas X Bab 4, hal. 111–113',
      problem:
        'Tiga hasil penimbangan: (1) 2x + y + 3z = 2.500, (2) x + 2y + 2z = 2.050, (3) 2x + z = 1.550. Tentukan x, y, dan z (dalam gram).',
      steps: [
        'Perhatikan Persamaan (3) sudah tidak memuat variabel y! Ini petunjuk penting untuk menghemat langkah.',
        'Eliminasi y dari (1) dan (2): kalikan (1) dengan 2 menjadi 4x + 2y + 6z = 5.000, lalu kurangi (2) x + 2y + 2z = 2.050 -> diperoleh (4): 3x + 4z = 2.950.',
        'Gabungkan (3) 2x + z = 1.550 dan (4) 3x + 4z = 2.950. Kalikan (3) dengan 4 -> 8x + 4z = 6.200.',
        'Kurangkan: (8x + 4z) - (3x + 4z) = 6.200 - 2.950 -> 5x = 3.250 -> x = 650.',
        'Substitusi x = 650 ke (3): 2(650) + z = 1.550 -> z = 250.',
        'Substitusi x = 650, z = 250 ke (1): 2(650) + y + 3(250) = 2.500 -> y = 450.',
      ],
      conclusion: 'Diperoleh solusi tunggal (x, y, z) = (650, 450, 250).',
    },
    diagramCaption:
      'Visualisasi reduksi SPLTV (3 variabel) -> SPLDV (2 variabel) -> solusi tunggal, tak hingga (0 = 0), atau tidak ada solusi (0 = k).',
    miskonsepsiUmum: [
      {
        myth: 'Mengeliminasi variabel berbeda pada dua pasangan (misal eliminasi y pada (1)&(2), lalu eliminasi z pada (2)&(3)).',
        correction:
          'Salah! Jika variabel yang dieliminasi berbeda, hasil persamaan (4) dan (5) tetap memiliki gabungan 3 variabel dan tidak membentuk SPLDV.',
      },
      {
        myth: 'Mengira persamaan x² + y + z = 8 masih termasuk SPLTV karena punya 3 huruf.',
        correction:
          'Salah! Pada SPLTV, seluruh variabel wajib berpangkat 1 dan tidak berada di penyebut pecahan seperti 1/z.',
      },
    ],
    tahapPembelajaran: {
      memahami: {
        prompt:
          'Amati diagram alur reduksi 3 variabel dan periksa bagaimana persamaan (3) pada Eksplorasi 4.1 mempercepat penyelesaian.',
        scaffolding: [
          'Tahap 1 (Mudah): Cek apakah ada persamaan yang hanya memuat 2 variabel.',
          'Tahap 2 (Menengah): Samakan koefisien variabel paling sederhana terlebih dahulu.',
          'Tahap 3 (Mahir): Periksa konsistensi apakah muncul 0 = 0 atau 0 = k.',
        ],
      },
      mengaplikasi: {
        prompt:
          'Buka Lab Eliminasi SPLTV di menu Simulasi & Lab atau kerjakan E-LKPD 4.1 untuk menguji langkah reduksi secara langsung.',
        recommendedToolLabel: 'Buka Lab Eliminasi SPLTV',
        targetSection: 'simulasi',
      },
      merefleksi: {
        prompts: [
          'Variabel mana yang paling efektif dipilih untuk dieliminasi pertama kali?',
          'Bagaimana caramu memastikan jawaban (x, y, z) bebas dari kesalahan hitung tanda negatif?',
        ],
      },
    },
    diferensiasi: {
      dukungan:
        'Gunakan panduan bertahap Lab SPLTV dengan penanda warna suku x, y, z dan cek tanda pengurangan per baris.',
      reguler:
        'Selesaikan sistem menggunakan metode eliminasi-substitusi dua langkah standar lalu verifikasi ke ketiga persamaan.',
      pengayaan:
        'Uji sistem dengan koefisien besar atau tentukan nilai parameter k agar {x+y+z=4, 2x+2y+2z=k, x-y+z=2} memiliki banyak solusi vs tanpa solusi.',
    },
    latihanFormatif: [
      {
        id: 'f_111_1',
        question:
          'Diketahui SPLTV: x + y + z = 9; x - y + z = 5; 2x + y - z = 4. Berapakah nilai y?',
        options: ['y = 1', 'y = 2', 'y = 3', 'y = 4'],
        correctIndex: 1,
        explanation:
          'Kurangkan Persamaan (1) dengan Persamaan (2): (x+y+z) - (x-y+z) = 9 - 5 -> 2y = 4 -> y = 2.',
      },
      {
        id: 'f_111_2',
        question:
          'Saat menyederhanakan dua persamaan dari sebuah SPLTV, siswa memperoleh hasil akhir 0 = -6. Kesimpulan yang tepat adalah...',
        options: [
          'Sistem memiliki satu solusi x = -6',
          'Sistem memiliki tak hingga banyak solusi',
          'Sistem tidak memiliki solusi (tidak konsisten)',
          'Siswa salah memilih variabel eliminasi',
        ],
        correctIndex: 2,
        explanation:
          'Pernyataan kontradiktif seperti 0 = -6 menandakan tidak ada tripel (x, y, z) yang memenuhi semua persamaan sekaligus (tidak memiliki solusi).',
      },
    ],
    penerapanKontekstual:
      'Keterampilan menyelesaikan SPLTV menjadi fondasi langsung untuk menghitung harga satuan paket promo, komposisi gizi/campuran, dan jaringan arus listrik sederhana.',
    rangkuman: [
      'SPLTV memadukan persamaan linear bervariabel x, y, z berpangkat satu.',
      'Reduksi dua kali terhadap variabel yang SAMA menghasilkan SPLDV.',
      'Klasifikasi solusi: tunggal (berpotongan di 1 titik), banyak solusi (0 = 0), dan tidak ada solusi (0 = k, k ≠ 0).',
    ],
    tindakLanjut: {
      remedial:
        'Ulangi latihan eliminasi bertahap menggunakan Lab SPLTV dengan preset "Dasar 1 Langkah" hingga skor formatif >= 100%.',
      pengayaan:
        'Coba tulis skrip Cramer 3x3 di Coding Playground untuk memverifikasi determinan D = 0 pada kasus solusi tak hingga/kosong.',
    },
  },
  '1.1.2': {
    iktp: '1.1.2',
    subbabLabel: 'Subbab 1.1 / TP: Sistem Persamaan Linear',
    subbabTitle: 'Sistem Persamaan Linear',
    iktpTitle: 'Mengaplikasikan SPLTV dalam Menyelesaikan Masalah Kontekstual',
    apersepsi: {
      hookQuestion:
        'Pernahkah dua toko menawarkan paket promo barang yang sama dengan harga berbeda, lalu kamu bingung menentukan harga asli tiap barang atau toko mana yang paling hemat?',
      contextStory:
        'Dalam kehidupan nyata (Latihan 4.1 dan Uji Kompetensi hal. 114–118), informasi tidak langsung diberikan dalam bentuk x, y, z, melainkan berupa cerita tentang panjang tongkat warna, campuran beras, kemasan minuman, hingga perbandingan paket Toko A dan Toko B.',
    },
    tujuanPembelajaran:
      'Siswa dapat memodelkan masalah kontekstual ke dalam SPLTV lengkap dengan pendefinisian variabel dan satuan, menyelesaikannya, serta menafsirkan makna solusinya.',
    prasyarat: {
      list: [
        'Menguasai langkah penyelesaian SPLTV (IKTP 1.1.1).',
        'Mampu menerjemahkan kalimat verbal menjadi bentuk aljabar (mis. "tongkat biru dua kali tongkat kuning" -> b = 2k).',
      ],
      diagnostic: {
        prompt:
          'Cek Pemodelan: Harga 2 kg jeruk (j) dan 1 kg apel (a) sama dengan Rp75.000, sedangkan harga 1 kg apel lebih mahal Rp5.000 dari 1 kg jeruk. Model yang tepat adalah...',
        options: [
          '2j + a = 75.000 dan j - a = 5.000',
          '2j + a = 75.000 dan a - j = 5.000',
          'j + 2a = 75.000 dan a + j = 5.000',
          '2j - a = 75.000 dan a = 5.000j',
        ],
        correctIndex: 1,
        feedbackCorrect:
          'Tepat! "Lebih mahal Rp5.000 dari jeruk" berarti a = j + 5.000 atau a - j = 5.000.',
        feedbackWrong:
          'Perhatikan selisihnya: apel lebih mahal dari jeruk, sehingga a - j = 5.000 (bukan j - a = 5.000).',
      },
    },
    konsepInti: {
      summary:
        'Pemodelan SPLTV menuntut tiga langkah disiplin: (1) definisikan 3 variabel beserta satuannya secara eksplisit, (2) susun 3 persamaan sesuai hubungan kuantitatif di soal, dan (3) tafsirkan kembali hasil matematika ke konteks nyata.',
      keyDefinitions: [
        {
          term: 'Identifikasi Variabel + Satuan',
          detail: 'Contoh: k = panjang tongkat kuning (cm), bukan sekadar "k = kuning".',
        },
        {
          term: 'Validitas Kontekstual',
          detail:
            'Harga, panjang, massa, atau jumlah tiket tidak mungkin negatif. Jika sistem menghasilkan 0 = k (tak ada solusi), artinya data klaim/harga tersebut memang tidak konsisten.',
        },
        {
          term: 'Interpretasi Banyak Solusi',
          detail:
            'Jika informasi dua persamaan identik (mis. kasus kemasan minuman Bonar), harga per item tidak dapat ditetapkan tunggal tanpa informasi tambahan.',
        },
      ],
      mathNotation: [
        'Verbal "B dua kali K" -> b = 2k atau 2k - b = 0.',
        'Verbal "3 paket berbeda dengan 3 jenis buah" -> susun matriks koefisien baris per paket.',
      ],
    },
    contohKonkret: {
      title: 'Latihan 4.1 No. 1: Tongkat Asep (Buku Siswa hal. 114)',
      sourceRef: 'Buku Siswa Matematika Kelas X Bab 4, hal. 114',
      problem:
        'Asep punya 3 tongkat kuning (k), 2 hijau (h), 1 biru (b) sepanjang 455 cm; lalu 1 kuning, 3 hijau, 2 biru sepanjang 545 cm. Panjang biru sama dengan 2 kali kuning. Tentukan panjang masing-masing tongkat.',
      steps: [
        'Definisikan variabel: k = panjang kuning (cm), h = panjang hijau (cm), b = panjang biru (cm).',
        'Model: (1) 3k + 2h + b = 455; (2) k + 3h + 2b = 545; (3) b = 2k.',
        'Substitusi (3) b = 2k ke (1) dan (2):',
        'Dari (1): 3k + 2h + 2k = 455 -> 5k + 2h = 455.',
        'Dari (2): k + 3h + 4k = 545 -> 5k + 3h = 545.',
        'Kurangkan kedua persamaan baru: (5k + 3h) - (5k + 2h) = 545 - 455 -> h = 90 cm.',
        'Substitusi h = 90: 5k + 180 = 455 -> 5k = 275 -> k = 55 cm, dan b = 2(55) = 110 cm.',
      ],
      conclusion: 'Tongkat kuning = 55 cm, tongkat hijau = 90 cm, dan tongkat biru = 110 cm.',
    },
    diagramCaption:
      'Alur Pemodelan Kontekstual: Masalah Nyata -> Definisi Variabel & Satuan -> Model SPLTV -> Penyelesaian -> Tafsir Konteks.',
    miskonsepsiUmum: [
      {
        myth: 'Menukar posisi variabel pada "panjang biru dua kali panjang kuning" menjadi k = 2b.',
        correction:
          'Keliru! Yang lebih panjang adalah tongkat biru, jadi b = 2k. Selalu uji dengan angka kecil: jika k = 10 cm, maka b = 20 cm.',
      },
      {
        myth: 'Memaksakan membagi/menebak harga tunggal pada soal yang ternyata tidak konsisten (seperti Beras Pak Musa).',
        correction:
          'Jika SPLTV tidak punya solusi, kesimpulan terbaiknya justru membuktikan bahwa daftar harga campuran tersebut bermasalah/tidak konsisten.',
      },
    ],
    tahapPembelajaran: {
      memahami: {
        prompt:
          'Bandingkan 3 kasus pada Latihan 4.1: Tongkat Asep (1 solusi), Minuman Bonar (banyak solusi), dan Beras Pak Musa (tidak konsisten).',
        scaffolding: [
          'Tulis arti variabel + satuannya dulu sebelum menulis angka.',
          'Ubah kata "kali", "selisih", "jumlah" menjadi operasi +, -, × secara cermat.',
          'Uji jawaban akhir kembali ke seluruh kalimat cerita.',
        ],
      },
      mengaplikasi: {
        prompt:
          'Masuk ke Arena Timbangan & Flowchart Pemodelan untuk berlatih menyusun model dari soal cerita toko & barang.',
        recommendedToolLabel: 'Buka Flowchart & Simulasi',
        targetSection: 'simulasi',
      },
      merefleksi: {
        prompts: [
          'Mengapa menuliskan satuan variabel sejak awal mencegah kita tertukar antara harga per kg dan total rupiah?',
          'Dalam kasus Beras Pak Musa, apa keputusan pembeli yang bijak jika SPLTV tidak punya solusi?',
        ],
      },
    },
    diferensiasi: {
      dukungan:
        'Gunakan tabel bantu 3 kolom (Item 1, Item 2, Item 3 = Total) untuk menyalin angka cerita sebelum membentuk SPLTV.',
      reguler:
        'Modelkan masalah kontekstual 3 persamaan dan selesaikan dengan substitusi variabel relasional (seperti b = 2k).',
      pengayaan:
        'Bandingkan harga satuan paket Toko A vs Toko B (Uji Kompetensi hal. 117) lalu tentukan toko paling hemat untuk daftar belanja khusus.',
    },
    latihanFormatif: [
      {
        id: 'f_112_1',
        question:
          'Bu Wati menjual paket buah: 3 jeruk + 3 pisang + 1 semangka = Rp130.000; 2 jeruk + 2 pisang + 1 semangka = Rp100.000; dan harga 1 jeruk + 1 pisang tertulis Rp50.000. Bagaimana konsistensi daftar harga tersebut?',
        options: [
          'Konsisten, harga semangka Rp40.000',
          'Tidak konsisten (tidak ada solusi) karena dari paket 1 dan 2, j + p = Rp30.000 bukan Rp50.000',
          'Banyak solusi dengan semangka gratis',
          'Harga jeruk pasti Rp20.000 dan pisang Rp30.000',
        ],
        correctIndex: 1,
        explanation:
          'Kurangkan paket 1 dan paket 2: (3j+3p+s) - (2j+2p+s) = 130.000 - 100.000 -> j + p = Rp30.000, bertentangan dengan informasi j + p = Rp50.000.',
      },
      {
        id: 'f_112_2',
        question:
          'Harga 3 buku tulis, 2 bolpoin, dan 1 spidol adalah Rp35.000. Harga 1 buku tulis = harga 2 bolpoin, sedangkan spidol seharga Rp9.000. Berapa harga 1 buku tulis?',
        options: ['Rp4.000', 'Rp6.500', 'Rp7.000', 'Rp8.000'],
        correctIndex: 1,
        explanation:
          'Diketahui s = 9.000 dan u = 2b. Substitusi ke persamaan: 3(2b) + 2b + 9.000 = 35.000 -> 8b = 26.000 -> b = 3.250, sehingga u = 2(3.250) = Rp6.500.',
      },
    ],
    penerapanKontekstual:
      'Membantu konsumen dan pelaku usaha mengaudit kewajaran harga paket promo serta merencanakan belanja kombinasi paling efisien.',
    rangkuman: [
      'Selalu nyatakan definisi variabel beserta satuannya di awal pemodelan.',
      'Persamaan relasi seperti b = 2k memudahkan substitusi langsung dari 3 variabel menjadi 2 variabel.',
      'Hasil SPLTV tidak konsisten atau tak hingga memiliki makna realistis terhadap kelayakan informasi di soal.',
    ],
    tindakLanjut: {
      remedial:
        'Berlatih mengubah kalimat perbandingan ("dua kali", "lebih mahal Rp...") menjadi persamaan aljabar di modul Flowchart.',
      pengayaan:
        'Rancang satu soal cerita SPLTV kontekstual lingkungan SMA N 1 Pagerbarang lengkap dengan kunci penyelesaiannya.',
    },
  },
  '1.2.1': {
    iktp: '1.2.1',
    subbabLabel: 'Subbab 1.2 / TP: Sistem Pertidaksamaan Linear',
    subbabTitle: 'Sistem Pertidaksamaan Linear',
    iktpTitle: 'Menentukan Daerah Penyelesaian Sistem Pertidaksamaan Linear Dua Variabel (SPtLDV)',
    apersepsi: {
      hookQuestion:
        'Jika SPLDV menghasilkan satu titik perpotongan, mengapa sebuah pertidaksamaan seperti 2x + 5y < 10 justru menghasilkan wilayah luas penuh titik?',
      contextStory:
        'Pada Eksplorasi 4.2 Buku Siswa, Pak Eko menimbang 2 apel dan 5 jeruk yang ternyata lebih ringan dari 1 kg (10 ons). Karena berat apel dan jeruk bisa banyak kombinasi asalkan jumlahnya < 10 ons, solusinya berupa Daerah Himpunan Penyelesaian (DHP) pada bidang Kartesius.',
    },
    tujuanPembelajaran:
      'Siswa dapat menggambar garis batas (utuh atau putus-putus), menguji titik untuk menentukan arah arsiran, dan menentukan irisan daerah penyelesaian sistem pertidaksamaan linear dua variabel.',
    prasyarat: {
      list: [
        'Menggambar garis lurus ax + by = c dengan mencari titik potong sumbu-X (y = 0) dan sumbu-Y (x = 0).',
        'Memahami makna tanda <, ≤, >, dan ≥.',
      ],
      diagnostic: {
        prompt:
          'Cek Prasyarat Garis Lurus: Titik potong garis 3x + 4y = 12 terhadap sumbu-X dan sumbu-Y berturut-turut adalah...',
        options: [
          '(3, 0) dan (0, 4)',
          '(4, 0) dan (0, 3)',
          '(12, 0) dan (0, 12)',
          '(0, 4) dan (3, 0)',
        ],
        correctIndex: 1,
        feedbackCorrect:
          'Tepat! Saat y = 0, 3x = 12 -> x = 4 sehingga (4, 0). Saat x = 0, 4y = 12 -> y = 3 sehingga (0, 3).',
        feedbackWrong:
          'Ingat: potong sumbu-X berarti y = 0 (3x = 12 -> x = 4). Potong sumbu-Y berarti x = 0 (4y = 12 -> y = 3).',
      },
    },
    konsepInti: {
      summary:
        'Daerah penyelesaian SPtLDV adalah irisan (daerah yang memenuhi SEKALIGUS) seluruh pertidaksamaan dalam sistem. Jenis garis batas dan arah uji titik sangat menentukan ketepatan daerah.',
      keyDefinitions: [
        {
          term: 'Garis Utuh (Solid) untuk ≤ dan ≥',
          detail: 'Titik-titik yang terletak tepat di atas garis batas TERMASUK anggota himpunan penyelesaian.',
        },
        {
          term: 'Garis Putus-putus (Dashed) untuk < dan >',
          detail: 'Garis hanya berfungsi sebagai pembatas; titik tepat di garis BUKAN solusi.',
        },
        {
          term: 'Uji Titik (Test Point)',
          detail:
            'Substitusi satu titik sembarang di luar garis (paling praktis (0, 0) jika garis tidak melewati asal) untuk memastikan sisi mana yang bernilai BENAR.',
        },
        {
          term: 'Irisan DHP',
          detail:
            'Wilayah yang terarsir oleh semua pertidaksamaan dalam sistem (atau wilayah bersih bila menggunakan teknik arsir kebalikan).',
        },
      ],
      mathNotation: [
        'Langkah 1: Ubah tanda ke "=" untuk mencari minimal 2 titik garis batas.',
        'Langkah 2: Gambar garis utuh (≤ / ≥) atau putus-putus (< / >).',
        'Langkah 3: Uji titik (0, 0). Jika pernyataan benar, daerah penyelesaian berada di sisi yang memuat (0, 0).',
        'Langkah 4: Tentukan irisan semua daerah pertidaksamaan.',
      ],
    },
    contohKonkret: {
      title: 'Eksplorasi 4.2 & Contoh Buku Siswa: {2x + 5y < 10, 6x + 2y > 10}',
      sourceRef: 'Buku Siswa Matematika Kelas X Bab 4, hal. 119–123',
      problem:
        'Tentukan daerah penyelesaian untuk sistem 2x + 5y < 10 dan 6x + 2y > 10 dengan x ≥ 0, y ≥ 0.',
      steps: [
        'Garis batas (1): 2x + 5y = 10 melalui (5, 0) dan (0, 2). Karena tandanya "<", gambar garis PUTUS-PUTUS.',
        'Uji (0, 0) ke 2x + 5y < 10: 0 < 10 (BENAR) -> daerah di sisi bawah menuju (0, 0).',
        'Garis batas (2): 6x + 2y = 10 melalui (5/3, 0) dan (0, 5). Karena tandanya ">", gambar garis PUTUS-PUTUS.',
        'Uji (0, 0) ke 6x + 2y > 10: 0 > 10 (SALAH) -> daerah di sisi atas menjauhi (0, 0).',
        'Irisan dengan kuadran I (x ≥ 0, y ≥ 0) menghasilkan daerah tertutup berbentuk segiempat/segitiga bagian atas kanan dari garis ke-2 dan di bawah garis ke-1.',
        'Cek titik uji (2, 1): 2(2)+5(1)=9 < 10 (Benar) dan 6(2)+2(1)=14 > 10 (Benar) -> (2, 1) berada dalam DHP!',
      ],
      conclusion: 'DHP adalah irisan daerah di kuadran I yang terletak di bawah garis putus-putus 2x + 5y = 10 dan di atas garis putus-putus 6x + 2y = 10.',
    },
    diagramCaption:
      'Simulasi interaktif grafik memungkinkan siswa menggeser titik uji dan melihat langsung perubahan garis utuh vs putus-putus.',
    miskonsepsiUmum: [
      {
        myth: 'Tanda "<" pasti selalu diarsir ke kiri/bawah dan ">" pasti ke kanan/atas tanpa uji titik.',
        correction:
          'Berbahaya jika koefisien y bertanda negatif! Misalnya 2x - 3y < 6 jika uji (0,0) menghasilkan 0 < 6 (benar -> memuat (0,0) yang justru berada di sisi ATAS/KIRI garis). Selalu lakukan uji titik!',
      },
      {
        myth: 'Menganggap titik potong dua garis putus-putus ikut menjadi anggota penyelesaian.',
        correction:
          'Tidak! Titik yang terletak pada garis putus-putus menghasilkan kesamaan (=), sehingga tidak memenuhi tanda ketat < atau >.',
      },
    ],
    tahapPembelajaran: {
      memahami: {
        prompt:
          'Amati perbedaan visual garis utuh dan putus-putus serta pergerakan titik uji pada Simulasi Grafik SPtLDV.',
        scaffolding: [
          'Coba 1 pertidaksamaan terlebih dahulu dan nyalakan uji titik (0, 0).',
          'Ubah tanda dari ≤ menjadi < lalu klik tepat di atas garis untuk melihat status inklusi.',
          'Tambahkan pertidaksamaan kedua untuk mengamati wilayah irisan DHP.',
        ],
      },
      mengaplikasi: {
        prompt:
          'Gunakan Simulator Grafik SPtLDV untuk memvisualkan {3x + y < 10, x - 2y ≥ 5} lalu mainkan Game "Tantangan Titik & Zona".',
        recommendedToolLabel: 'Buka Simulator Grafik SPtLDV',
        targetSection: 'simulasi',
      },
      merefleksi: {
        prompts: [
          'Mengapa (0, 0) tidak boleh dipakai sebagai titik uji jika garis melewati titik asal, misalnya y ≤ 2x?',
          'Bagaimana cara membuktikan secara cepat bahwa sebuah titik di grafik memang berada di dalam DHP?',
        ],
      },
    },
    diferensiasi: {
      dukungan:
        'Aktifkan preset bertahap di Simulator Grafik untuk melihat setiap arsiran secara terpisah sebelum digabung.',
      reguler:
        'Gambar manual di buku berpetak lalu verifikasi letak garis batas, jenis garis, dan 3 titik uji di Simulator.',
      pengayaan:
        'Selesaikan tantangan Pengayaan hal. 127: rancang sistem pertidaksamaan tertutup yang memuat titik target K sambil menyingkirkan dua titik P dan Q.',
    },
    latihanFormatif: [
      {
        id: 'f_121_1',
        question:
          'Untuk sistem {2x + y ≤ 8, x - y > 2}, apakah titik (3, 1) termasuk daerah penyelesaian?',
        options: [
          'Ya, karena memenuhi 2(3)+1 ≤ 8 dan 3-1 > 2',
          'Tidak, karena 3 - 1 = 2 sedangkan garis x - y = 2 putus-putus (> 2)',
          'Ya, karena (3, 1) berada di kuadran I',
          'Tidak, karena 2(3) + 1 > 8',
        ],
        correctIndex: 1,
        explanation:
          'Uji (3, 1): 2(3)+1 = 7 ≤ 8 (benar), namun 3 - 1 = 2 tidak lebih besar dari 2 (2 > 2 bernilai SALAH). Titik pada garis putus-putus bukan solusi.',
      },
      {
        id: 'f_121_2',
        question:
          'Jika garis batas sebuah pertidaksamaan melewati titik (0, 0), seperti y ≥ 3x, titik uji manakah yang paling tepat dipilih?',
        options: ['(0, 0)', '(1, 0)', '(0, 0) atau (-1, -3)', 'Titik pada garis (2, 6)'],
        correctIndex: 1,
        explanation:
          'Titik uji wajib berada DI LUAR garis batas. Karena (0, 0) dan (2, 6) berada di garis y = 3x, pilih titik di luar garis misalnya (1, 0) atau (0, 1).',
      },
    ],
    penerapanKontekstual:
      'Kemampuan membaca dan menentukan DHP menjadi alat visual untuk melihat semua kombinasi sumber daya (waktu, biaya, bahan) yang aman tanpa melampaui batas.',
    rangkuman: [
      '≤ atau ≥ memakai garis batas UTUH; < atau > memakai garis batas PUTUS-PUTUS.',
      'Selalu uji titik di luar garis batas untuk menentukan sisi daerah penyelesaian secara akurat.',
      'DHP sebuah sistem adalah irisan dari seluruh daerah pertidaksamaan penyusunnya.',
    ],
    tindakLanjut: {
      remedial:
        'Latih menentukan titik potong sumbu dan uji titik (0,0) untuk 1 pertidaksamaan di Simulator Grafik hingga tidak ada kekeliruan arah arsiran.',
      pengayaan:
        'Eksplorasi mencari koordinat seluruh titik pojok (vertex) DHP pada simulasi grafik.',
    },
  },
  '1.2.2': {
    iktp: '1.2.2',
    subbabLabel: 'Subbab 1.2 / TP: Sistem Pertidaksamaan Linear',
    subbabTitle: 'Sistem Pertidaksamaan Linear',
    iktpTitle: 'Mengaplikasikan Sistem Pertidaksamaan Linear dalam Masalah Kontekstual',
    apersepsi: {
      hookQuestion:
        'Saat menjadi panitia acara sekolah dengan dana terbatas, berapa maksimal jumlah peserta dan lomba yang bisa dilaksanakan tanpa membuat anggaran defisit?',
      contextStory:
        'Pada Eksplorasi 4.3 Buku Siswa, panitia perayaan Hari Kemerdekaan harus mengatur biaya konsumsi per anak dan hadiah per lomba agar tidak melewati dana Rp500.000 sekaligus mengundang lebih dari 13 anak. Di sinilah SPtLDV membantu pengambilan keputusan nyata.',
    },
    tujuanPembelajaran:
      'Siswa dapat memodelkan masalah kontekstual berkendala ketidaksamaan ke dalam SPtLDV (termasuk syarat non-negatif/diskrit), menentukan DHP-nya, dan memilih kombinasi solusi nyata yang layak.',
    prasyarat: {
      list: [
        'Menentukan DHP SPtLDV (IKTP 1.2.1).',
        'Memahami padanan kata ketidaksamaan ("paling banyak", "minimal", "kurang dari", "lebih dari").',
      ],
      diagnostic: {
        prompt:
          'Cek Kosakata Kendala: "Banyaknya peserta (x) sekurang-kurangnya 25 orang dan total berat muatan (x + 2y) tidak melebihi 100 kg." Model yang tepat adalah...',
        options: [
          'x > 25 dan x + 2y < 100',
          'x ≥ 25 dan x + 2y ≤ 100',
          'x ≤ 25 dan x + 2y ≥ 100',
          'x ≥ 25 dan x + 2y ≥ 100',
        ],
        correctIndex: 1,
        feedbackCorrect:
          'Tepat! "Sekurang-kurangnya" berarti boleh sama atau lebih besar (≥), dan "tidak melebihi" berarti boleh sama atau lebih kecil (≤).',
        feedbackWrong:
          'Ingat: "sekurang-kurangnya" = minimal = ≥; sedangkan "tidak melebihi" = maksimal = ≤.',
      },
    },
    konsepInti: {
      summary:
        'Dalam aplikasi SPtLDV, kendala sumber daya (uang, waktu, kapasitas, bahan) diterjemahkan menjadi ketidaksamaan linear beserta syarat alami x ≥ 0, y ≥ 0, dan bila menyangkut benda utuh (orang, bus, botol) solusinya adalah titik berkoordinat bilangan cacah dalam DHP.',
      keyDefinitions: [
        {
          term: 'Kendala Maksimal (≤)',
          detail: 'Padanan: paling banyak, tidak lebih dari, maksimal, anggaran tersedia Rp..., kapasitas muat.',
        },
        {
          term: 'Kendala Minimal (≥)',
          detail: 'Padanan: minimal, sekurang-kurangnya, paling sedikit, target terpenuhi.',
        },
        {
          term: 'Kendala Ketat (< atau >)',
          detail: 'Padanan: kurang dari, di bawah, lebih dari, melampaui (garis batas putus-putus).',
        },
        {
          term: 'Kendala Kontekstual Alami',
          detail: 'Jumlah barang/orang tidak mungkin negatif (x ≥ 0, y ≥ 0) dan umumnya bilangan bulat/cacah.',
        },
      ],
      mathNotation: [
        'Contoh Lomba 17-an: 20.000x + 40.000y ≤ 500.000 -> sederhanakan: x + 2y ≤ 25; dan x > 13, y ≥ 0.',
        'Contoh Sewa Bus: 50x + 18y ≥ 180 dan 2,52x + 1,6y ≤ 11 (juta rupiah).',
      ],
    },
    contohKonkret: {
      title: 'Eksplorasi 4.3: Perayaan Hari Kemerdekaan (Buku Siswa hal. 121–123)',
      sourceRef: 'Buku Siswa Matematika Kelas X Bab 4, hal. 121–123',
      problem:
        'Biaya konsumsi Rp20.000/anak (x) dan hadiah Rp40.000/lomba (y) dibatasi anggaran Rp500.000. Peserta harus lebih dari 13 anak. Tentukan model SPtLDV dan contoh kombinasi layak.',
      steps: [
        'Definisikan x = banyak anak (bilangan cacah), y = banyak perlombaan (bilangan cacah).',
        'Kendala anggaran: 20.000x + 40.000y ≤ 500.000 (atau disederhanakan menjadi x + 2y ≤ 25).',
        'Kendala jumlah peserta: "lebih dari 13 anak" -> x > 13 (garis putus-putus pada x = 13, artinya x = 14, 15, ...).',
        'Kendala non-negatif banyak lomba: y ≥ 1 (jika minimal ada lomba) atau y ≥ 0.',
        'Cek kombinasi (x, y) = (15, 5): 20.000(15) + 40.000(5) = 300.000 + 200.000 = 500.000 ≤ 500.000 dan 15 > 13 (LAYAK!).',
        'Cek kombinasi (x, y) = (13, 6): biaya 500.000 memenuhi anggaran, tetapi x = 13 TIDAK > 13 (TIDAK LAYAK).',
      ],
      conclusion: 'Model: 20x + 40y ≤ 500, x > 13, y ≥ 0; contoh solusi layak antara lain (14, 5), (15, 5), atau (17, 4).',
    },
    diagramCaption:
      'Titik-titik bilangan bulat di dalam irisan DHP menggambarkan pilihan keputusan nyata yang memenuhi seluruh kendala.',
    miskonsepsiUmum: [
      {
        myth: 'Menganggap koordinat (14.5, 5.25) di dalam DHP otomatis valid untuk jumlah peserta dan lomba.',
        correction:
          'Untuk objek diskrit seperti anak, bus, atau paket barang, solusi nyata harus berupa bilangan cacah (grid point) di dalam DHP.',
      },
      {
        myth: 'Melupakan syarat non-negatif (x ≥ 0, y ≥ 0) ketika menggambar grafik aplikasi.',
        correction:
          'Jika lupa x ≥ 0, y ≥ 0, kuadran negatif ikut terarsir padahal jumlah barang/waktu/peserta tidak mungkin negatif.',
      },
    ],
    tahapPembelajaran: {
      memahami: {
        prompt:
          'Pelajari kata kunci kendala pada kasus Lomba Hari Kemerdekaan, UMKM Sabun Cair, dan Sewa Bus Studi Lapangan.',
        scaffolding: [
          'Garis bawahi satuan rupiah, menit, atau kapasitas per unit.',
          'Tentukan apakah kendala bersifat maksimal (≤), minimal (≥), atau ketat (< / >).',
          'Sederhanakan koefisien besar (misal bagi 10.000) agar mudah digambar pada bidang koordinat.',
        ],
      },
      mengaplikasi: {
        prompt:
          'Kerjakan E-LKPD Eksplorasi 4.3 Panitia Lomba dan uji kelayakan kombinasi bus studi lapangan di Simulator Grafik atau Coding Playground.',
        recommendedToolLabel: 'Kerjakan E-LKPD 4.3',
        targetSection: 'aktivitas',
      },
      merefleksi: {
        prompts: [
          'Mengapa penyederhanaan 20.000x + 40.000y ≤ 500.000 menjadi x + 2y ≤ 25 tidak mengubah DHP sama sekali?',
          'Dalam kasus studi lapangan, bagaimana cara memilih kombinasi bus yang memenuhi kapasitas sekaligus paling hemat biaya?',
        ],
      },
    },
    diferensiasi: {
      dukungan:
        'Gunakan daftar padanan kata pertidaksamaan dan template isian E-LKPD 4.3 untuk menyusun model langkah demi langkah.',
      reguler:
        'Modelkan masalah kontekstual ke SPtLDV, gambar grafiknya di simulator, lalu sebutkan minimal 3 titik solusi bulat layak.',
      pengayaan:
        'Jembatani menuju Program Linear (Panduan Mapel hal. 185): evaluasi beberapa titik layak DHP pada kasus Sewa Bus untuk mencari biaya minimum.',
    },
    latihanFormatif: [
      {
        id: 'f_122_1',
        question:
          'Bonar bekerja maksimal 10 jam seminggu sebagai tukang cuci (Rp15.000/jam) dan pelayan (Rp9.000/jam) untuk memperoleh sekurang-kurangnya Rp120.000. Sistem pertidaksamaannya adalah...',
        options: [
          'x + y < 10 dan 15x + 9y > 120',
          'x + y ≤ 10 dan 15x + 9y ≥ 120 (dalam ribuan), x ≥ 0, y ≥ 0',
          'x + y ≥ 10 dan 15x + 9y ≤ 120, x ≥ 0, y ≥ 0',
          '15x + 9y ≤ 10 dan x + y ≥ 120',
        ],
        correctIndex: 1,
        explanation:
          'Maksimal 10 jam berarti x + y ≤ 10; penghasilan sekurang-kurangnya Rp120.000 berarti 15.000x + 9.000y ≥ 120.000 (atau 15x + 9y ≥ 120), dengan x ≥ 0, y ≥ 0.',
      },
      {
        id: 'f_122_2',
        question:
          'Pada masalah Bonar (x + y ≤ 10 dan 5x + 3y ≥ 40), manakah kombinasi jam kerja (x, y) berikut yang memenuhi kedua syarat?',
        options: ['(4, 6)', '(6, 3)', '(5, 4)', '(7, 3)'],
        correctIndex: 3,
        explanation:
          'Uji (7, 3): 7 + 3 = 10 ≤ 10 (benar) dan 5(7) + 3(3) = 35 + 9 = 44 ≥ 40 (benar -> penghasilan Rp132.000). Sedangkan (4,6) -> 20+18=38 < 40; (6,3) -> 30+9=39 < 40; (5,4) -> 25+12=37 < 40.',
      },
    ],
    penerapanKontekstual:
      'SPtLDV merupakan dasar optimasi anggaran UMKM, penjadwalan jam kerja, manajemen transportasi sekolah, hingga perencanaan gizi.',
    rangkuman: [
      'Terjemahkan kata kunci kendala secara tepat: maksimal (≤), minimal (≥), kurang/lebih ketat (<, >).',
      'Sertakan syarat non-negatif x ≥ 0, y ≥ 0 untuk besaran nyata.',
      'Evaluasi kelayakan solusi dengan memperhatikan apakah variabel bersifat bilangan cacah (diskrit).',
    ],
    tindakLanjut: {
      remedial:
        'Latih penerjemahan frasa kendala dan uji titik kombinasi di E-LKPD 4.3 hingga terampil menyederhanakan ketidaksamaan.',
      pengayaan:
        'Hitung biaya terendah dari seluruh pasangan bus layak pada kasus Sewa Bus Studi Lapangan (x = 4, y = 0 vs x = 3, y = 2).',
    },
  },
};
