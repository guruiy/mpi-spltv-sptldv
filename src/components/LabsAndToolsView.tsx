import React, { useEffect, useMemo, useState } from 'react';
import {
  Code2,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sliders,
  Terminal,
  Video,
} from 'lucide-react';

type LabTab = 'grafik' | 'spltv' | 'flowchart' | 'video' | 'kode';
type IneqOp = '<=' | '<' | '>=' | '>';

interface InequalityRow {
  id: string;
  a: number;
  b: number;
  op: IneqOp;
  c: number;
  color: string;
  enabled: boolean;
}

const INEQ_PRESETS: {
  label: string;
  nonNeg: boolean;
  rows: InequalityRow[];
  testPoint: { x: number; y: number };
}[] = [
  {
    label: 'Eksplorasi 4.2 (Menimbang Buah)',
    nonNeg: true,
    testPoint: { x: 2, y: 1 },
    rows: [
      { id: '1', a: 2, b: 5, op: '<', c: 10, color: '#0d9488', enabled: true },
      { id: '2', a: 6, b: 2, op: '>', c: 10, color: '#d97706', enabled: true },
      { id: '3', a: 1, b: 1, op: '<=', c: 6, color: '#0284c7', enabled: false },
    ],
  },
  {
    label: 'Uji Kompetensi {3x+y<10, x-2y≥5}',
    nonNeg: false,
    testPoint: { x: 3, y: -1 },
    rows: [
      { id: '1', a: 3, b: 1, op: '<', c: 10, color: '#0d9488', enabled: true },
      { id: '2', a: 1, b: -2, op: '>=', c: 5, color: '#d97706', enabled: true },
      { id: '3', a: 1, b: 0, op: '>=', c: 0, color: '#0284c7', enabled: false },
    ],
  },
  {
    label: 'Eksplorasi 4.3 (Lomba 17-an: x>13, x+2y≤25)',
    nonNeg: true,
    testPoint: { x: 15, y: 5 },
    rows: [
      { id: '1', a: 1, b: 2, op: '<=', c: 25, color: '#0d9488', enabled: true },
      { id: '2', a: 1, b: 0, op: '>', c: 13, color: '#d97706', enabled: true },
      { id: '3', a: 0, b: 1, op: '>=', c: 1, color: '#0284c7', enabled: true },
    ],
  },
];

function evalIneq(a: number, b: number, op: IneqOp, c: number, x: number, y: number): boolean {
  const lhs = a * x + b * y;
  const eps = 1e-6;
  if (op === '<=') return lhs <= c + eps;
  if (op === '<') return lhs < c - eps;
  if (op === '>=') return lhs >= c - eps;
  return lhs > c + eps;
}

function lineEndpoints(a: number, b: number, c: number, min: number, max: number) {
  const pts: { x: number; y: number }[] = [];
  if (Math.abs(b) > 1e-9) {
    const yAtMin = (c - a * min) / b;
    const yAtMax = (c - a * max) / b;
    if (yAtMin >= min - 1 && yAtMin <= max + 1) pts.push({ x: min, y: yAtMin });
    if (yAtMax >= min - 1 && yAtMax <= max + 1) pts.push({ x: max, y: yAtMax });
  }
  if (Math.abs(a) > 1e-9) {
    const xAtMin = (c - b * min) / a;
    const xAtMax = (c - b * max) / a;
    if (xAtMin >= min - 1 && xAtMin <= max + 1) pts.push({ x: xAtMin, y: min });
    if (xAtMax >= min - 1 && xAtMax <= max + 1) pts.push({ x: xAtMax, y: max });
  }
  if (pts.length < 2) return null;
  // pick two furthest points
  let best = [pts[0], pts[1]];
  let maxD = 0;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (d > maxD) {
        maxD = d;
        best = [pts[i], pts[j]];
      }
    }
  }
  return best;
}

const SPLTV_PRESETS = [
  {
    name: 'Eksplorasi 4.1: Menimbang Bola',
    eqs: [
      [2, 1, 3, 2500],
      [1, 2, 2, 2050],
      [2, 0, 1, 1550],
    ],
  },
  {
    name: 'Latihan 4.1: Tongkat Asep (k, h, b)',
    eqs: [
      [3, 2, 1, 455],
      [1, 3, 2, 545],
      [2, 0, -1, 0],
    ],
  },
  {
    name: 'Kasus Tanpa Solusi (Beras Pak Musa)',
    eqs: [
      [2, 2, 1, 50000],
      [4, 2, 3, 91000],
      [4, 4, 2, 95000],
    ],
  },
  {
    name: 'Kasus Banyak Solusi (Minuman Bonar)',
    eqs: [
      [3, 2, 3, 4700],
      [3, 1, 2, 3300],
      [0, 2, 2, 2800],
    ],
  },
];

function solve3x3(eqs: number[][]) {
  const [[a1, b1, c1, d1], [a2, b2, c2, d2], [a3, b3, c3, d3]] = eqs;
  const det =
    a1 * (b2 * c3 - b3 * c2) -
    b1 * (a2 * c3 - a3 * c2) +
    c1 * (a2 * b3 - a3 * b2);

  // Step 1: eliminate y between eq1 & eq2 -> e1: A*x + C*z = D
  const A1 = a1 * b2 - a2 * b1;
  const C1 = c1 * b2 - c2 * b1;
  const D1 = d1 * b2 - d2 * b1;

  // Step 2: eliminate y between eq2 & eq3 -> e2: A*x + C*z = D
  const A2 = a2 * b3 - a3 * b2;
  const C2 = c2 * b3 - c3 * b2;
  const D2 = d2 * b3 - d3 * b2;

  if (Math.abs(det) > 1e-7) {
    const dx =
      d1 * (b2 * c3 - b3 * c2) -
      b1 * (d2 * c3 - d3 * c2) +
      c1 * (d2 * b3 - d3 * b2);
    const dy =
      a1 * (d2 * c3 - d3 * c2) -
      d1 * (a2 * c3 - a3 * c2) +
      c1 * (a2 * d3 - a3 * d2);
    const dz =
      a1 * (b2 * d3 - b3 * d2) -
      b1 * (a2 * d3 - a3 * d2) +
      d1 * (a2 * b3 - a3 * b2);
    return {
      status: 'unique' as const,
      det,
      x: dx / det,
      y: dy / det,
      z: dz / det,
      reduced1: { A: A1, C: C1, D: D1 },
      reduced2: { A: A2, C: C2, D: D2 },
    };
  }

  // Check consistency when det == 0 using rank/cross-check on reduced or scaled eqs
  const ratiosConsistent = (r1: number[], r2: number[]) => {
    const scale = r1.find((v) => Math.abs(v) > 1e-7);
    if (!scale) return true;
    const idx = r1.findIndex((v) => Math.abs(v) > 1e-7);
    if (Math.abs(r2[idx]) < 1e-7) return false;
    const factor = r2[idx] / r1[idx];
    return Math.abs(r1[0] * factor - r2[0]) < 1e-5 &&
      Math.abs(r1[1] * factor - r2[1]) < 1e-5 &&
      Math.abs(r1[2] * factor - r2[2]) < 1e-5 &&
      Math.abs(r1[3] * factor - r2[3]) > 1e-4;
  };

  // Gaussian elimination check for inconsistency vs infinite solutions
  const mat = eqs.map((r) => [...r]);
  let rankCoeff = 0;
  let rankAug = 0;
  let row = 0;
  for (let col = 0; col < 3 && row < 3; col++) {
    let piv = row;
    for (let r = row + 1; r < 3; r++) {
      if (Math.abs(mat[r][col]) > Math.abs(mat[piv][col])) piv = r;
    }
    if (Math.abs(mat[piv][col]) < 1e-7) continue;
    [mat[row], mat[piv]] = [mat[piv], mat[row]];
    for (let r = row + 1; r < 3; r++) {
      const f = mat[r][col] / mat[row][col];
      for (let k = col; k < 4; k++) mat[r][k] -= f * mat[row][k];
    }
    row++;
  }
  for (let r = 0; r < 3; r++) {
    const hasCoeff = Math.abs(mat[r][0]) > 1e-6 || Math.abs(mat[r][1]) > 1e-6 || Math.abs(mat[r][2]) > 1e-6;
    const hasAug = hasCoeff || Math.abs(mat[r][3]) > 1e-5;
    if (hasCoeff) rankCoeff++;
    if (hasAug) rankAug++;
  }

  void ratiosConsistent;
  return {
    status: rankAug > rankCoeff ? ('none' as const) : ('infinite' as const),
    det,
    reduced1: { A: A1, C: C1, D: D1 },
    reduced2: { A: A2, C: C2, D: D2 },
  };
}

const FLOWCHART_NODES: Record<
  string,
  { title: string; question: string; detail: string; choices: { label: string; next: string }[] }
> = {
  start: {
    title: 'Identifikasi Masalah Linear',
    question: 'Apakah seluruh variabel berpangkat 1 dan tidak saling dikalikan (mis. bukan x² atau 1/z)?',
    detail: 'Ciri sistem linear adalah seluruh suku variabel berderajat tepat satu.',
    choices: [
      { label: 'Ya, seluruh variabel berpangkat 1', next: 'sign' },
      { label: 'Tidak, ada pangkat kuadrat atau pecahan 1/x', next: 'nonlinear' },
    ],
  },
  nonlinear: {
    title: 'Bukan Sistem Linear',
    question: 'Sistem tersebut bukan SPLTV maupun SPtLDV.',
    detail: 'Contoh pada Latihan 4.1: x² + y² + z² = 8 atau 2/x + y = 5 bukan sistem linear.',
    choices: [{ label: 'Kembali ke Awal', next: 'start' }],
  },
  sign: {
    title: 'Jenis Relasi Matematika',
    question: 'Tanda hubung apa yang digunakan pada kendala masalah?',
    detail: 'Persamaan menghasilkan titik/garis potong, sedangkan ketidaksamaan menghasilkan daerah (DHP).',
    choices: [
      { label: 'Tanda sama dengan (=) dengan 3 variabel', next: 'spltv_step' },
      { label: 'Tanda ketidaksamaan (<, ≤, >, ≥) dengan 2 variabel', next: 'sptldv_line' },
    ],
  },
  spltv_step: {
    title: 'Strategi Eliminasi SPLTV',
    question: 'Pilih 1 variabel target (mis. y) lalu eliminasi pada DUA pasangan persamaan berbeda.',
    detail: 'Pastikan variabel yang dieliminasi SAMA agar terbentuk SPLDV 2 variabel.',
    choices: [
      { label: 'Muncul pernyataan 0 = k (k ≠ 0)', next: 'spltv_none' },
      { label: 'Muncul identitas 0 = 0', next: 'spltv_inf' },
      { label: 'Diperoleh satu nilai x, y, z unik', next: 'spltv_uniq' },
    ],
  },
  spltv_none: {
    title: 'Tidak Memiliki Solusi',
    question: 'Bidang sejajar atau data soal bertentangan (contoh: Beras Pak Musa).',
    detail: 'Tidak ada tripel (x, y, z) yang memenuhi semua persamaan sekaligus.',
    choices: [{ label: 'Ulangi Alur', next: 'start' }],
  },
  spltv_inf: {
    title: 'Tak Hingga Banyak Solusi',
    question: 'Terdapat persamaan berimpit/bergantung linear (contoh: Minuman Bonar).',
    detail: 'Solusi berbentuk garis/bidang sehingga tidak menghasilkan harga satuan tunggal.',
    choices: [{ label: 'Ulangi Alur', next: 'start' }],
  },
  spltv_uniq: {
    title: 'Solusi Tunggal (x, y, z)',
    question: 'Uji kembali (x, y, z) ke seluruh 3 persamaan dan cek satuan kontekstualnya.',
    detail: 'Langkah verifikasi mencegah salah hitung tanda negatif saat substitusi balik.',
    choices: [{ label: 'Selesai · Mulai Lagi', next: 'start' }],
  },
  sptldv_line: {
    title: 'Menentukan Jenis Garis Batas SPtLDV',
    question: 'Apakah pertidaksamaan memuat tanda sama dengan (≤ atau ≥)?',
    detail: 'Garis batas menentukan apakah titik tepat di garis ikut menjadi solusi.',
    choices: [
      { label: 'Ya (≤ atau ≥) -> Garis UTUH', next: 'sptldv_test' },
      { label: 'Tidak (< atau >) -> Garis PUTUS-PUTUS', next: 'sptldv_test' },
    ],
  },
  sptldv_test: {
    title: 'Uji Titik & Irisan DHP',
    question: 'Pilih titik di luar garis (umumnya (0, 0) jika garis tidak lewat asal), lalu cek semua pertidaksamaan.',
    detail:
      'Jika uji titik bernilai BENAR, arsir sisi yang memuat titik tersebut. DHP akhir adalah IRISAN semua arsiran (+ kuadran I bila x ≥ 0, y ≥ 0).',
    choices: [{ label: 'Selesai · Mulai Lagi', next: 'start' }],
  },
};

const VIDEO_LESSONS = [
  {
    id: 'vid_spltv',
    title: 'Video Animasi 1: Strategi Reduksi SPLTV (3 Variabel → 2 Variabel)',
    durationLabel: '4 Adegan · Offline Ready',
    scenes: [
      {
        heading: 'Adegan 1: Mengenal Masalah 3 Variabel',
        narration:
          'Pada Eksplorasi 4.1, ada 3 jenis bola: basket (x), sepak bola (y), dan voli (z). Persamaan (3) yaitu 2x + z = 1.550 sudah tidak punya variabel y!',
        formula: '(1) 2x+y+3z=2500 | (2) x+2y+2z=2050 | (3) 2x+z=1550',
        visualType: 'spltv_1',
      },
      {
        heading: 'Adegan 2: Menyeragamkan Koefisien y',
        narration:
          'Agar y hilang dari (1) dan (2), kalikan (1) dengan 2 sehingga koefisien y menjadi 2y, sama dengan persamaan (2).',
        formula: '2×(1): 4x + 2y + 6z = 5.000  |  (2): x + 2y + 2z = 2.050',
        visualType: 'spltv_2',
      },
      {
        heading: 'Adegan 3: Eliminasi Menjadi SPLDV',
        narration:
          'Kurangkan kedua persamaan: 2y - 2y = 0, menyisakan persamaan (4) yaitu 3x + 4z = 2.950 yang kini berpasangan dengan (3) 2x + z = 1.550!',
        formula: '(4) 3x + 4z = 2.950  dan  (3) 2x + z = 1.550  ->  5x = 3.250 -> x = 650',
        visualType: 'spltv_3',
      },
      {
        heading: 'Adegan 4: Substitusi Balik & Verifikasi',
        narration:
          'Masukkan x = 650 ke (3) memperoleh z = 250, lalu ke (1) memperoleh y = 450. Selalu cek ulang: 650 + 2(450) + 2(250) = 2.050!',
        formula: 'Solusi Tunggal: Basket = 650 g, Sepak Bola = 450 g, Voli = 250 g',
        visualType: 'spltv_4',
      },
    ],
  },
  {
    id: 'vid_sptldv',
    title: 'Video Animasi 2: Menggambar DHP SPtLDV (Utuh vs Putus & Uji Titik)',
    durationLabel: '4 Adegan · Offline Ready',
    scenes: [
      {
        heading: 'Adegan 1: Mengubah Pertidaksamaan Menjadi Garis Batas',
        narration:
          'Untuk 2x + 5y < 10, ubah tanda ke "=" dulu: saat y = 0 -> x = 5; saat x = 0 -> y = 2. Hubungkan (5, 0) dan (0, 2).',
        formula: '2x + 5y = 10 melalui (5, 0) dan (0, 2)',
        visualType: 'dhp_1',
      },
      {
        heading: 'Adegan 2: Memilih Garis Utuh atau Putus-putus',
        narration:
          'Karena tandanya "<" (tanpa sama dengan), garis batas digambar PUTUS-PUTUS. Titik tepat di garis bukan anggota solusi.',
        formula: '< / > -> Putus-putus  |  ≤ / ≥ -> Garis Utuh',
        visualType: 'dhp_2',
      },
      {
        heading: 'Adegan 3: Melakukan Uji Titik (0, 0)',
        narration:
          'Substitusi (0, 0) ke 2x + 5y < 10 menghasilkan 0 < 10 (BENAR), sehingga sisi bawah menuju (0, 0) merupakan daerah solusi pertama.',
        formula: 'Uji (0, 0): 2(0) + 5(0) = 0 < 10 (BENAR)',
        visualType: 'dhp_3',
      },
      {
        heading: 'Adegan 4: Menentukan Irisan DHP',
        narration:
          'Gabungkan dengan syarat kedua 6x + 2y > 10 (garis putus-putus, uji (0,0) salah) serta x ≥ 0, y ≥ 0. Irisannya adalah DHP gabungan!',
        formula: 'Titik (2, 1): 2(2)+5(1)=9 < 10 dan 6(2)+2(1)=14 > 10 (Masuk DHP!)',
        visualType: 'dhp_4',
      },
    ],
  },
];

const CODE_TEMPLATES: Record<string, { label: string; code: string }> = {
  spltv_cramer: {
    label: 'Solver SPLTV 3×3 (Aturan Cramer / Determinan)',
    code: `// Ubah koefisien persamaan [a, b, c, d] untuk ax + by + cz = d
const p1 = [2, 1, 3, 2500];
const p2 = [1, 2, 2, 2050];
const p3 = [2, 0, 1, 1550];

function det3(m) {
  return (
    m[0][0] * (m[1][1]*m[2][2] - m[1][2]*m[2][1]) -
    m[0][1] * (m[1][0]*m[2][2] - m[1][2]*m[2][0]) +
    m[0][2] * (m[1][0]*m[2][1] - m[1][1]*m[2][0])
  );
}

const A = [p1.slice(0,3), p2.slice(0,3), p3.slice(0,3)];
const D = det3(A);
log("Determinan utama D = " + D);

if (D !== 0) {
  const Dx = det3([[p1[3],p1[1],p1[2]], [p2[3],p2[1],p2[2]], [p3[3],p3[1],p3[2]]]);
  const Dy = det3([[p1[0],p1[3],p1[2]], [p2[0],p2[3],p2[2]], [p3[0],p3[3],p3[2]]]);
  const Dz = det3([[p1[0],p1[1],p1[3]], [p2[0],p2[1],p2[3]], [p3[0],p3[1],p3[3]]]);
  log("Solusi tunggal:");
  log("x = " + (Dx / D));
  log("y = " + (Dy / D));
  log("z = " + (Dz / D));
} else {
  log("D = 0: Sistem memiliki tak hingga solusi atau tidak memiliki solusi!");
}`,
  },
  sptldv_bus: {
    label: 'Simulasi Kelayakan & Biaya Sewa Bus (SPtLDV)',
    code: `// Kasus Sewa Bus Studi Lapangan: 180 peserta, anggaran Rp11.000.000
// x = jumlah bus besar (kapasitas 50, sewa Rp2.520.000)
// y = jumlah bus kecil (kapasitas 18, sewa Rp1.600.000)

log("Kombinasi layak yang memenuhi 50x + 18y >= 180 dan biaya <= 11 jt:");
let bestCombo = null;
let minCost = Infinity;

for (let x = 0; x <= 6; x++) {
  for (let y = 0; y <= 10; y++) {
    const kapasitas = 50 * x + 18 * y;
    const biayaJuta = 2.52 * x + 1.6 * y;
    if (kapasitas >= 180 && biayaJuta <= 11) {
      log("x=" + x + ", y=" + y + " -> kapasitas " + kapasitas + " orang, biaya Rp" + biayaJuta.toFixed(2) + " jt");
      if (biayaJuta < minCost) {
        minCost = biayaJuta;
        bestCombo = { x, y, kapasitas, biayaJuta };
      }
    }
  }
}

if (bestCombo) {
  log("\\nKombinasi paling hemat: " + bestCombo.x + " bus besar + " + bestCombo.y + " bus kecil (Rp" + bestCombo.biayaJuta.toFixed(2) + " jt)");
}`,
  },
};

export const LabsAndToolsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('grafik');

  // === Tab 1: SPtLDV Graph Lab State ===
  const [ineqs, setIneqs] = useState<InequalityRow[]>(INEQ_PRESETS[0].rows);
  const [nonNegativeOnly, setNonNegativeOnly] = useState<boolean>(INEQ_PRESETS[0].nonNeg);
  const [testPoint, setTestPoint] = useState<{ x: number; y: number }>(INEQ_PRESETS[0].testPoint);
  const [axisMax, setAxisMax] = useState<number>(10);

  const activeIneqs = useMemo(() => ineqs.filter((r) => r.enabled), [ineqs]);

  // Compute grid feasibility cells across [-2..axisMax] or [0..axisMax]
  const axisMin = nonNegativeOnly ? -1 : -3;
  const gridRange = axisMax - axisMin;

  const shadedCells = useMemo(() => {
    const cells: { x: number; y: number }[] = [];
    const step = gridRange / 44;
    for (let gx = axisMin + step / 2; gx < axisMax; gx += step) {
      for (let gy = axisMin + step / 2; gy < axisMax; gy += step) {
        if (nonNegativeOnly && (gx < 0 || gy < 0)) continue;
        const ok = activeIneqs.every((r) => evalIneq(r.a, r.b, r.op, r.c, gx, gy));
        if (ok) cells.push({ x: gx, y: gy });
      }
    }
    return { cells, step };
  }, [activeIneqs, axisMin, axisMax, gridRange, nonNegativeOnly]);

  const testPointChecks = useMemo(() => {
    const nonNegPass = !nonNegativeOnly || (testPoint.x >= 0 && testPoint.y >= 0);
    const list = activeIneqs.map((r) => ({
      row: r,
      lhs: r.a * testPoint.x + r.b * testPoint.y,
      pass: evalIneq(r.a, r.b, r.op, r.c, testPoint.x, testPoint.y),
    }));
    const allPass = nonNegPass && list.every((i) => i.pass);
    return { nonNegPass, list, allPass };
  }, [activeIneqs, nonNegativeOnly, testPoint]);

  const svgSize = 440;
  const toSvgX = (x: number) => ((x - axisMin) / gridRange) * svgSize;
  const toSvgY = (y: number) => svgSize - ((y - axisMin) / gridRange) * svgSize;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * svgSize;
    const py = ((e.clientY - rect.top) / rect.height) * svgSize;
    const mathX = Math.round((axisMin + (px / svgSize) * gridRange) * 2) / 2;
    const mathY = Math.round((axisMin + ((svgSize - py) / svgSize) * gridRange) * 2) / 2;
    setTestPoint({ x: mathX, y: mathY });
  };

  // === Tab 2: SPLTV Step Lab State ===
  const [eqs, setEqs] = useState<number[][]>(SPLTV_PRESETS[0].eqs);
  const [spltvStep, setSpltvStep] = useState<number>(3);
  const spltvResult = useMemo(() => solve3x3(eqs), [eqs]);

  // === Tab 3: Flowchart State ===
  const [flowNodeId, setFlowNodeId] = useState<string>('start');
  const flowNode = FLOWCHART_NODES[flowNodeId] ?? FLOWCHART_NODES.start;

  // === Tab 4: Video Player State ===
  const [videoIdx, setVideoIdx] = useState<number>(0);
  const [sceneIdx, setSceneIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const currentVideo = VIDEO_LESSONS[videoIdx];
  const currentScene = currentVideo.scenes[sceneIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => {
        if (prev + 1 >= currentVideo.scenes.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentVideo.scenes.length]);

  // === Tab 5: Coding Playground State ===
  const [templateKey, setTemplateKey] = useState<'spltv_cramer' | 'sptldv_bus'>('spltv_cramer');
  const [codeText, setCodeText] = useState<string>(CODE_TEMPLATES.spltv_cramer.code);
  const [consoleOut, setConsoleOut] = useState<string[]>([
    'Klik "Jalankan Kode" untuk mengeksekusi skrip matematika di browser.',
  ]);

  const handleRunCode = () => {
    const logs: string[] = [];
    const safeLog = (...args: unknown[]) => {
      logs.push(args.map((a) => String(a)).join(' '));
    };
    try {
      const fn = new Function('log', codeText);
      fn(safeLog);
      setConsoleOut(logs.length > 0 ? logs : ['Eksekusi selesai tanpa output log().']);
    } catch (err) {
      setConsoleOut([`Error sintaks/runtime: ${err instanceof Error ? err.message : String(err)}`]);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Laboratorium Virtual & Media Interaktif
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Eksplorasi grafik SPtLDV, reduksi SPLTV, flowchart, animasi konsep offline, dan coding playground.
          </p>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {[
          { id: 'grafik' as LabTab, label: 'Simulasi Grafik SPtLDV', icon: Sliders },
          { id: 'spltv' as LabTab, label: 'Lab Eliminasi SPLTV', icon: Sliders },
          { id: 'flowchart' as LabTab, label: 'Flowchart Keputusan', icon: GitBranch },
          { id: 'video' as LabTab, label: 'Video Explainer Offline', icon: Video },
          { id: 'kode' as LabTab, label: 'Coding Playground JS', icon: Code2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition min-h-[40px] ${
                active
                  ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* === TAB 1: SPtLDV GRAPHING SANDBOX (2-Zone Layout) === */}
      {activeTab === 'grafik' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Stage: Interactive Coordinate Canvas */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Bidang Kartesius & Daerah Penyelesaian (DHP)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Klik titik mana saja di bidang grafik untuk memindahkan Titik Uji ({testPoint.x}, {testPoint.y}).
                </p>
              </div>
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  testPointChecks.allPass
                    ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-900 dark:bg-rose-950/70 dark:text-rose-300'
                }`}
              >
                {testPointChecks.allPass ? '✓ TITIK DI DALAM DHP' : '✕ TITIK DI LUAR DHP'}
              </span>
            </div>

            <div className="flex justify-center">
              <svg
                viewBox={`0 0 ${svgSize} ${svgSize}`}
                onClick={handleSvgClick}
                className="w-full max-w-[480px] cursor-crosshair rounded-xl border border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950"
                role="img"
                aria-label="Grafik interaktif sistem pertidaksamaan linear dua variabel"
              >
                {/* Grid lines */}
                {Array.from({ length: Math.floor(gridRange) + 1 }, (_, i) => axisMin + i).map((val) => {
                  const xPx = toSvgX(val);
                  const yPx = toSvgY(val);
                  const isZero = val === 0;
                  return (
                    <g key={val}>
                      <line
                        x1={xPx}
                        y1={0}
                        x2={xPx}
                        y2={svgSize}
                        stroke={isZero ? '#475569' : '#cbd5e1'}
                        strokeOpacity={isZero ? 0.9 : 0.35}
                        strokeWidth={isZero ? 2 : 1}
                      />
                      <line
                        x1={0}
                        y1={yPx}
                        x2={svgSize}
                        y2={yPx}
                        stroke={isZero ? '#475569' : '#cbd5e1'}
                        strokeOpacity={isZero ? 0.9 : 0.35}
                        strokeWidth={isZero ? 2 : 1}
                      />
                      {val !== 0 && val % 2 === 0 && (
                        <>
                          <text
                            x={xPx}
                            y={toSvgY(0) + 14}
                            textAnchor="middle"
                            className="fill-slate-500 text-[10px] font-mono"
                          >
                            {val}
                          </text>
                          <text
                            x={toSvgX(0) - 10}
                            y={yPx + 3}
                            textAnchor="end"
                            className="fill-slate-500 text-[10px] font-mono"
                          >
                            {val}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}

                {/* Shaded Feasible Region (DHP) */}
                {shadedCells.cells.map((cell, idx) => {
                  const w = (shadedCells.step / gridRange) * svgSize + 0.8;
                  return (
                    <rect
                      key={idx}
                      x={toSvgX(cell.x) - w / 2}
                      y={toSvgY(cell.y) - w / 2}
                      width={w}
                      height={w}
                      fill="#0d9488"
                      fillOpacity={0.28}
                    />
                  );
                })}

                {/* Constraint Boundary Lines */}
                {activeIneqs.map((row) => {
                  const pts = lineEndpoints(row.a, row.b, row.c, axisMin, axisMax);
                  if (!pts) return null;
                  const dashed = row.op === '<' || row.op === '>';
                  return (
                    <line
                      key={row.id}
                      x1={toSvgX(pts[0].x)}
                      y1={toSvgY(pts[0].y)}
                      x2={toSvgX(pts[1].x)}
                      y2={toSvgY(pts[1].y)}
                      stroke={row.color}
                      strokeWidth={2.75}
                      strokeDasharray={dashed ? '7 5' : undefined}
                    />
                  );
                })}

                {/* Test Point Marker */}
                <circle
                  cx={toSvgX(testPoint.x)}
                  cy={toSvgY(testPoint.y)}
                  r={7}
                  fill={testPointChecks.allPass ? '#059669' : '#e11d48'}
                  stroke="#ffffff"
                  strokeWidth={2.5}
                />
                <text
                  x={toSvgX(testPoint.x) + 10}
                  y={toSvgY(testPoint.y) - 8}
                  className="fill-slate-900 dark:fill-white text-[11px] font-mono font-bold"
                >
                  ({testPoint.x}, {testPoint.y})
                </text>
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>Garis utuh = ≤ / ≥ (termasuk solusi) · Putus-putus = &lt; / &gt;</span>
              <span>Area hijau toska = Irisan DHP</span>
            </div>
          </div>

          {/* Right Deck: Controls & Truth Table */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Preset Soal Buku Siswa
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {INEQ_PRESETS.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setIneqs(p.rows.map((r) => ({ ...r })));
                      setNonNegativeOnly(p.nonNeg);
                      setTestPoint(p.testPoint);
                      setAxisMax(idx === 2 ? 26 : 10);
                    }}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 space-y-2.5">
                {ineqs.map((row, idx) => (
                  <div
                    key={row.id}
                    className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                  >
                    <input
                      type="checkbox"
                      checked={row.enabled}
                      onChange={(e) =>
                        setIneqs((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, enabled: e.target.checked } : item
                          )
                        )
                      }
                      aria-label={`Aktifkan pertidaksamaan ${idx + 1}`}
                      className="h-4 w-4 accent-teal-700"
                    />
                    <span
                      className="inline-block h-3 w-3 rounded-sm shrink-0"
                      style={{ backgroundColor: row.color }}
                    />
                    <input
                      type="number"
                      value={row.a}
                      onChange={(e) =>
                        setIneqs((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, a: Number(e.target.value) || 0 } : item
                          )
                        )
                      }
                      aria-label={`Koefisien x baris ${idx + 1}`}
                      className="w-12 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-mono dark:border-slate-700 dark:bg-slate-900"
                    />
                    <span className="font-mono font-semibold">x +</span>
                    <input
                      type="number"
                      value={row.b}
                      onChange={(e) =>
                        setIneqs((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, b: Number(e.target.value) || 0 } : item
                          )
                        )
                      }
                      aria-label={`Koefisien y baris ${idx + 1}`}
                      className="w-12 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-mono dark:border-slate-700 dark:bg-slate-900"
                    />
                    <span className="font-mono font-semibold">y</span>
                    <select
                      value={row.op}
                      onChange={(e) =>
                        setIneqs((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, op: e.target.value as IneqOp } : item
                          )
                        )
                      }
                      aria-label={`Tanda pertidaksamaan baris ${idx + 1}`}
                      className="rounded border border-slate-300 bg-white px-1.5 py-1 font-mono font-bold dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option value="<=">≤</option>
                      <option value="<">&lt;</option>
                      <option value=">=">≥</option>
                      <option value=">">&gt;</option>
                    </select>
                    <input
                      type="number"
                      value={row.c}
                      onChange={(e) =>
                        setIneqs((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, c: Number(e.target.value) || 0 } : item
                          )
                        )
                      }
                      aria-label={`Konstanta baris ${idx + 1}`}
                      className="w-14 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-mono dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <label className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={nonNegativeOnly}
                    onChange={(e) => setNonNegativeOnly(e.target.checked)}
                    className="h-4 w-4 accent-teal-700"
                  />
                  <span>Batasi Kuadran I (x ≥ 0, y ≥ 0)</span>
                </label>

                <label className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                  <span>Skala Maks: {axisMax}</span>
                  <input
                    type="range"
                    min={8}
                    max={30}
                    step={2}
                    value={axisMax}
                    onChange={(e) => setAxisMax(Number(e.target.value))}
                    className="w-24 accent-teal-700"
                  />
                </label>
              </div>
            </div>

            {/* Test Point Inspector */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Penguji Titik ({testPoint.x}, {testPoint.y})
                </h3>
                <button
                  type="button"
                  onClick={() => setTestPoint({ x: 0, y: 0 })}
                  className="rounded-md border border-slate-300 px-2 py-1 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  Uji Titik (0, 0)
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    Koordinat x: <span className="font-mono">{testPoint.x}</span>
                  </span>
                  <input
                    type="range"
                    min={axisMin}
                    max={axisMax}
                    step={0.5}
                    value={testPoint.x}
                    onChange={(e) =>
                      setTestPoint((p) => ({ ...p, x: Number(e.target.value) }))
                    }
                    className="mt-1 w-full accent-teal-700"
                  />
                </label>
                <label className="block">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    Koordinat y: <span className="font-mono">{testPoint.y}</span>
                  </span>
                  <input
                    type="range"
                    min={axisMin}
                    max={axisMax}
                    step={0.5}
                    value={testPoint.y}
                    onChange={(e) =>
                      setTestPoint((p) => ({ ...p, y: Number(e.target.value) }))
                    }
                    className="mt-1 w-full accent-teal-700"
                  />
                </label>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs font-mono">
                {testPointChecks.list.map((chk, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center justify-between rounded-lg px-3 py-1.5 ${
                      chk.pass
                        ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                    }`}
                  >
                    <span>
                      {chk.row.a}({testPoint.x}) + {chk.row.b}({testPoint.y}) = {chk.lhs}{' '}
                      {chk.row.op} {chk.row.c}
                    </span>
                    <span className="font-sans font-bold">
                      {chk.pass ? '✓ MEMENUHI' : '✕ GAGAL'}
                    </span>
                  </li>
                ))}
                {nonNegativeOnly && (
                  <li
                    className={`flex items-center justify-between rounded-lg px-3 py-1.5 ${
                      testPointChecks.nonNegPass
                        ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                    }`}
                  >
                    <span>x ≥ 0 dan y ≥ 0</span>
                    <span className="font-sans font-bold">
                      {testPointChecks.nonNegPass ? '✓ MEMENUHI' : '✕ GAGAL'}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* === TAB 2: SPLTV STEP-BY-STEP ELIMINATION LAB === */}
      {activeTab === 'spltv' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Input Sistem Persamaan Linear 3 Variabel
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SPLTV_PRESETS.map((pr) => (
                <button
                  key={pr.name}
                  type="button"
                  onClick={() => {
                    setEqs(pr.eqs.map((r) => [...r]));
                    setSpltvStep(3);
                  }}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-medium hover:border-teal-600 dark:border-slate-700 dark:bg-slate-950"
                >
                  {pr.name}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-2.5">
              {eqs.map((row, rIdx) => (
                <div
                  key={rIdx}
                  className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                >
                  <span className="font-mono font-bold text-slate-500">({rIdx + 1})</span>
                  {['x +', 'y +', 'z ='].map((lbl, cIdx) => (
                    <React.Fragment key={cIdx}>
                      <input
                        type="number"
                        value={row[cIdx]}
                        onChange={(e) => {
                          const val = Number(e.target.value) || 0;
                          setEqs((prev) =>
                            prev.map((rw, ri) =>
                              ri === rIdx ? rw.map((v, ci) => (ci === cIdx ? val : v)) : rw
                            )
                          );
                        }}
                        aria-label={`Persamaan ${rIdx + 1} kolom ${cIdx + 1}`}
                        className="w-14 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-mono dark:border-slate-700 dark:bg-slate-900"
                      />
                      <span className="font-mono font-semibold">{lbl}</span>
                    </React.Fragment>
                  ))}
                  <input
                    type="number"
                    value={row[3]}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 0;
                      setEqs((prev) =>
                        prev.map((rw, ri) =>
                          ri === rIdx ? rw.map((v, ci) => (ci === 3 ? val : v)) : rw
                        )
                      );
                    }}
                    aria-label={`Konstanta persamaan ${rIdx + 1}`}
                    className="w-20 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-mono font-bold dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[0, 1, 2, 3].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSpltvStep(st)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    spltvStep === st
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {st === 0 ? 'Bentuk Awal' : `Langkah ${st}`}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Hasil Reduksi & Klasifikasi Solusi
              </h2>
              <span
                className={`rounded-lg px-3 py-1 text-xs font-bold ${
                  spltvResult.status === 'unique'
                    ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : spltvResult.status === 'none'
                      ? 'bg-rose-100 text-rose-900 dark:bg-rose-950/70 dark:text-rose-300'
                      : 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                }`}
              >
                {spltvResult.status === 'unique'
                  ? '● SATU SOLUSI TUNGGAL'
                  : spltvResult.status === 'none'
                    ? '✕ TIDAK ADA SOLUSI'
                    : '∞ TAK HINGGA BANYAK SOLUSI'}
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs sm:text-sm">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-bold text-teal-700 dark:text-teal-400">
                  Tahap 1: Eliminasi y dari Persamaan (1) & (2)
                </div>
                <p className="mt-1 font-mono text-slate-800 dark:text-slate-200">
                  Persamaan (4): {spltvResult.reduced1.A}x + ({spltvResult.reduced1.C})z ={' '}
                  {spltvResult.reduced1.D}
                </p>
              </div>

              {spltvStep >= 2 && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="font-bold text-teal-700 dark:text-teal-400">
                    Tahap 2: Eliminasi y dari Persamaan (2) & (3)
                  </div>
                  <p className="mt-1 font-mono text-slate-800 dark:text-slate-200">
                    Persamaan (5): {spltvResult.reduced2.A}x + ({spltvResult.reduced2.C})z ={' '}
                    {spltvResult.reduced2.D}
                  </p>
                </div>
              )}

              {spltvStep >= 3 && (
                <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-100 dark:border-slate-700 dark:bg-slate-950">
                  <div className="font-bold text-teal-400">
                    Tahap 3: Kesimpulan Himpunan Penyelesaian (Det = {spltvResult.det.toFixed(0)})
                  </div>
                  {spltvResult.status === 'unique' ? (
                    <div className="mt-2 grid grid-cols-3 gap-3 font-mono text-base font-bold">
                      <div className="rounded-lg bg-slate-800 p-3 text-center">
                        x = {Number(spltvResult.x.toFixed(2))}
                      </div>
                      <div className="rounded-lg bg-slate-800 p-3 text-center">
                        y = {Number(spltvResult.y.toFixed(2))}
                      </div>
                      <div className="rounded-lg bg-slate-800 p-3 text-center">
                        z = {Number(spltvResult.z.toFixed(2))}
                      </div>
                    </div>
                  ) : spltvResult.status === 'none' ? (
                    <p className="mt-2 text-rose-300">
                      Sistem tidak konsisten (muncul kontradiksi 0 = k). Tidak ada nilai (x, y, z)
                      yang memenuhi ketiga persamaan sekaligus.
                    </p>
                  ) : (
                    <p className="mt-2 text-amber-300">
                      Sistem bergantung linear (muncul identitas 0 = 0). Terdapat tak hingga banyak
                      kombinasi (x, y, z) yang memenuhi sistem.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* === TAB 3: INTERACTIVE DECISION FLOWCHART === */}
      {activeTab === 'flowchart' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Flowchart Keputusan Pemecahan Masalah Linear
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Ikuti setiap simpul untuk membedakan SPLTV vs SPtLDV, jenis garis, dan klasifikasi solusi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFlowNodeId('start')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Flowchart</span>
            </button>
          </div>

          <div className="mt-6 mx-auto max-w-2xl rounded-2xl border-2 border-teal-600 bg-slate-50 p-6 dark:border-teal-500 dark:bg-slate-950">
            <div className="text-xs font-mono font-bold uppercase text-teal-700 dark:text-teal-400">
              Simpul Aktif · {flowNode.title}
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
              {flowNode.question}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{flowNode.detail}</p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {flowNode.choices.map((ch) => (
                <button
                  key={ch.label}
                  type="button"
                  onClick={() => setFlowNodeId(ch.next)}
                  className="rounded-xl bg-teal-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-teal-800 min-h-[44px]"
                >
                  {ch.label} →
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === TAB 4: OFFLINE ANIMATED VIDEO EXPLAINER === */}
      {activeTab === 'video' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                {VIDEO_LESSONS.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setVideoIdx(idx);
                      setSceneIdx(0);
                      setIsPlaying(false);
                    }}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      videoIdx === idx
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    Video {idx + 1}
                  </button>
                ))}
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {currentVideo.durationLabel}
              </span>
            </div>

            <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
              {currentVideo.title}
            </h2>

            {/* Animated Whiteboard Stage */}
            <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-950 p-6 text-white">
              <div className="text-xs font-mono text-teal-400">
                Adegan {sceneIdx + 1} / {currentVideo.scenes.length} · {currentScene.heading}
              </div>
              <div className="my-5 rounded-xl border border-slate-800 bg-slate-900 p-5 text-center">
                <p className="font-mono text-sm sm:text-base font-bold text-amber-300">
                  {currentScene.formula}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">{currentScene.narration}</p>

              {/* Controls */}
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isPlaying ? 'Jeda' : 'Putar Otomatis'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSceneIdx((prev) => (prev + 1) % currentVideo.scenes.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
                >
                  <SkipForward className="h-4 w-4" />
                  <span>Adegan Berikutnya</span>
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Daftar Adegan & Transkrip
            </h3>
            <div className="mt-3 space-y-2">
              {currentVideo.scenes.map((sc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSceneIdx(idx);
                    setIsPlaying(false);
                  }}
                  className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                    sceneIdx === idx
                      ? 'border-teal-600 bg-teal-50 dark:border-teal-500 dark:bg-teal-950/60'
                      : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                  }`}
                >
                  <div className="font-bold text-slate-900 dark:text-white">{sc.heading}</div>
                  <p className="mt-1 line-clamp-2 text-slate-600 dark:text-slate-400">
                    {sc.narration}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === TAB 5: CODING PLAYGROUND JS === */}
      {activeTab === 'kode' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                {(['spltv_cramer', 'sptldv_bus'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setTemplateKey(k);
                      setCodeText(CODE_TEMPLATES[k].code);
                    }}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      templateKey === k
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    {CODE_TEMPLATES[k].label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleRunCode}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Jalankan Kode</span>
              </button>
            </div>

            <textarea
              value={codeText}
              onChange={(e) => setCodeText(e.target.value)}
              rows={18}
              spellCheck={false}
              aria-label="Editor kode JavaScript matematika"
              className="mt-3 w-full rounded-xl border border-slate-700 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-300"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Terminal className="h-4 w-4 text-teal-600" />
              <span>Keluaran Konsol (Browser Sandbox)</span>
            </div>
            <div className="mt-3 min-h-[320px] rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200 whitespace-pre-wrap">
              {consoleOut.map((line, i) => (
                <div key={i} className="mb-1">
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
