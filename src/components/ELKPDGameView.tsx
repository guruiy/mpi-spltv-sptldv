import React, { useState } from 'react';
import { CheckCircle2, FileSpreadsheet, Gamepad2, Trophy } from 'lucide-react';
import { ELKPDSubmission, MPIStoreState } from '../types/mpi';

interface ELKPDGameViewProps {
  store: MPIStoreState;
  onSaveELKPD: (sub: ELKPDSubmission) => void;
  onRecordGameScore: (score: number) => void;
}

interface GameLevel {
  id: number;
  title: string;
  targetK: { x: number; y: number };
  badP: { x: number; y: number };
  badQ: { x: number; y: number };
  cards: { id: string; label: string; test: (x: number, y: number) => boolean }[];
}

const GAME_LEVELS: GameLevel[] = [
  {
    id: 1,
    title: 'Level 1 (Adaptasi Pengayaan Hal. 127): Kurung Titik K(3, 3), Tolak P(1, 5) & Q(6, 2)',
    targetK: { x: 3, y: 3 },
    badP: { x: 1, y: 5 },
    badQ: { x: 6, y: 2 },
    cards: [
      { id: 'c1', label: 'x + y ≤ 7', test: (x, y) => x + y <= 7 },
      { id: 'c2', label: 'x > 1', test: (x, y) => x > 1 },
      { id: 'c3', label: 'y ≥ 2', test: (x, y) => y >= 2 },
      { id: 'c4', label: 'x + y ≤ 4', test: (x, y) => x + y <= 4 },
      { id: 'c5', label: 'y < 3', test: (x, y) => y < 3 },
    ],
  },
  {
    id: 2,
    title: 'Level 2: Kurung Titik K(4, 2), Tolak P(2, 4) & Q(5, 4)',
    targetK: { x: 4, y: 2 },
    badP: { x: 2, y: 4 },
    badQ: { x: 5, y: 4 },
    cards: [
      { id: 'd1', label: 'x + 2y ≤ 10', test: (x, y) => x + 2 * y <= 10 },
      { id: 'd2', label: 'y < 4', test: (x, y) => y < 4 },
      { id: 'd3', label: 'x ≥ 3', test: (x, y) => x >= 3 },
      { id: 'd4', label: 'x ≤ 2', test: (x, y) => x <= 2 },
      { id: 'd5', label: 'x - y > 4', test: (x, y) => x - y > 4 },
    ],
  },
  {
    id: 3,
    title: 'Level 3: Kurung Titik K(2, 5), Tolak P(2, 2) & Q(6, 5)',
    targetK: { x: 2, y: 5 },
    badP: { x: 2, y: 2 },
    badQ: { x: 6, y: 5 },
    cards: [
      { id: 'e1', label: 'x ≤ 4', test: (x, y) => x <= 4 },
      { id: 'e2', label: 'y > 3', test: (x, y) => y > 3 },
      { id: 'e3', label: 'x + y ≤ 8', test: (x, y) => x + y <= 8 },
      { id: 'e4', label: 'y ≤ 2', test: (x, y) => y <= 2 },
      { id: 'e5', label: 'x ≥ 5', test: (x, y) => x >= 5 },
    ],
  },
];

export const ELKPDGameView: React.FC<ELKPDGameViewProps> = ({
  store,
  onSaveELKPD,
  onRecordGameScore,
}) => {
  const [mode, setMode] = useState<'elkpd' | 'game'>('elkpd');
  const [lkpdTab, setLkpdTab] = useState<'eks_4_1' | 'eks_4_2' | 'eks_4_3'>('eks_4_1');

  // === E-LKPD 4.1 State ===
  const [e1Step1, setE1Step1] = useState('3x + 4z = 2950');
  const [e1x, setE1x] = useState('');
  const [e1y, setE1y] = useState('');
  const [e1z, setE1z] = useState('');
  const [e1Notes, setE1Notes] = useState('');
  const [e1Feedback, setE1Feedback] = useState<string | null>(null);

  // === E-LKPD 4.2 State ===
  const [e2Sign1, setE2Sign1] = useState('<');
  const [e2Sign2, setE2Sign2] = useState('>');
  const [e2TestOrigin, setE2TestOrigin] = useState('iya_tidak');
  const [e2Point, setE2Point] = useState('ya');
  const [e2Feedback, setE2Feedback] = useState<string | null>(null);

  // === E-LKPD 4.3 State ===
  const [e3ModelSign, setE3ModelSign] = useState('<=');
  const [e3MinSign, setE3MinSign] = useState('>');
  const [e3ValidCombo, setE3ValidCombo] = useState('15_5');
  const [e3Feedback, setE3Feedback] = useState<string | null>(null);

  // === Game State ===
  const [gameLvlIdx, setGameLvlIdx] = useState(0);
  const [pickedCardIds, setPickedCardIds] = useState<string[]>([]);
  const [gameScore, setGameScore] = useState(0);
  const [gameMsg, setGameMsg] = useState<string | null>(null);

  const lvl = GAME_LEVELS[gameLvlIdx];

  const handleCheckLKPD1 = (e: React.FormEvent) => {
    e.preventDefault();
    let score = 0;
    const normEq = e1Step1.replace(/\s+/g, '').toLowerCase();
    if (normEq === '3x+4z=2950') score += 25;
    if (Number(e1x) === 650) score += 25;
    if (Number(e1y) === 450) score += 25;
    if (Number(e1z) === 250) score += 25;

    onSaveELKPD({
      lkpdId: 'eks_4_1',
      completed: score >= 75,
      score,
      maxScore: 100,
      savedAt: new Date().toISOString(),
      notes: e1Notes || `x=${e1x}, y=${e1y}, z=${e1z}`,
    });
    setE1Feedback(
      score === 100
        ? 'Sempurna (100/100)! Basket = 650 g, Sepak bola = 450 g, Voli = 250 g.'
        : `Skor ${score}/100. Cek lagi reduksi 2×(1)-(2) -> 3x + 4z = 2950 dan hasil x=650, y=450, z=250.`
    );
  };

  const handleCheckLKPD2 = (e: React.FormEvent) => {
    e.preventDefault();
    let score = 0;
    if (e2Sign1 === '<') score += 25;
    if (e2Sign2 === '>') score += 25;
    if (e2TestOrigin === 'iya_tidak') score += 25;
    if (e2Point === 'ya') score += 25;

    onSaveELKPD({
      lkpdId: 'eks_4_2',
      completed: score >= 75,
      score,
      maxScore: 100,
      savedAt: new Date().toISOString(),
      notes: `2x+5y ${e2Sign1} 10; 6x+2y ${e2Sign2} 10`,
    });
    setE2Feedback(
      score === 100
        ? 'Sempurna (100/100)! Kedua pertidaksamaan ketat memakai garis putus-putus dan titik (2,1) masuk DHP.'
        : `Skor ${score}/100. Perhatikan kembali tanda "kurang dari 1 kg (10 ons)" = < dan "lebih dari 10 ons" = >.`
    );
  };

  const handleCheckLKPD3 = (e: React.FormEvent) => {
    e.preventDefault();
    let score = 0;
    if (e3ModelSign === '<=') score += 35;
    if (e3MinSign === '>') score += 35;
    if (e3ValidCombo === '15_5') score += 30;

    onSaveELKPD({
      lkpdId: 'eks_4_3',
      completed: score >= 70,
      score,
      maxScore: 100,
      savedAt: new Date().toISOString(),
      notes: `20x+40y ${e3ModelSign} 500; x ${e3MinSign} 13; combo=${e3ValidCombo}`,
    });
    setE3Feedback(
      score === 100
        ? 'Sempurna (100/100)! Model 20x + 40y ≤ 500, x > 13, dan kombinasi layak (15 anak, 5 lomba) tepat.'
        : `Skor ${score}/100. Cek kembali: anggaran maksimal adalah ≤ 500 dan peserta lebih dari 13 anak adalah > 13.`
    );
  };

  const toggleCard = (id: string) => {
    setPickedCardIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : prev.length < 3 ? [...prev, id] : prev
    );
    setGameMsg(null);
  };

  const handleCheckGame = () => {
    const selected = lvl.cards.filter((c) => pickedCardIds.includes(c.id));
    if (selected.length < 2) {
      setGameMsg('Pilih minimal 2 kartu pertidaksamaan terlebih dahulu!');
      return;
    }
    const kInside = selected.every((c) => c.test(lvl.targetK.x, lvl.targetK.y));
    const pOutside = !selected.every((c) => c.test(lvl.badP.x, lvl.badP.y));
    const qOutside = !selected.every((c) => c.test(lvl.badQ.x, lvl.badQ.y));

    if (kInside && pOutside && qOutside) {
      const gained = 120;
      const nextScore = gameScore + gained;
      setGameScore(nextScore);
      onRecordGameScore(nextScore);
      setGameMsg(
        `Berhasil! Titik target K(${lvl.targetK.x},${lvl.targetK.y}) terkurung di dalam DHP sedangkan P dan Q tereliminasi (+${gained} poin).`
      );
    } else {
      setGameMsg(
        `Belum tepat: Target K di dalam? ${kInside ? 'Ya' : 'Tidak'} · P di luar? ${
          pOutside ? 'Ya' : 'Tidak'
        } · Q di luar? ${qOutside ? 'Ya' : 'Tidak'}.`
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            E-LKPD Interaktif & Game Edukasi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Lembar kerja digital Eksplorasi 4.1–4.3 Buku Siswa serta Game Titik Target & Zona (Pengayaan hal. 127).
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('elkpd')}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold min-h-[42px] ${
              mode === 'elkpd'
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>E-LKPD Digital (3 Eksplorasi)</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('game')}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold min-h-[42px] ${
              mode === 'game'
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <Gamepad2 className="h-4 w-4" />
            <span>Game Tantangan Titik & Zona</span>
          </button>
        </div>
      </div>

      {/* === MODE 1: E-LKPD INTERAKTIF === */}
      {mode === 'elkpd' && (
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { id: 'eks_4_1' as const, title: 'E-LKPD 4.1: Menimbang Bola (SPLTV)' },
              { id: 'eks_4_2' as const, title: 'E-LKPD 4.2: Menimbang Buah (SPtLDV)' },
              { id: 'eks_4_3' as const, title: 'E-LKPD 4.3: Panitia Lomba 17-an' },
            ].map((item) => {
              const sub = store.elkpdSubmissions[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLkpdTab(item.id)}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-left text-xs sm:text-sm font-semibold transition ${
                    lkpdTab === item.id
                      ? 'border-teal-600 bg-teal-50 text-teal-900 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200'
                      : 'border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <span>{item.title}</span>
                  {sub?.completed && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  )}
                </button>
              );
            })}
          </div>

          {lkpdTab === 'eks_4_1' && (
            <form
              onSubmit={handleCheckLKPD1}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                E-LKPD Eksplorasi 4.1: Menimbang Bola (IKTP 1.1.1 & 1.1.2)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Diketahui: (1) 2x + y + 3z = 2.500; (2) x + 2y + 2z = 2.050; (3) 2x + z = 1.550.
                Selesaikan langkah demi langkah:
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold">
                  1. Hasil eliminasi y dari 2×(1) - (2) (contoh: 3x+4z=2950):
                  <input
                    type="text"
                    value={e1Step1}
                    onChange={(e) => setE1Step1(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                  />
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <label className="block text-xs font-semibold">
                    x (Basket, g):
                    <input
                      type="number"
                      value={e1x}
                      onChange={(e) => setE1x(e.target.value)}
                      placeholder="650"
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                    />
                  </label>
                  <label className="block text-xs font-semibold">
                    y (Kaki, g):
                    <input
                      type="number"
                      value={e1y}
                      onChange={(e) => setE1y(e.target.value)}
                      placeholder="450"
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                    />
                  </label>
                  <label className="block text-xs font-semibold">
                    z (Voli, g):
                    <input
                      type="number"
                      value={e1z}
                      onChange={(e) => setE1z(e.target.value)}
                      placeholder="250"
                      required
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                    />
                  </label>
                </div>
              </div>
              <label className="block text-xs font-semibold">
                Catatan Penjelasan / Kesimpulan Kelompokmu:
                <textarea
                  rows={2}
                  value={e1Notes}
                  onChange={(e) => setE1Notes(e.target.value)}
                  placeholder="Tuliskan kesimpulan berat tiap bola..."
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <button
                type="submit"
                className="rounded-xl bg-teal-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800"
              >
                Periksa & Simpan E-LKPD 4.1
              </button>
              {e1Feedback && (
                <p className="rounded-lg bg-slate-100 p-3 text-xs sm:text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                  {e1Feedback}
                </p>
              )}
            </form>
          )}

          {lkpdTab === 'eks_4_2' && (
            <form
              onSubmit={handleCheckLKPD2}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                E-LKPD Eksplorasi 4.2: Menimbang Buah (IKTP 1.2.1)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                1 kg = 10 ons. 2 apel (x) + 5 jeruk (y) lebih ringan dari 1 kg; 6 apel + 2 jeruk lebih berat dari 1 kg.
              </p>
              <div className="grid gap-4 sm:grid-cols-2 text-xs font-semibold">
                <label className="block">
                  1. Tanda untuk "2x + 5y ... 10" (lebih ringan dari 10 ons):
                  <select
                    value={e2Sign1}
                    onChange={(e) => setE2Sign1(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value="<">&lt; (kurang dari)</option>
                    <option value="<=">≤ (kurang dari sama dengan)</option>
                    <option value=">">&gt; (lebih dari)</option>
                  </select>
                </label>
                <label className="block">
                  2. Tanda untuk "6x + 2y ... 10" (lebih berat dari 10 ons):
                  <select
                    value={e2Sign2}
                    onChange={(e) => setE2Sign2(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value=">">&gt; (lebih dari)</option>
                    <option value=">=">≥ (lebih dari sama dengan)</option>
                    <option value="<">&lt; (kurang dari)</option>
                  </select>
                </label>
                <label className="block">
                  3. Apakah titik (0, 0) memenuhi pertidaksamaan 1 dan 2?
                  <select
                    value={e2TestOrigin}
                    onChange={(e) => setE2TestOrigin(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value="iya_tidak">Memenuhi (1) saja, TIDAK memenuhi (2)</option>
                    <option value="iya_semua">Memenuhi keduanya</option>
                    <option value="tidak_semua">Tidak memenuhi keduanya</option>
                  </select>
                </label>
                <label className="block">
                  4. Apakah kombinasi berat apel 2 ons & jeruk 1 ons (2, 1) layak?
                  <select
                    value={e2Point}
                    onChange={(e) => setE2Point(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value="ya">Ya, karena 2(2)+5(1)=9 &lt; 10 dan 6(2)+2(1)=14 &gt; 10</option>
                    <option value="tidak">Tidak layak</option>
                  </select>
                </label>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-teal-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800"
              >
                Periksa & Simpan E-LKPD 4.2
              </button>
              {e2Feedback && (
                <p className="rounded-lg bg-slate-100 p-3 text-xs sm:text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                  {e2Feedback}
                </p>
              )}
            </form>
          )}

          {lkpdTab === 'eks_4_3' && (
            <form
              onSubmit={handleCheckLKPD3}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                E-LKPD Eksplorasi 4.3: Perayaan Hari Kemerdekaan (IKTP 1.2.2)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Konsumsi Rp20.000/anak (x) + hadiah Rp40.000/lomba (y) dari anggaran maksimal Rp500.000; peserta lebih dari 13 anak.
              </p>
              <div className="grid gap-4 sm:grid-cols-3 text-xs font-semibold">
                <label className="block">
                  1. Tanda pada kendala anggaran (20x + 40y ... 500):
                  <select
                    value={e3ModelSign}
                    onChange={(e) => setE3ModelSign(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value="<=">≤</option>
                    <option value="<">&lt;</option>
                    <option value=">=">≥</option>
                  </select>
                </label>
                <label className="block">
                  2. Tanda untuk "lebih dari 13 anak" (x ... 13):
                  <select
                    value={e3MinSign}
                    onChange={(e) => setE3MinSign(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value=">">&gt;</option>
                    <option value=">=">≥</option>
                    <option value="<=">≤</option>
                  </select>
                </label>
                <label className="block">
                  3. Pilih kombinasi bilangan cacah yang LAYAK:
                  <select
                    value={e3ValidCombo}
                    onChange={(e) => setE3ValidCombo(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 p-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value="15_5">15 anak, 5 lomba</option>
                    <option value="13_6">13 anak, 6 lomba</option>
                    <option value="14_7">14 anak, 7 lomba</option>
                  </select>
                </label>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-teal-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800"
              >
                Periksa & Simpan E-LKPD 4.3
              </button>
              {e3Feedback && (
                <p className="rounded-lg bg-slate-100 p-3 text-xs sm:text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                  {e3Feedback}
                </p>
              )}
            </form>
          )}
        </div>
      )}

      {/* === MODE 2: GAME EDUKASI (PENGAYAAN HAL. 127) === */}
      {mode === 'game' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
                <Trophy className="h-4 w-4" />
                Skor Sesi: {gameScore} · Rekor: {store.gameHighScore}
              </span>
              <div className="flex gap-1.5">
                {GAME_LEVELS.map((gl, idx) => (
                  <button
                    key={gl.id}
                    type="button"
                    onClick={() => {
                      setGameLvlIdx(idx);
                      setPickedCardIds([]);
                      setGameMsg(null);
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                      gameLvlIdx === idx
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    L{gl.id}
                  </button>
                ))}
              </div>
            </div>

            <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
              {lvl.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Aturan: Pilih 2–3 kartu pertidaksamaan agar titik target <strong>K</strong> berada di
              dalam DHP, sementara kedua titik larangan <strong>P</strong> dan <strong>Q</strong>{' '}
              berada di luar DHP.
            </p>

            {/* Coordinate Board Visualization */}
            <svg
              viewBox="0 0 320 320"
              className="mt-4 w-full max-w-[340px] rounded-xl border border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950"
            >
              {Array.from({ length: 9 }, (_, i) => i).map((n) => {
                const pos = 32 + n * 32;
                return (
                  <g key={n}>
                    <line x1={pos} y1={16} x2={pos} y2={304} stroke="#cbd5e1" strokeOpacity={0.35} />
                    <line x1={16} y1={pos} x2={304} y2={pos} stroke="#cbd5e1" strokeOpacity={0.35} />
                  </g>
                );
              })}
              {/* Shade matched grid */}
              {pickedCardIds.length > 0 &&
                Array.from({ length: 16 }, (_, gx) => gx * 0.5).map((x) =>
                  Array.from({ length: 16 }, (_, gy) => gy * 0.5).map((y) => {
                    const selected = lvl.cards.filter((c) => pickedCardIds.includes(c.id));
                    if (!selected.every((c) => c.test(x, y))) return null;
                    return (
                      <rect
                        key={`${x}-${y}`}
                        x={32 + x * 32 - 8}
                        y={288 - y * 32 - 8}
                        width={16}
                        height={16}
                        fill="#0d9488"
                        fillOpacity={0.28}
                      />
                    );
                  })
                )}
              {/* Plot Target K and Forbidden P, Q */}
              {[
                { pt: lvl.targetK, label: `K(${lvl.targetK.x},${lvl.targetK.y})`, fill: '#059669' },
                { pt: lvl.badP, label: `P(${lvl.badP.x},${lvl.badP.y})`, fill: '#e11d48' },
                { pt: lvl.badQ, label: `Q(${lvl.badQ.x},${lvl.badQ.y})`, fill: '#e11d48' },
              ].map((item) => (
                <g key={item.label}>
                  <circle
                    cx={32 + item.pt.x * 32}
                    cy={288 - item.pt.y * 32}
                    r={7}
                    fill={item.fill}
                    stroke="#fff"
                    strokeWidth={2}
                  />
                  <text
                    x={32 + item.pt.x * 32 + 10}
                    y={288 - item.pt.y * 32 - 6}
                    className="fill-slate-900 dark:fill-white text-[11px] font-mono font-bold"
                  >
                    {item.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Pilih Kartu Pertidaksamaan (Maksimal 3 Kartu)
            </h3>
            <div className="mt-3 space-y-2.5">
              {lvl.cards.map((card) => {
                const picked = pickedCardIds.includes(card.id);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => toggleCard(card.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-mono font-semibold transition ${
                      picked
                        ? 'border-teal-600 bg-teal-50 text-teal-900 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    <span>{card.label}</span>
                    <span className="font-sans text-xs">{picked ? 'Terpilih ✓' : 'Pilih'}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCheckGame}
              className="mt-5 w-full rounded-xl bg-teal-700 py-3 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Kunci Sistem & Periksa Menang
            </button>

            {gameMsg && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                {gameMsg}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
