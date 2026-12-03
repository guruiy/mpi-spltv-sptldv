import { QuizQuestion } from '../types/mpi';

// Total 27 soal:
// 10 Pilihan Ganda Tunggal (S01-S10) -> maxRaw 2 each = 20
// 5 Pilihan Ganda Kompleks (S11-S15) -> maxRaw 4 each = 20
// 5 Benar/Salah (S16-S20) -> maxRaw 2 each = 10
// 3 Menjodohkan (S21-S23) -> maxRaw 3 each = 9
// 2 Isian Singkat (S24-S25) -> maxRaw 3 each = 6
// 2 Uraian (S26-S27) -> maxRaw 6 each = 12
// Total Raw = 77 -> normalized to 0..100
export const EVALUASI_QUIZ_BANK: QuizQuestion[] = [
  // === 10 PILIHAN GANDA TUNGGAL ===
  {
    id: 'S01',
    numberLabel: 'S01',
    iktp: '1.1.1',
    type: 'pg_tunggal',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menentukan nilai kombinasi variabel dari penyelesaian SPLTV 3 persamaan.',
    stem: 'Diketahui SPLTV:\n(1) x + y + z = 12\n(2) 2x - y + z = 7\n(3) x + 2y - z = 6\nNilai dari 2x + y - z adalah ...',
    options: [
      { id: 'a', text: '3' },
      { id: 'b', text: '5' },
      { id: 'c', text: '7' },
      { id: 'd', text: '9' },
      { id: 'e', text: '11' },
    ],
    correctOptionId: 'b',
    maxRawScore: 2,
    correctFeedback: 'Benar! Dari penyelesaian diperoleh x = 3, y = 4, z = 5 sehingga 2(3) + 4 - 5 = 5.',
    wrongFeedback: 'Belum tepat. Eliminasi z dari (1)+(3) dan (2)+(3) untuk menemukan x dan y terlebih dahulu.',
    solutionSteps: [
      'Jumlahkan (1) dan (3): 2x + 3y = 18.',
      'Jumlahkan (2) dan (3): 3x + y = 13 -> y = 13 - 3x.',
      'Substitusi ke 2x + 3(13 - 3x) = 18 -> -7x = -21 -> x = 3.',
      'Diperoleh y = 13 - 9 = 4 dan z = 12 - 3 - 4 = 5.',
      'Jadi 2x + y - z = 2(3) + 4 - 5 = 5.',
    ],
  },
  {
    id: 'S02',
    numberLabel: 'S02',
    iktp: '1.1.1',
    type: 'pg_tunggal',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menganalisis jenis solusi SPLTV melalui proses eliminasi.',
    stem: 'Perhatikan SPLTV berikut:\n(1) 2x + 2y + z = 10\n(2) 4x + 4y + 2z = 25\n(3) x - y + 3z = 4\nKesimpulan yang tepat mengenai himpunan penyelesaian SPLTV tersebut adalah ...',
    options: [
      { id: 'a', text: 'Memiliki tepat satu solusi (2, 1, 4)' },
      { id: 'b', text: 'Memiliki tak hingga banyak solusi karena (2) kelipatan (1)' },
      { id: 'c', text: 'Tidak memiliki solusi karena terjadi kontradiksi 0 = 5' },
      { id: 'd', text: 'Memiliki dua solusi berbeda pada bidang x-y' },
      { id: 'e', text: 'Bukan SPLTV karena koefisien (2) genap semua' },
    ],
    correctOptionId: 'c',
    maxRawScore: 2,
    correctFeedback: 'Tepat! Mengalikan (1) dengan 2 menghasilkan 4x + 4y + 2z = 20, kontradiktif dengan 4x + 4y + 2z = 25 (0 = 5).',
    wrongFeedback: 'Perhatikan perbandingan koefisien (1) dan (2): semua koefisien variabel dikalikan 2, namun konstantanya tidak 20 melainkan 25.',
    solutionSteps: [
      'Kalikan persamaan (1) dengan 2: 4x + 4y + 2z = 20.',
      'Kurangkan persamaan (2) dengan hasil tersebut: 0 = 25 - 20 -> 0 = 5 (pernyataan salah).',
      'Artinya bidang (1) dan (2) sejajar tidak berimpit, sehingga sistem tidak memiliki solusi.',
    ],
  },
  {
    id: 'S03',
    numberLabel: 'S03',
    iktp: '1.1.2',
    type: 'pg_tunggal',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Memodelkan dan menyelesaikan masalah kontekstual panjang tongkat (Latihan 4.1).',
    stem: 'Asep memiliki 3 tongkat kuning, 2 tongkat hijau, dan 1 tongkat biru dengan total panjang 455 cm. Jika digabung 1 tongkat kuning, 3 tongkat hijau, dan 2 tongkat biru, total panjangnya 545 cm. Diketahui panjang tongkat biru sama dengan 2 kali panjang tongkat kuning. Berapakah panjang 1 tongkat hijau?',
    options: [
      { id: 'a', text: '55 cm' },
      { id: 'b', text: '75 cm' },
      { id: 'c', text: '90 cm' },
      { id: 'd', text: '110 cm' },
      { id: 'e', text: '120 cm' },
    ],
    correctOptionId: 'c',
    maxRawScore: 2,
    correctFeedback: 'Benar! Substitusi b = 2k menghasilkan 5k + 2h = 455 dan 5k + 3h = 545, sehingga h = 90 cm.',
    wrongFeedback: 'Gunakan substitusi b = 2k ke dua persamaan panjang total terlebih dahulu agar tersisa variabel k dan h.',
    solutionSteps: [
      'Misalkan k = kuning, h = hijau, b = biru (cm).',
      'Model: 3k + 2h + b = 455; k + 3h + 2b = 545; b = 2k.',
      'Substitusi b = 2k -> 5k + 2h = 455 dan 5k + 3h = 545.',
      'Kurangkan kedua persamaan: h = 545 - 455 = 90 cm (dan k = 55 cm, b = 110 cm).',
    ],
  },
  {
    id: 'S04',
    numberLabel: 'S04',
    iktp: '1.1.2',
    type: 'pg_tunggal',
    cognitiveLevel: 'C5',
    difficulty: 'Sulit',
    indicator: 'Mengaplikasikan SPLTV untuk mengevaluasi harga kombinasi paket belanja.',
    stem: 'Sebuah koperasi siswa menjual tiga paket alat tulis berisi buku tulis, spidol, dan penggaris dengan rincian berikut. Jika Dina ingin membeli 3 buku tulis, 2 spidol, dan 1 penggaris secara terpisah, total uang yang harus dibayar adalah ...',
    contextTable: {
      headers: ['Nama Paket', 'Buku Tulis', 'Spidol', 'Penggaris', 'Harga Total'],
      rows: [
        ['Paket Hemat', '2', '1', '1', 'Rp21.000'],
        ['Paket Cerdas', '1', '2', '1', 'Rp22.000'],
        ['Paket Rapi', '1', '1', '2', 'Rp17.000'],
      ],
    },
    options: [
      { id: 'a', text: 'Rp30.000' },
      { id: 'b', text: 'Rp32.000' },
      { id: 'c', text: 'Rp34.000' },
      { id: 'd', text: 'Rp35.000' },
      { id: 'e', text: 'Rp36.000' },
    ],
    correctOptionId: 'c',
    maxRawScore: 2,
    correctFeedback: 'Cermat! Harga satuan: buku = Rp6.000, spidol = Rp7.000, penggaris = Rp2.000, jadi 3(6.000) + 2(7.000) + 2.000 = Rp34.000.',
    wrongFeedback: 'Trik cepat: jumlahkan ketiga persamaan terlebih dahulu -> 4(b + s + p) = 60.000, sehingga b + s + p = Rp15.000.',
    solutionSteps: [
      'Jumlahkan ketiga persamaan: 4b + 4s + 4p = 60.000 -> b + s + p = 15.000.',
      'Kurangi Paket Hemat dengan (b+s+p): b = 21.000 - 15.000 = Rp6.000.',
      'Kurangi Paket Cerdas dengan (b+s+p): s = 22.000 - 15.000 = Rp7.000.',
      'Kurangi Paket Rapi dengan (b+s+p): p = 17.000 - 15.000 = Rp2.000.',
      'Total belanja Dina = 3(6.000) + 2(7.000) + 1(2.000) = Rp34.000.',
    ],
  },
  {
    id: 'S05',
    numberLabel: 'S05',
    iktp: '1.2.1',
    type: 'pg_tunggal',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menguji keanggotaan titik dalam DHP SPtLDV yang memiliki garis utuh dan putus-putus.',
    stem: 'Diberikan sistem pertidaksamaan:\n2x + y ≤ 6\nx - y < 2\nx ≥ 0, y ≥ 0\nManakah titik di bawah ini yang TERMASUK ke dalam Daerah Himpunan Penyelesaian (DHP)?',
    options: [
      { id: 'a', text: '(2, 0)' },
      { id: 'b', text: '(3, 1)' },
      { id: 'c', text: '(2, 1)' },
      { id: 'd', text: '(1, 5)' },
      { id: 'e', text: '(-1, 2)' },
    ],
    correctOptionId: 'c',
    maxRawScore: 2,
    correctFeedback: 'Benar! Titik (2, 1) memenuhi 2(2)+1 = 5 ≤ 6, 2 - 1 = 1 < 2, serta x ≥ 0 dan y ≥ 0. Hati-hati, (2, 0) gagal karena 2 - 0 = 2 tidak < 2.',
    wrongFeedback: 'Substitusikan setiap opsi ke SEMUA pertidaksamaan. Ingat bahwa tanda < berarti garis batas putus-putus (tidak boleh sama dengan 2).',
    solutionSteps: [
      'Uji (2, 0): 2 - 0 = 2, tidak memenuhi x - y < 2.',
      'Uji (3, 1): 2(3) + 1 = 7, tidak memenuhi 2x + y ≤ 6.',
      'Uji (2, 1): 2(2) + 1 = 5 ≤ 6 (Benar) dan 2 - 1 = 1 < 2 (Benar), x ≥ 0, y ≥ 0 (Benar).',
    ],
  },
  {
    id: 'S06',
    numberLabel: 'S06',
    iktp: '1.2.1',
    type: 'pg_tunggal',
    cognitiveLevel: 'C4',
    difficulty: 'Sulit',
    indicator: 'Menyusun model SPtLDV dari deskripsi dua garis batas di kuadran I.',
    stem: 'Pada bidang Kartesius kuadran I (x ≥ 0, y ≥ 0), sebuah DHP dibatasi oleh dua garis berikut:\n• Garis g1 digambar PUTUS-PUTUS melalui (0, 4) dan (6, 0), daerah berada di bawah garis (memuat (0,0)).\n• Garis g2 digambar UTUH melalui (0, 2) dan (4, 0), daerah berada di atas garis (tidak memuat (0,0)).\nSistem pertidaksamaan yang sesuai adalah ...',
    options: [
      { id: 'a', text: '2x + 3y < 12; x + 2y ≥ 4; x ≥ 0; y ≥ 0' },
      { id: 'b', text: '2x + 3y ≤ 12; x + 2y > 4; x ≥ 0; y ≥ 0' },
      { id: 'c', text: '3x + 2y < 12; 2x + y ≥ 4; x ≥ 0; y ≥ 0' },
      { id: 'd', text: '2x + 3y > 12; x + 2y ≤ 4; x ≥ 0; y ≥ 0' },
      { id: 'e', text: '2x + 3y < 12; x + 2y ≤ 4; x ≥ 0; y ≥ 0' },
    ],
    correctOptionId: 'a',
    maxRawScore: 2,
    correctFeedback: 'Tepat! Garis g1 adalah 4x + 6y = 24 -> 2x + 3y = 12 (putus-putus memuat (0,0) -> < 12). Garis g2 adalah 2x + 4y = 8 -> x + 2y = 4 (utuh menjauhi (0,0) -> ≥ 4).',
    wrongFeedback: 'Gunakan rumus garis memotong (a, 0) dan (0, b): bx + ay = ab, lalu cek jenis garis dan uji titik (0, 0).',
    solutionSteps: [
      'g1 melalui (6,0) dan (0,4): 4x + 6y = 24 -> 2x + 3y = 12. Putus-putus & memuat (0,0) -> 2x + 3y < 12.',
      'g2 melalui (4,0) dan (0,2): 2x + 4y = 8 -> x + 2y = 4. Utuh & tidak memuat (0,0) -> x + 2y ≥ 4.',
      'Karena berada di kuadran I, tambahkan x ≥ 0 dan y ≥ 0.',
    ],
  },
  {
    id: 'S07',
    numberLabel: 'S07',
    iktp: '1.2.2',
    type: 'pg_tunggal',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Memodelkan masalah sewa bus studi lapangan (Uji Kompetensi Buku Siswa) ke SPtLDV.',
    stem: 'SMA N 1 Pagerbarang merencanakan studi lapangan untuk 168 siswa dan 12 guru pendamping (total 180 orang). Tersedia bus besar berkapasitas 50 orang dengan sewa Rp2.520.000/bus dan bus kecil berkapasitas 18 orang dengan sewa Rp1.600.000/bus. Jika anggaran maksimal Rp11.000.000, model SPtLDV untuk x = banyak bus besar dan y = banyak bus kecil adalah ...',
    options: [
      { id: 'a', text: '50x + 18y ≤ 180; 252x + 160y ≥ 1.100; x ≥ 0; y ≥ 0' },
      { id: 'b', text: '50x + 18y ≥ 180; 252x + 160y ≤ 1.100; x ≥ 0; y ≥ 0' },
      { id: 'c', text: '50x + 18y > 180; 252x + 160y < 1.100; x ≥ 0; y ≥ 0' },
      { id: 'd', text: '18x + 50y ≥ 180; 160x + 252y ≤ 1.100; x ≥ 0; y ≥ 0' },
      { id: 'e', text: '50x + 18y ≥ 168; 252x + 160y ≤ 1.100; x > 0; y > 0' },
    ],
    correctOptionId: 'b',
    maxRawScore: 2,
    correctFeedback: 'Benar! Kapasitas kursi harus mencukupi minimal 180 orang (≥ 180) dan total biaya tidak melebihi Rp11.000.000 (÷10.000 menjadi 252x + 160y ≤ 1.100).',
    wrongFeedback: 'Total peserta adalah 168 + 12 = 180 orang. Kapasitas bus minimal harus memuat 180 (≥), sedangkan biaya maksimal Rp11 juta (≤).',
    solutionSteps: [
      'Total penumpang = 168 siswa + 12 guru = 180 orang -> 50x + 18y ≥ 180.',
      'Biaya sewa: 2.520.000x + 1.600.000y ≤ 11.000.000 -> bagi 10.000 menjadi 252x + 160y ≤ 1.100.',
      'Syarat banyak bus tidak negatif: x ≥ 0, y ≥ 0.',
    ],
  },
  {
    id: 'S08',
    numberLabel: 'S08',
    iktp: '1.1.1',
    type: 'pg_tunggal',
    cognitiveLevel: 'C4',
    difficulty: 'Sulit',
    indicator: 'Menentukan karakteristik solusi SPLTV jika dua persamaan ekuivalen dan satu memotong.',
    stem: 'Diberikan SPLTV:\n(1) x + 2y - z = 3\n(2) 2x + 4y - 2z = 6\n(3) 3x - y + z = 5\nPernyataan yang benar mengenai sistem tersebut adalah ...',
    options: [
      { id: 'a', text: 'Tidak memiliki solusi karena (2) adalah 2 kali (1)' },
      { id: 'b', text: 'Memiliki tepat satu solusi unik (1, 1, 0)' },
      { id: 'c', text: 'Memiliki tak hingga banyak solusi karena (1) dan (2) berimpit lalu berpotongan garis dengan (3)' },
      { id: 'd', text: 'Hanya memiliki solusi jika z = 0' },
      { id: 'e', text: 'Semua koefisien determinan bernilai positif' },
    ],
    correctOptionId: 'c',
    maxRawScore: 2,
    correctFeedback: 'Tepat! Persamaan (1) dan (2) menyatakan bidang yang sama (berimpit). Perpotongannya dengan bidang (3) membentuk garis lurus beranggotakan tak hingga banyak titik.',
    wrongFeedback: 'Cek hubungan (1) dan (2): 2(x + 2y - z) = 2(3) menjadi 2x + 4y - 2z = 6, sehingga keduanya ekuivalen (identik)!',
    solutionSteps: [
      'Persamaan (2) dibagi 2 menghasilkan x + 2y - z = 3, identik dengan (1).',
      'Artinya hanya ada 2 bidang berbeda yang saling berpotongan (tidak sejajar karena normal (1,2,-1) bukan kelipatan (3,-1,1)).',
      'Perpotongan dua bidang berupa satu garis, sehingga sistem memiliki tak hingga banyak solusi.',
    ],
  },
  {
    id: 'S09',
    numberLabel: 'S09',
    iktp: '1.2.1',
    type: 'pg_tunggal',
    cognitiveLevel: 'C5',
    difficulty: 'Sedang',
    indicator: 'Menentukan deskripsi grafis dan titik solusi dari sistem {3x + y < 10, x - 2y ≥ 5}.',
    stem: 'Diberikan sistem pertidaksamaan {3x + y < 10, x - 2y ≥ 5}. Pernyataan manakah yang BENAR tentang grafiknya?',
    options: [
      { id: 'a', text: 'Kedua garis batas digambar utuh dan memuat titik (0, 0)' },
      { id: 'b', text: 'Garis 3x + y = 10 putus-putus (arah ke (0,0)), garis x - 2y = 5 utuh (arah menjauhi (0,0)), dan (3, -1) masuk DHP' },
      { id: 'c', text: 'Garis 3x + y = 10 utuh, garis x - 2y = 5 putus-putus, dan (4, -1) masuk DHP' },
      { id: 'd', text: 'Titik (4, -1) masuk DHP karena 4 - 2(-1) = 6 ≥ 5' },
      { id: 'e', text: 'Titik (0, 0) berada di dalam DHP gabungan' },
    ],
    correctOptionId: 'b',
    maxRawScore: 2,
    correctFeedback: 'Cermat! 3(3) + (-1) = 8 < 10 dan 3 - 2(-1) = 5 ≥ 5, jadi (3, -1) tepat berada pada garis utuh batas kedua di dalam DHP.',
    wrongFeedback: 'Periksa arah uji (0,0): 0 < 10 (benar), tetapi 0 ≥ 5 (salah). Juga uji titik (3, -1) dan (4, -1) ke kedua syarat.',
    solutionSteps: [
      '3x + y < 10: garis putus-putus; uji (0,0) -> 0 < 10 benar -> memuat (0,0).',
      'x - 2y ≥ 5: garis utuh; uji (0,0) -> 0 ≥ 5 salah -> menjauhi (0,0).',
      'Uji (3, -1): 3(3) + (-1) = 8 < 10 (Benar) dan 3 - 2(-1) = 5 ≥ 5 (Benar).',
      'Uji (4, -1): 3(4) - 1 = 11 tidak < 10 (Salah).',
    ],
  },
  {
    id: 'S10',
    numberLabel: 'S10',
    iktp: '1.2.2',
    type: 'pg_tunggal',
    cognitiveLevel: 'C5',
    difficulty: 'Sedang',
    indicator: 'Mengevaluasi kelayakan rencana produksi UMKM berdasarkan kendala modal & kapasitas.',
    stem: 'Sebuah UMKM memproduksi sabun cair jenis A (biaya variabel Rp15.000/botol) dan jenis B (biaya variabel Rp10.000/botol) dengan biaya tetap harian Rp500.000. Modal harian maksimal Rp2.500.000 dan kapasitas pengemasan maksimal 150 botol/hari. Jika besok direncanakan membuat 90 botol jenis A dan 60 botol jenis B, bagaimana status rencana tersebut?',
    options: [
      { id: 'a', text: 'Tidak layak karena melebihi kapasitas pengemasan' },
      { id: 'b', text: 'Tidak layak karena total biaya melebihi Rp2.500.000' },
      { id: 'c', text: 'Layak dan sisa anggaran harian Rp50.000' },
      { id: 'd', text: 'Layak dengan sisa kapasitas 10 botol dan sisa anggaran Rp100.000' },
      { id: 'e', text: 'Layak tepat menghabiskan anggaran tanpa sisa' },
    ],
    correctOptionId: 'c',
    maxRawScore: 2,
    correctFeedback: 'Benar! Total botol 90 + 60 = 150 ≤ 150; total biaya = 500.000 + 90(15.000) + 60(10.000) = Rp2.450.000 ≤ Rp2.500.000 (sisa Rp50.000).',
    wrongFeedback: 'Jangan lupa memasukkan biaya tetap Rp500.000 ke dalam perhitungan total biaya produksi harian.',
    solutionSteps: [
      'Cek kapasitas: 90 + 60 = 150 ≤ 150 (memenuhi tepat pada batas maksimal).',
      'Cek biaya: 500.000 + 90(15.000) + 60(10.000) = 500.000 + 1.350.000 + 600.000 = Rp2.450.000.',
      'Karena Rp2.450.000 ≤ Rp2.500.000, rencana layak dengan sisa modal Rp50.000.',
    ],
  },

  // === 5 PILIHAN GANDA KOMPLEKS (S11-S15) ===
  {
    id: 'S11',
    numberLabel: 'S11',
    iktp: '1.1.1',
    type: 'pg_kompleks',
    cognitiveLevel: 'C4',
    difficulty: 'Sulit',
    indicator: 'Menganalisis sifat linearitas dan solusi pada dua sistem persamaan tiga variabel.',
    stem: 'Perhatikan Sistem (I): {x + y + z = 6, 2x - y + z = 3, x + y - z = 0} dan Sistem (II): {x + 2y - z = 4, 2x + 4y - 2z = 10, x - y + z = 2}.\nPilih SEMUA pernyataan yang BENAR!',
    options: [
      { id: 'a', text: 'Sistem (I) adalah SPLTV dengan solusi tunggal (1, 2, 3)' },
      { id: 'b', text: 'Sistem (II) tidak memiliki solusi karena persamaan pertama dan kedua sejajar kontradiktif' },
      { id: 'c', text: 'Jika pada Sistem (I) disisipkan persamaan 1/x + y = 3, sistemnya tetap linear' },
      { id: 'd', text: 'Pada Sistem (I), nilai dari x + 2z adalah 7' },
    ],
    correctOptionIds: ['a', 'b', 'd'],
    maxRawScore: 4,
    correctFeedback: 'Hebat! Sistem (I) menghasilkan (1,2,3) dengan x+2z = 7, dan Sistem (II) menghasilkan 8 = 10 (tanpa solusi).',
    wrongFeedback: 'Periksa kembali nilai substitusi Sistem (I), kontradiksi 2(4) ≠ 10 pada Sistem (II), dan sifat non-linear pada bentuk 1/x.',
    solutionSteps: [
      'Sistem (I): (1)-(3) -> 2z = 6 -> z = 3. Lalu x + y = 3 dan 2x - y = 0 -> 3x = 3 -> x = 1, y = 2. Cek x + 2z = 1 + 6 = 7 (A & D Benar).',
      'Sistem (II): 2×(x+2y-z=4) menjadi 2x+4y-2z=8, bertentangan dengan 2x+4y-2z=10 (B Benar).',
      'Persamaan 1/x + y = 3 memiliki pangkat x⁻¹ ≠ 1 sehingga bukan linear (C Salah).',
    ],
  },
  {
    id: 'S12',
    numberLabel: 'S12',
    iktp: '1.1.2',
    type: 'pg_kompleks',
    cognitiveLevel: 'C5',
    difficulty: 'Sulit',
    indicator: 'Mengaudit konsistensi data harga campuran beras Pak Musa (Latihan 4.1).',
    stem: 'Pak Musa menjual tiga campuran beras (A, B, C) dalam kg:\n• Campuran 1: 2A + 2B + C = Rp50.000\n• Campuran 2: 4A + 2B + 3C = Rp91.000\n• Campuran 3: 4A + 4B + 2C = Rp95.000\nPilih SEMUA kesimpulan yang BENAR!',
    options: [
      { id: 'a', text: 'Campuran 3 seharusnya berharga Rp100.000 jika konsisten dengan Campuran 1' },
      { id: 'b', text: 'Model SPLTV tersebut tidak memiliki solusi (tidak konsisten)' },
      { id: 'c', text: 'Harga 1 kg beras C dapat ditentukan tunggal yaitu Rp12.000' },
      { id: 'd', text: 'Terdapat kontradiksi 2A + 2B + C bernilai Rp50.000 sekaligus Rp47.500' },
    ],
    correctOptionIds: ['a', 'b', 'd'],
    maxRawScore: 4,
    correctFeedback: 'Analisismu tajam! Campuran 3 tepat 2 kali komposisi Campuran 1, namun harganya Rp95.000 bukan 2 × Rp50.000 = Rp100.000.',
    wrongFeedback: 'Bandingkan komposisi Campuran 1 (2A + 2B + C) dengan Campuran 3 (4A + 4B + 2C).',
    solutionSteps: [
      '2 × (2A + 2B + C) = 4A + 4B + 2C seharusnya bernilai 2 × 50.000 = Rp100.000.',
      'Karena tertulis Rp95.000, terjadi kontradiksi 100.000 = 95.000 (atau 50.000 = 47.500).',
      'Akibatnya sistem tidak memiliki solusi dan harga satuan A, B, C tidak dapat ditentukan secara konsisten.',
    ],
  },
  {
    id: 'S13',
    numberLabel: 'S13',
    iktp: '1.1.2',
    type: 'pg_kompleks',
    cognitiveLevel: 'C5',
    difficulty: 'Sedang',
    indicator: 'Menafsirkan hasil penyelesaian SPLTV pada konteks Eksplorasi 4.1 Menimbang Bola.',
    stem: 'Diketahui hasil penimbangan bola (dalam gram): 2 basket + 1 sepak bola + 3 voli = 2.500; 1 basket + 2 sepak bola + 2 voli = 2.050; dan 2 basket + 1 voli = 1.550.\nPilih SEMUA pernyataan yang BENAR!',
    options: [
      { id: 'a', text: 'Massa 1 bola basket adalah 650 gram' },
      { id: 'b', text: 'Bola voli lebih berat daripada bola sepak bola' },
      { id: 'c', text: 'Total massa 1 basket + 1 sepak bola + 1 voli adalah 1.350 gram' },
      { id: 'd', text: 'Selisih massa bola basket dan bola voli adalah 400 gram' },
    ],
    correctOptionIds: ['a', 'c', 'd'],
    maxRawScore: 4,
    correctFeedback: 'Benar! Basket = 650 g, sepak bola = 450 g, voli = 250 g.',
    wrongFeedback: 'Bandingkan kembali massa voli (250 g) dengan sepak bola (450 g).',
    solutionSteps: [
      'Solusi: x (basket) = 650 g, y (sepak bola) = 450 g, z (voli) = 250 g.',
      'Cek B: 250 < 450, jadi voli lebih ringan (Salah).',
      'Cek C: 650 + 450 + 250 = 1.350 g (Benar).',
      'Cek D: 650 - 250 = 400 g (Benar).',
    ],
  },
  {
    id: 'S14',
    numberLabel: 'S14',
    iktp: '1.2.1',
    type: 'pg_kompleks',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menganalisis grafik garis batas dan keanggotaan titik pada SPtLDV campuran.',
    stem: 'Diberikan sistem pertidaksamaan: x + y ≤ 8, 2x + y > 6, x ≥ 0, dan y ≥ 0.\nPilih SEMUA pernyataan yang BENAR mengenai grafiknya!',
    options: [
      { id: 'a', text: 'Garis 2x + y = 6 digambar putus-putus dan titik di garis tersebut bukan solusi' },
      { id: 'b', text: 'Titik (0, 0) memenuhi kedua pertidaksamaan utama sekaligus' },
      { id: 'c', text: 'Titik (3, 4) terletak di dalam daerah himpunan penyelesaian' },
      { id: 'd', text: 'Titik (2, 2) termasuk solusi karena tepat berada di garis 2x + y = 6' },
    ],
    correctOptionIds: ['a', 'c'],
    maxRawScore: 4,
    correctFeedback: 'Tepat! Hanya A dan C yang benar. Titik (0, 0) gagal pada 2x + y > 6, sedangkan (2, 2) tepat di garis putus-putus sehingga bukan solusi.',
    wrongFeedback: 'Perhatikan tanda ">" pada 2x + y > 6: garisnya putus-putus sehingga titik seperti (2, 2) yang menghasilkan 6 tidak termasuk solusi.',
    solutionSteps: [
      'A benar: tanda > menggunakan garis putus-putus.',
      'B salah: 2(0)+0 = 0 tidak > 6.',
      'C benar: 3+4 = 7 ≤ 8 dan 2(3)+4 = 10 > 6.',
      'D salah: 2(2)+2 = 6 tidak > 6.',
    ],
  },
  {
    id: 'S15',
    numberLabel: 'S15',
    iktp: '1.2.2',
    type: 'pg_kompleks',
    cognitiveLevel: 'C5',
    difficulty: 'Sulit',
    indicator: 'Mengevaluasi model dan solusi bilangan bulat pada Eksplorasi 4.3 Lomba Hari Kemerdekaan.',
    stem: 'Panitia Lomba 17-an memiliki anggaran maksimal Rp500.000. Biaya konsumsi Rp20.000/anak (x) dan hadiah Rp40.000/lomba (y). Syarat acara adalah mengundang lebih dari 13 anak.\nPilih SEMUA pernyataan yang BENAR!',
    options: [
      { id: 'a', text: 'Dalam satuan ribuan rupiah, kendala dapat ditulis 20x + 40y ≤ 500 dan x > 13' },
      { id: 'b', text: 'Mengundang 13 anak dengan 6 lomba sudah memenuhi seluruh syarat acara' },
      { id: 'c', text: 'Mengundang 15 anak dengan 5 lomba menghabiskan tepat Rp500.000 dan memenuhi seluruh syarat' },
      { id: 'd', text: 'Solusi nyata dalam masalah ini harus berupa bilangan cacah' },
    ],
    correctOptionIds: ['a', 'c', 'd'],
    maxRawScore: 4,
    correctFeedback: 'Benar! x > 13 tidak memperbolehkan x = 13, sedangkan (15, 5) menghasilkan biaya 300 + 200 = 500 ribu dan 15 > 13.',
    wrongFeedback: 'Cek syarat "lebih dari 13 anak" (> 13): apakah 13 anak sudah lebih dari 13?',
    solutionSteps: [
      'A benar: 20.000x + 40.000y ≤ 500.000 -> 20x + 40y ≤ 500; lebih dari 13 -> x > 13.',
      'B salah: x = 13 tidak memenuhi x > 13.',
      'C benar: 20(15) + 40(5) = 500 ≤ 500 dan 15 > 13.',
      'D benar: banyak anak dan lomba tidak boleh pecahan/negatif.',
    ],
  },

  // === 5 BENAR / SALAH (S16-S20) ===
  {
    id: 'S16',
    numberLabel: 'S16',
    iktp: '1.1.1',
    type: 'benar_salah',
    cognitiveLevel: 'C4',
    difficulty: 'Mudah',
    indicator: 'Membedakan makna identitas 0 = 0 dalam proses eliminasi SPLTV.',
    stem: 'Pernyataan: "Jika hasil eliminasi dua persamaan dalam sebuah SPLTV menghasilkan identitas 0 = 0, maka dapat dipastikan SPLTV tersebut memiliki tepat satu solusi unik."',
    correctBool: false,
    maxRawScore: 2,
    correctFeedback: 'Benar memilih SALAH! Identitas 0 = 0 menunjukkan dua persamaan berimpit/bergantung linear sehingga tidak akan menghasilkan solusi tunggal.',
    wrongFeedback: 'Identitas 0 = 0 menandakan dua persamaan ekuivalen (berimpit), sehingga solusinya tak hingga banyak (atau kosong jika bertentangan dengan persamaan ketiga), bukan satu solusi.',
    solutionSteps: [
      '0 = 0 muncul apabila dua persamaan menggambarkan bidang yang sama.',
      'Oleh sebab itu, variabel tidak tereliminasi menjadi nilai tunggal melainkan membentuk keluarga solusi tak hingga (atau kosong jika persamaan ke-3 sejajar).',
    ],
  },
  {
    id: 'S17',
    numberLabel: 'S17',
    iktp: '1.1.2',
    type: 'benar_salah',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menginterpretasikan kasus banyak solusi pada masalah kemasan minuman Bonar.',
    stem: 'Pernyataan: "Pada kasus kemasan minuman Bonar dengan SPLTV 3k + 2s + 3b = 4.700, 3k + s + 2b = 3.300, dan 2s + 2b = 2.800, harga satuan masing-masing ukuran kecil (k), sedang (s), dan besar (b) dapat ditemukan secara tunggal."',
    correctBool: false,
    maxRawScore: 2,
    correctFeedback: 'Benar memilih SALAH! Pengurangan persamaan (1) dan (2) menghasilkan s + b = 1.400 yang identik dengan (3) ÷ 2, sehingga sistem memiliki banyak solusi.',
    wrongFeedback: 'Kurangkan persamaan (1) dan (2): hasilnya s + b = 1.400. Kalikan 2 hasilnya 2s + 2b = 2.800 yang sama persis dengan persamaan (3)!',
    solutionSteps: [
      '(3k+2s+3b) - (3k+s+2b) = 4.700 - 3.300 -> s + b = 1.400.',
      'Persamaan ke-3 (2s + 2b = 2.800) juga berarti s + b = 1.400.',
      'Karena hanya ada dua persamaan independen untuk tiga variabel, terdapat tak hingga banyak kombinasi harga.',
    ],
  },
  {
    id: 'S18',
    numberLabel: 'S18',
    iktp: '1.2.1',
    type: 'benar_salah',
    cognitiveLevel: 'C3',
    difficulty: 'Mudah',
    indicator: 'Menggunakan uji titik (0,0) dan jenis garis batas pada pertidaksamaan linear.',
    stem: 'Pernyataan: "Pada pertidaksamaan 3x - 2y ≥ 6, hasil uji titik (0, 0) bernilai salah (0 ≥ 6), sehingga daerah penyelesaiannya terletak pada sisi yang tidak memuat (0, 0) dengan garis batas utuh."',
    correctBool: true,
    maxRawScore: 2,
    correctFeedback: 'Benar! Uji (0, 0) menghasilkan 0 ≥ 6 (salah) sehingga sisi yang diarsir adalah seberang dari (0, 0), dan tanda ≥ memakai garis utuh.',
    wrongFeedback: 'Substitusi (0,0) ke 3x - 2y ≥ 6 memberi 0 ≥ 6 yang jelas salah, sehingga daerah penyelesaian menjauhi (0,0) dan batasnya garis utuh karena tanda ≥.',
    solutionSteps: [
      'Tanda ≥ -> garis batas utuh.',
      'Uji (0, 0): 3(0) - 2(0) = 0 ≥ 6 bernilai salah -> arsir daerah yang tidak memuat (0, 0).',
    ],
  },
  {
    id: 'S19',
    numberLabel: 'S19',
    iktp: '1.2.2',
    type: 'benar_salah',
    cognitiveLevel: 'C4',
    difficulty: 'Mudah',
    indicator: 'Membedakan translasi verbal tanda > vs ≥ pada masalah kontekstual.',
    stem: 'Pernyataan: "Kalimat kendala \'jumlah pendaftar sekurang-kurangnya 12 siswa\' dalam pemodelan matematika wajib ditulis dengan tanda ketidaksamaan x > 12."',
    correctBool: false,
    maxRawScore: 2,
    correctFeedback: 'Benar memilih SALAH! "Sekurang-kurangnya 12" berarti 12 masih diperbolehkan, sehingga tandanya adalah x ≥ 12.',
    wrongFeedback: 'Jika ditulis x > 12, berarti tepat 12 siswa dianggap tidak memenuhi, padahal "sekurang-kurangnya 12" memperbolehkan tepat 12 siswa (x ≥ 12).',
    solutionSteps: [
      '"Sekurang-kurangnya 12" = minimal 12 -> x ≥ 12.',
      '"Lebih dari 12" -> x > 12.',
    ],
  },
  {
    id: 'S20',
    numberLabel: 'S20',
    iktp: '1.2.2',
    type: 'benar_salah',
    cognitiveLevel: 'C5',
    difficulty: 'Sedang',
    indicator: 'Memvalidasi kombinasi solusi bilangan bulat pada masalah sewa bus studi lapangan.',
    stem: 'Pernyataan: "Pada masalah studi lapangan (180 orang, bus besar muat 50 @Rp2.520.000, bus kecil muat 18 @Rp1.600.000, dana maks Rp11.000.000), penyewaan 3 bus besar dan 2 bus kecil sudah mencukupi kapasitas sekaligus sesuai anggaran."',
    correctBool: true,
    maxRawScore: 2,
    correctFeedback: 'Benar! Kapasitas 3(50)+2(18) = 186 ≥ 180 orang dan biaya 3(2,52)+2(1,6) = Rp10.760.000 ≤ Rp11.000.000.',
    wrongFeedback: 'Hitung ulang: 3×50 + 2×18 = 186 kursi (cukup untuk 180) dan 3×2.520.000 + 2×1.600.000 = Rp10.760.000 (masih di bawah Rp11 juta).',
    solutionSteps: [
      'Kapasitas = 3(50) + 2(18) = 150 + 36 = 186 ≥ 180.',
      'Biaya = 7.560.000 + 3.200.000 = Rp10.760.000 ≤ Rp11.000.000.',
    ],
  },

  // === 3 MENJODOHKAN (S21-S23) ===
  {
    id: 'S21',
    numberLabel: 'S21',
    iktp: '1.1.1',
    type: 'menjodohkan',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menjodohkan masing-masing SPLTV dengan jenis himpunan penyelesaiannya.',
    stem: 'Pasangkan setiap SPLTV di kolom kiri dengan jenis solusinya yang tepat di kolom kanan.',
    matchingPairs: [
      {
        id: 'p1',
        prompt: '{x + y + z = 6; x - y + z = 2; x + y - z = 0}',
        correctMatchId: 'm_tunggal',
      },
      {
        id: 'p2',
        prompt: '{x + y + z = 5; 2x + 2y + 2z = 10; 3x + 3y + 3z = 15}',
        correctMatchId: 'm_banyak',
      },
      {
        id: 'p3',
        prompt: '{x + y + z = 5; 2x + 2y + 2z = 12; x - y + z = 1}',
        correctMatchId: 'm_kosong',
      },
    ],
    matchingOptions: [
      { id: 'm_tunggal', label: 'Tepat satu solusi (1, 2, 3)' },
      { id: 'm_banyak', label: 'Tak hingga banyak solusi (ketiga bidang berimpit)' },
      { id: 'm_kosong', label: 'Tidak memiliki solusi (kontradiksi 10 = 12)' },
    ],
    maxRawScore: 3,
    correctFeedback: 'Sempurna! Ketiga jenis SPLTV berhasil kamu klasifikasikan dengan tepat.',
    wrongFeedback: 'Perhatikan rasio koefisien dan konstanta antarpersamaan untuk membedakan berimpit vs sejajar.',
    solutionSteps: [
      'P1: (1)-(2) -> 2y = 4 -> y = 2; (1)-(3) -> 2z = 6 -> z = 3 -> x = 1 (Tunggal).',
      'P2: Ketiga persamaan adalah kelipatan identik (Banyak solusi).',
      'P3: 2×Pers(1) menghasilkan 10 ≠ 12 pada Pers(2) (Tidak ada solusi).',
    ],
  },
  {
    id: 'S22',
    numberLabel: 'S22',
    iktp: '1.1.2',
    type: 'menjodohkan',
    cognitiveLevel: 'C4',
    difficulty: 'Mudah',
    indicator: 'Menjodohkan pernyataan verbal harga buah ke bentuk persamaan linear.',
    stem: 'Misalkan x = harga 1 kg apel, y = harga 1 kg jeruk, dan z = harga 1 kg mangga (dalam rupiah). Jodohkan kalimat berikut dengan persamaannya.',
    matchingPairs: [
      {
        id: 'p1',
        prompt: 'Harga 2 kg apel, 1 kg jeruk, dan 3 kg mangga adalah Rp145.000',
        correctMatchId: 'm_total',
      },
      {
        id: 'p2',
        prompt: 'Harga 1 kg apel sama dengan harga 2 kg jeruk',
        correctMatchId: 'm_relasi',
      },
      {
        id: 'p3',
        prompt: 'Harga 1 kg mangga lebih mahal Rp5.000 daripada 1 kg jeruk',
        correctMatchId: 'm_selisih',
      },
    ],
    matchingOptions: [
      { id: 'm_total', label: '2x + y + 3z = 145.000' },
      { id: 'm_relasi', label: 'x - 2y = 0' },
      { id: 'm_selisih', label: 'z - y = 5.000' },
    ],
    maxRawScore: 3,
    correctFeedback: 'Bagus sekali! Semua translasi verbal-aljabar sudah akurat.',
    wrongFeedback: 'Cek kembali posisi x, y, z serta tanda persamaan pada kalimat selisih ("mangga lebih mahal").',
    solutionSteps: [
      '2 apel + 1 jeruk + 3 mangga -> 2x + y + 3z = 145.000.',
      'x = 2y setara dengan x - 2y = 0.',
      'z = y + 5.000 setara dengan z - y = 5.000.',
    ],
  },
  {
    id: 'S23',
    numberLabel: 'S23',
    iktp: '1.2.1',
    type: 'menjodohkan',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menjodohkan pertidaksamaan linear dengan ciri garis batas dan hasil uji (0, 0).',
    stem: 'Pasangkan setiap pertidaksamaan linear berikut dengan sifat daerah penyelesaiannya.',
    matchingPairs: [
      { id: 'p1', prompt: '2x + y ≤ 4', correctMatchId: 'm_utuh_ya' },
      { id: 'p2', prompt: 'x + 3y > 6', correctMatchId: 'm_putus_tidak' },
      { id: 'p3', prompt: 'x - y < 2', correctMatchId: 'm_putus_ya' },
    ],
    matchingOptions: [
      { id: 'm_utuh_ya', label: 'Garis batas utuh, daerah memuat (0, 0)' },
      { id: 'm_putus_tidak', label: 'Garis batas putus-putus, daerah TIDAK memuat (0, 0)' },
      { id: 'm_putus_ya', label: 'Garis batas putus-putus, daerah memuat (0, 0)' },
    ],
    maxRawScore: 3,
    correctFeedback: 'Tepat! Kamu memahami jenis garis batas sekaligus arah uji titik (0, 0).',
    wrongFeedback: 'Substitusi (0, 0) ke setiap pertidaksamaan untuk mengecek apakah hasilnya benar atau salah.',
    solutionSteps: [
      '2x + y ≤ 4: tanda ≤ (utuh), 0 ≤ 4 (benar -> memuat (0,0)).',
      'x + 3y > 6: tanda > (putus-putus), 0 > 6 (salah -> tidak memuat (0,0)).',
      'x - y < 2: tanda < (putus-putus), 0 < 2 (benar -> memuat (0,0)).',
    ],
  },

  // === 2 ISIAN SINGKAT (S24-S25) ===
  {
    id: 'S24',
    numberLabel: 'S24',
    iktp: '1.1.2',
    type: 'isian_singkat',
    cognitiveLevel: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menyelesaikan masalah kontekstual harga paket kantin dengan isian nilai numerik.',
    stem: 'Di kantin sekolah dijual 3 paket sarapan:\n• Paket 1 (1 roti, 1 susu, 1 risol) = Rp13.000\n• Paket 2 (2 roti, 1 susu, 1 risol) = Rp18.000\n• Paket 3 (1 roti, 2 susu, 1 risol) = Rp17.000\nBerapakah harga 1 risol? (Ketik angka rupiah saja, contoh: 3500)',
    acceptedShortAnswers: ['4000', '4.000', 'rp4000', 'rp 4000', 'rp4.000', 'rp 4.000'],
    shortAnswerPlaceholder: 'Contoh: 4000',
    maxRawScore: 3,
    correctFeedback: 'Benar! Roti = Rp5.000, susu = Rp4.000, sehingga harga 1 risol = 13.000 - 5.000 - 4.000 = Rp4.000.',
    wrongFeedback: 'Bandingkan selisih Paket 2 - Paket 1 untuk mendapat harga 1 roti, dan Paket 3 - Paket 1 untuk harga 1 susu.',
    solutionSteps: [
      'Paket 2 - Paket 1: (2r + s + g) - (r + s + g) = 18.000 - 13.000 -> r = 5.000.',
      'Paket 3 - Paket 1: (r + 2s + g) - (r + s + g) = 17.000 - 13.000 -> s = 4.000.',
      'Substitusi ke Paket 1: 5.000 + 4.000 + g = 13.000 -> g = 4.000.',
    ],
  },
  {
    id: 'S25',
    numberLabel: 'S25',
    iktp: '1.2.1',
    type: 'isian_singkat',
    cognitiveLevel: 'C5',
    difficulty: 'Sulit',
    indicator: 'Menentukan nilai koordinat batas bilangan bulat pada DHP SPtLDV.',
    stem: 'Tentukan nilai bilangan bulat k TERBESAR agar titik (k, 2) masih berada di dalam daerah penyelesaian sistem:\n2x + y ≤ 12\nx - y > 1\nx ≥ 0, y ≥ 0\n(Ketik satu angka bulat saja)',
    acceptedShortAnswers: ['5', 'k=5', 'k = 5'],
    shortAnswerPlaceholder: 'Ketik angka bulat',
    maxRawScore: 3,
    correctFeedback: 'Cerdas! Substitusi y = 2 menghasilkan 2k + 2 ≤ 12 (k ≤ 5) dan k - 2 > 1 (k > 3). Bilangan bulat terbesar yang memenuhi 3 < k ≤ 5 adalah 5.',
    wrongFeedback: 'Substitusikan x = k dan y = 2 ke kedua pertidaksamaan, lalu cari irisan rentang nilai k.',
    solutionSteps: [
      'Substitusi (k, 2) ke 2x + y ≤ 12 -> 2k + 2 ≤ 12 -> k ≤ 5.',
      'Substitusi (k, 2) ke x - y > 1 -> k - 2 > 1 -> k > 3.',
      'Bilangan bulat dalam 3 < k ≤ 5 adalah 4 dan 5. Nilai terbesar adalah 5.',
    ],
  },

  // === 2 URAIAN DENGAN RUBRIK ANALITIK (S26-S27) ===
  {
    id: 'S26',
    numberLabel: 'S26',
    iktp: '1.1.1',
    type: 'uraian',
    cognitiveLevel: 'C5',
    difficulty: 'Sulit',
    indicator: 'Menyelesaikan SPLTV lengkap beserta langkah eliminasi-substitusi dan verifikasi.',
    stem: 'Selesaikan SPLTV berikut secara runtut menggunakan metode eliminasi-substitusi, lalu hitung nilai 2x + 3y - z:\n(1) x + y + z = 10\n(2) 2x - y + z = 9\n(3) x + 3y - 2z = -1',
    expectedKeywords: ['3', '2', '5', '7'],
    modelAnswer:
      'Langkah 1 (Eliminasi y): (1)+(2) -> 3x + 2z = 19. Lalu 3×(2)+(3) -> 7x + z = 26 -> z = 26 - 7x.\nLangkah 2 (Substitusi): 3x + 2(26 - 7x) = 19 -> -11x = -33 -> x = 3.\nLangkah 3 (Substitusi balik): z = 26 - 21 = 5; y = 10 - 3 - 5 = 2.\nSolusi: (3, 2, 5). Nilai 2x + 3y - z = 2(3) + 3(2) - 5 = 7.',
    rubric: [
      {
        criterion: 'Langkah eliminasi variabel yang sama pada 2 pasangan persamaan',
        maxPoints: 2,
        descriptor: '2 poin jika mereduksi menjadi SPLDV dua variabel dengan benar; 1 poin jika ada salah tanda.',
      },
      {
        criterion: 'Menemukan nilai tepat x = 3, y = 2, dan z = 5',
        maxPoints: 3,
        descriptor: '1 poin untuk masing-masing variabel x, y, z yang tepat.',
      },
      {
        criterion: 'Menghitung nilai akhir 2x + 3y - z = 7',
        maxPoints: 1,
        descriptor: '1 poin jika hasil substitusi akhir tepat bernilai 7.',
      },
    ],
    maxRawScore: 6,
    correctFeedback: 'Jawaban uraian memuat kata kunci solusi lengkap (x=3, y=2, z=5, dan nilai akhir 7). Cek kesesuaian langkahmu dengan rubrik analitik.',
    wrongFeedback: 'Bandingkan langkahmu dengan kunci penyelesaian dan periksa kembali nilai x = 3, y = 2, z = 5, serta 2x + 3y - z = 7.',
    solutionSteps: [
      'Eliminasi y dari (1) dan (2): jumlahkan -> 3x + 2z = 19.',
      'Eliminasi y dari (2) dan (3): 3×(2) + (3) -> (6x - 3y + 3z) + (x + 3y - 2z) = 27 - 1 -> 7x + z = 26.',
      'Substitusi z = 26 - 7x ke 3x + 2z = 19 -> -11x + 52 = 19 -> x = 3.',
      'Diperoleh z = 5, y = 2, dan 2(3) + 3(2) - 5 = 7.',
    ],
  },
  {
    id: 'S27',
    numberLabel: 'S27',
    iktp: '1.2.2',
    type: 'uraian',
    cognitiveLevel: 'C6',
    difficulty: 'Sulit',
    indicator: 'Merancang model SPtLDV produksi bazar sekolah dan memverifikasi kombinasi layak.',
    stem: 'Untuk bazar sekolah, siswa membuat gantungan kunci tipe A (x) dan tipe B (y). Tipe A butuh biaya Rp4.000/buah dan waktu 10 menit/buah. Tipe B butuh biaya Rp6.000/buah dan waktu 20 menit/buah. Modal maksimal Rp120.000, waktu kerja paling banyak 400 menit, dan harus membuat lebih dari 4 buah tipe A.\na) Tuliskan model SPtLDV lengkap dengan syarat non-negatif.\nb) Rancang 1 kombinasi produksi (x, y) yang layak beserta bukti perhitungannya!',
    expectedKeywords: ['4000', '6000', '120', '400', 'x > 4'],
    modelAnswer:
      'a) Model SPtLDV:\n• Biaya: 4.000x + 6.000y ≤ 120.000 (atau 2x + 3y ≤ 60)\n• Waktu: 10x + 20y ≤ 400 (atau x + 2y ≤ 40)\n• Target tipe A: x > 4\n• Syarat non-negatif: y ≥ 0 (dan x, y bilangan cacah)\nb) Contoh kombinasi layak: (x, y) = (10, 10).\nUji: biaya 4.000(10)+6.000(10) = Rp100.000 ≤ Rp120.000; waktu 10(10)+20(10) = 300 ≤ 400 menit; dan x = 10 > 4.',
    rubric: [
      {
        criterion: 'Ketepatan kendala biaya dan waktu dengan tanda ≤',
        maxPoints: 2,
        descriptor: '1 poin untuk 4.000x + 6.000y ≤ 120.000 (atau 2x + 3y ≤ 60), 1 poin untuk 10x + 20y ≤ 400 (atau x + 2y ≤ 40).',
      },
      {
        criterion: 'Ketepatan kendala ketat x > 4 dan non-negatif y ≥ 0',
        maxPoints: 2,
        descriptor: '1 poin untuk x > 4 (bukan ≥), 1 poin untuk y ≥ 0.',
      },
      {
        criterion: 'Perancangan dan uji kombinasi (x, y) bilangan cacah yang layak',
        maxPoints: 2,
        descriptor: '2 poin jika memilih pasangan (x,y) valid serta membuktikan ketiga kendala terpenuhi.',
      },
    ],
    maxRawScore: 6,
    correctFeedback: 'Uraianmu mencakup unsur utama pemodelan dan kombinasi layak. Tinjau rubrik 3 kriteria untuk melihat rincian poin.',
    wrongFeedback: 'Pastikan uraianmu menuliskan pertidaksamaan biaya (≤), waktu (≤), syarat x > 4, y ≥ 0, serta satu contoh (x, y) yang diuji.',
    solutionSteps: [
      'Definisikan x = banyak tipe A, y = banyak tipe B.',
      'Kendala biaya: 4.000x + 6.000y ≤ 120.000 -> 2x + 3y ≤ 60.',
      'Kendala waktu: 10x + 20y ≤ 400 -> x + 2y ≤ 40.',
      'Kendala jumlah & non-negatif: x > 4 dan y ≥ 0.',
      'Pilih titik layak mis. (10, 10) atau (12, 10) dan buktikan ke semua kendala.',
    ],
  },
];

export function scoreQuizQuestion(
  q: QuizQuestion,
  userAnswer: unknown,
  essaySelfScore?: number
): { earned: number; isCorrect: boolean } {
  if (q.type === 'pg_tunggal') {
    const ok = userAnswer === q.correctOptionId;
    return { earned: ok ? q.maxRawScore : 0, isCorrect: ok };
  }
  if (q.type === 'benar_salah') {
    const ok = userAnswer === q.correctBool;
    return { earned: ok ? q.maxRawScore : 0, isCorrect: ok };
  }
  if (q.type === 'pg_kompleks') {
    const selected = Array.isArray(userAnswer) ? (userAnswer as string[]) : [];
    const expected = q.correctOptionIds ?? [];
    let score = 0;
    for (const id of selected) {
      if (expected.includes(id)) score += 1;
      else score -= 1;
    }
    const exactMatch =
      selected.length === expected.length && expected.every((id) => selected.includes(id));
    if (exactMatch) {
      return { earned: q.maxRawScore, isCorrect: true };
    }
    // Partial scoring capped below maxRawScore unless exact match
    const clamped = Math.max(0, Math.min(q.maxRawScore - 1, score));
    return { earned: clamped, isCorrect: false };
  }
  if (q.type === 'menjodohkan') {
    const map = (userAnswer && typeof userAnswer === 'object' ? userAnswer : {}) as Record<
      string,
      string
    >;
    const pairs = q.matchingPairs ?? [];
    let count = 0;
    for (const p of pairs) {
      if (map[p.id] === p.correctMatchId) count += 1;
    }
    return { earned: count, isCorrect: count === pairs.length };
  }
  if (q.type === 'isian_singkat') {
    const norm = String(userAnswer ?? '')
      .trim()
      .toLowerCase();
    const ok = (q.acceptedShortAnswers ?? []).some((ans) => ans.toLowerCase() === norm);
    return { earned: ok ? q.maxRawScore : 0, isCorrect: ok };
  }
  if (q.type === 'uraian') {
    if (typeof essaySelfScore === 'number') {
      const clamped = Math.max(0, Math.min(q.maxRawScore, essaySelfScore));
      return { earned: clamped, isCorrect: clamped >= q.maxRawScore * 0.75 };
    }
    // Automated heuristic preview before optional rubric self-calibration
    const txt = String(userAnswer ?? '').toLowerCase();
    const keys = q.expectedKeywords ?? [];
    if (!txt.trim()) return { earned: 0, isCorrect: false };
    const matched = keys.filter((k) => txt.includes(k.toLowerCase())).length;
    const ratio = keys.length > 0 ? matched / keys.length : 0;
    const est = Math.round(ratio * q.maxRawScore);
    return { earned: est, isCorrect: est >= q.maxRawScore * 0.75 };
  }
  return { earned: 0, isCorrect: false };
}
