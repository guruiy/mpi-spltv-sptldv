import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CognitiveLevel,
  IKTPCode,
  MPIStoreState,
  QuizAttemptSummary,
  QuizQuestion,
} from '../types/mpi';
import { EVALUASI_QUIZ_BANK, scoreQuizQuestion } from '../data/quizBank';
import { QUIZ_DISTRIBUTION_SUMMARY } from '../data/curriculumAndTraceability';

interface EvaluasiViewProps {
  store: MPIStoreState;
  onRecordAttempt: (attempt: QuizAttemptSummary) => void;
  onOpenUnit: (iktp: IKTPCode) => void;
}

const QUESTION_TYPE_LABELS: Record<QuizQuestion['type'], string> = {
  pg_tunggal: 'Pilihan Ganda Tunggal',
  pg_kompleks: 'Pilihan Ganda Kompleks',
  benar_salah: 'Benar / Salah',
  menjodohkan: 'Menjodohkan',
  isian_singkat: 'Isian Singkat',
  uraian: 'Uraian (Rubrik Analitik)',
};

function shuffleQuestions(list: QuizQuestion[]): QuizQuestion[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const EvaluasiView: React.FC<EvaluasiViewProps> = ({
  store,
  onRecordAttempt,
  onOpenUnit,
}) => {
  const [evalTab, setEvalTab] = useState<'sumatif' | 'adaptif'>('sumatif');

  // === SUMMATIVE MODE (27 Questions, 30 Min, Shuffled) ===
  const [phase, setPhase] = useState<'intro' | 'active' | 'review'>('intro');
  const [shuffledList, setShuffledList] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [essayScores, setEssayScores] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(30 * 60);
  const [lastResult, setLastResult] = useState<QuizAttemptSummary | null>(null);

  const finalizeSummative = useCallback(() => {
    const iktpStats: Record<IKTPCode, { earned: number; possible: number; percentage: number }> = {
      '1.1.1': { earned: 0, possible: 0, percentage: 0 },
      '1.1.2': { earned: 0, possible: 0, percentage: 0 },
      '1.2.1': { earned: 0, possible: 0, percentage: 0 },
      '1.2.2': { earned: 0, possible: 0, percentage: 0 },
    };
    const cogStats: Record<CognitiveLevel, { earned: number; possible: number }> = {
      C3: { earned: 0, possible: 0 },
      C4: { earned: 0, possible: 0 },
      C5: { earned: 0, possible: 0 },
      C6: { earned: 0, possible: 0 },
    };

    let totalRaw = 0;
    let maxRaw = 0;

    shuffledList.forEach((q) => {
      const res = scoreQuizQuestion(q, answers[q.id], essayScores[q.id]);
      totalRaw += res.earned;
      maxRaw += q.maxRawScore;
      iktpStats[q.iktp].earned += res.earned;
      iktpStats[q.iktp].possible += q.maxRawScore;
      cogStats[q.cognitiveLevel].earned += res.earned;
      cogStats[q.cognitiveLevel].possible += q.maxRawScore;
    });

    (['1.1.1', '1.1.2', '1.2.1', '1.2.2'] as IKTPCode[]).forEach((code) => {
      const p = iktpStats[code].possible;
      iktpStats[code].percentage = p > 0 ? Math.round((iktpStats[code].earned / p) * 100) : 0;
    });

    const summary: QuizAttemptSummary = {
      id: `eval_${Date.now()}`,
      timestamp: new Date().toISOString(),
      studentName: store.profile.name,
      classroom: store.profile.classroom,
      mode: 'sumatif',
      scoreNormalized: maxRaw > 0 ? Math.round((totalRaw / maxRaw) * 100) : 0,
      totalRawScore: totalRaw,
      maxRawScore: maxRaw,
      durationSeconds: 30 * 60 - secondsLeft,
      iktpAccuracy: iktpStats,
      cognitiveAccuracy: cogStats,
    };

    setLastResult(summary);
    onRecordAttempt(summary);
    setPhase('review');
  }, [answers, essayScores, onRecordAttempt, secondsLeft, shuffledList, store.profile.classroom, store.profile.name]);

  useEffect(() => {
    if (phase !== 'active') return;
    if (secondsLeft <= 0) {
      finalizeSummative();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, secondsLeft, finalizeSummative]);

  const startSummative = () => {
    setShuffledList(shuffleQuestions(EVALUASI_QUIZ_BANK));
    setCurrentIdx(0);
    setAnswers({});
    setEssayScores({});
    setSecondsLeft(30 * 60);
    setLastResult(null);
    setPhase('active');
  };

  // === ADAPTIVE QUIZ MODE ===
  const recommendedIktp = useMemo<IKTPCode>(() => {
    if (store.quizHistory.length > 0) {
      const latest = store.quizHistory[0].iktpAccuracy;
      const sorted = (['1.1.1', '1.1.2', '1.2.1', '1.2.2'] as IKTPCode[]).sort(
        (a, b) => latest[a].percentage - latest[b].percentage
      );
      return sorted[0];
    }
    return '1.1.1';
  }, [store.quizHistory]);

  const [adaptiveIktp, setAdaptiveIktp] = useState<IKTPCode>(recommendedIktp);
  const adaptivePool = useMemo(() => {
    const order = { Mudah: 1, Sedang: 2, Sulit: 3 };
    return EVALUASI_QUIZ_BANK.filter(
      (q) => q.iktp === adaptiveIktp && (q.type === 'pg_tunggal' || q.type === 'benar_salah' || q.type === 'pg_kompleks')
    ).sort((a, b) => order[a.difficulty] - order[b.difficulty]);
  }, [adaptiveIktp]);

  const [adaptiveStep, setAdaptiveStep] = useState<number>(0);
  const [adaptiveAns, setAdaptiveAns] = useState<unknown>(null);
  const [adaptiveChecked, setAdaptiveChecked] = useState<boolean>(false);
  const [adaptiveScoreSum, setAdaptiveScoreSum] = useState<{ earned: number; total: number }>({
    earned: 0,
    total: 0,
  });

  const currentAdaptiveQ = adaptivePool[adaptiveStep];

  const handleCheckAdaptive = () => {
    if (!currentAdaptiveQ) return;
    const res = scoreQuizQuestion(currentAdaptiveQ, adaptiveAns);
    setAdaptiveScoreSum((p) => ({
      earned: p.earned + res.earned,
      total: p.total + currentAdaptiveQ.maxRawScore,
    }));
    setAdaptiveChecked(true);
  };

  const currentQ = shuffledList[currentIdx];

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Header + Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Evaluasi Pembelajaran & Kuis Adaptif
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            27 soal terstruktur (mode latihan dengan pengacakan, durasi 30 menit, skor otomatis /100).
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setEvalTab('sumatif')}
            className={`rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold min-h-[42px] ${
              evalTab === 'sumatif'
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            Evaluasi Akhir (27 Soal)
          </button>
          <button
            type="button"
            onClick={() => setEvalTab('adaptif')}
            className={`rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold min-h-[42px] ${
              evalTab === 'adaptif'
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            Kuis Adaptif Per IKTP
          </button>
        </div>
      </div>

      {/* === SUMMATIVE EVALUATION === */}
      {evalTab === 'sumatif' && phase === 'intro' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Ketentuan Evaluasi Akhir Bab 1
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
              <li>
                Jumlah soal: <strong>27 butir</strong> (10 PG Tunggal, 5 PG Kompleks, 5 Benar/Salah, 3 Menjodohkan, 2 Isian Singkat, 2 Uraian Rubrik).
              </li>
              <li>
                Waktu pengerjaan: <strong>30 menit</strong> dengan pengacakan urutan soal setiap sesi dimulai.
              </li>
              <li>
                Mode latihan dapat diulang kapan saja; setiap soal mencantumkan label <strong>IKTP</strong> serta pembahasan lengkap untuk jawaban benar maupun salah.
              </li>
              <li>
                Pada PG Kompleks berlaku penskoran parsial, dan pada soal Uraian tersedia rubrik analitik 0–6 poin disertai pencocokan kata kunci.
              </li>
            </ul>

            <button
              type="button"
              onClick={startSummative}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white hover:bg-teal-800"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Mulai Evaluasi 27 Soal (30 Menit)</span>
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Distribusi Jenis Soal & Keterlacakan IKTP
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-2">Tipe Soal</th>
                    <th className="py-2 px-2">Jml</th>
                    <th className="py-2 pl-2">Sebaran IKTP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {QUIZ_DISTRIBUTION_SUMMARY.map((row) => (
                    <tr key={row.typeLabel}>
                      <td className="py-2 pr-2 font-semibold text-slate-800 dark:text-slate-200">
                        {row.typeLabel}
                      </td>
                      <td className="py-2 px-2 font-mono">{row.count}</td>
                      <td className="py-2 pl-2 text-slate-600 dark:text-slate-400">
                        {row.iktpSpread}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {evalTab === 'sumatif' && phase === 'active' && currentQ && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Active Question Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
                  Soal {currentIdx + 1}/{shuffledList.length} ({currentQ.numberLabel})
                </span>
                {' · '}
                <span>IKTP {currentQ.iktp}</span>
                {' · '}
                <span>{QUESTION_TYPE_LABELS[currentQ.type]}</span>
                {' · '}
                <span>
                  {currentQ.cognitiveLevel} ({currentQ.difficulty})
                </span>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs font-bold tabular-nums ${
                  secondsLeft < 180
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                    : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>{formatTime(secondsLeft)}</span>
              </div>
            </div>

            <p className="mt-4 whitespace-pre-line text-sm sm:text-base font-medium leading-relaxed text-slate-900 dark:text-white">
              {currentQ.stem}
            </p>

            {currentQ.contextTable && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-950">
                    <tr>
                      {currentQ.contextTable.headers.map((h) => (
                        <th key={h} className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-300">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 tabular-nums">
                    {currentQ.contextTable.rows.map((r, ri) => (
                      <tr key={ri}>
                        {r.map((cell, ci) => (
                          <td key={ci} className="px-3 py-2 text-slate-700 dark:text-slate-300">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Answer Controls by Question Type */}
            <div className="mt-5 space-y-2.5">
              {currentQ.type === 'pg_tunggal' &&
                currentQ.options?.map((opt) => {
                  const picked = answers[currentQ.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [currentQ.id]: opt.id }))}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition min-h-[44px] ${
                        picked
                          ? 'border-teal-600 bg-teal-50 font-semibold text-teal-900 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200'
                          : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950'
                      }`}
                    >
                      <span className="font-mono font-bold uppercase">{opt.id}.</span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}

              {currentQ.type === 'pg_kompleks' && (
                <>
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                    Pilih lebih dari satu pernyataan yang benar (berlaku penskoran parsial).
                  </p>
                  {currentQ.options?.map((opt) => {
                    const selectedArr = Array.isArray(answers[currentQ.id])
                      ? (answers[currentQ.id] as string[])
                      : [];
                    const checked = selectedArr.includes(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                          checked
                            ? 'border-teal-600 bg-teal-50 font-semibold text-teal-900 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200'
                            : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const next = e.target.checked
                              ? [...selectedArr, opt.id]
                              : selectedArr.filter((id) => id !== opt.id);
                            setAnswers((p) => ({ ...p, [currentQ.id]: next }));
                          }}
                          className="h-4 w-4 accent-teal-700"
                        />
                        <span className="font-mono font-bold uppercase">{opt.id}.</span>
                        <span>{opt.text}</span>
                      </label>
                    );
                  })}
                </>
              )}

              {currentQ.type === 'benar_salah' && (
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: true, label: 'BENAR' },
                    { val: false, label: 'SALAH' },
                  ].map((item) => {
                    const picked = answers[currentQ.id] === item.val;
                    return (
                      <button
                        key={String(item.val)}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [currentQ.id]: item.val }))}
                        className={`rounded-xl border py-3.5 text-sm font-bold transition min-h-[48px] ${
                          picked
                            ? 'border-teal-600 bg-teal-50 text-teal-900 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200'
                            : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQ.type === 'menjodohkan' && (
                <div className="space-y-3">
                  {currentQ.matchingPairs?.map((pair) => {
                    const map = ((answers[currentQ.id] as Record<string, string>) ?? {});
                    return (
                      <div
                        key={pair.id}
                        className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-950"
                      >
                        <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                          {pair.prompt}
                        </span>
                        <select
                          value={map[pair.id] ?? ''}
                          onChange={(e) =>
                            setAnswers((p) => ({
                              ...p,
                              [currentQ.id]: { ...map, [pair.id]: e.target.value },
                            }))
                          }
                          aria-label={`Pasangan untuk ${pair.prompt}`}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm dark:border-slate-700 dark:bg-slate-900"
                        >
                          <option value="">-- Pilih Pasangan --</option>
                          {currentQ.matchingOptions?.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
              )}

              {currentQ.type === 'isian_singkat' && (
                <input
                  type="text"
                  value={String(answers[currentQ.id] ?? '')}
                  onChange={(e) => setAnswers((p) => ({ ...p, [currentQ.id]: e.target.value }))}
                  placeholder={currentQ.shortAnswerPlaceholder ?? 'Ketik jawaban singkat...'}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              )}

              {currentQ.type === 'uraian' && (
                <div className="space-y-3">
                  <textarea
                    rows={5}
                    value={String(answers[currentQ.id] ?? '')}
                    onChange={(e) => setAnswers((p) => ({ ...p, [currentQ.id]: e.target.value }))}
                    placeholder="Tuliskan langkah penyelesaian dan kesimpulan akhirmu secara lengkap..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
                  />
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                    <div className="font-bold text-slate-800 dark:text-slate-200">
                      Kriteria Rubrik Analitik (Maks {currentQ.maxRawScore} Poin):
                    </div>
                    <ul className="mt-1.5 space-y-1 text-slate-600 dark:text-slate-400">
                      {currentQ.rubric?.map((r, i) => (
                        <li key={i}>
                          • <strong>{r.criterion}</strong> ({r.maxPoints} poin): {r.descriptor}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Step Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs sm:text-sm font-semibold disabled:opacity-40 dark:border-slate-700"
              >
                ← Sebelumnya
              </button>

              {currentIdx + 1 < shuffledList.length ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="rounded-xl bg-teal-700 px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800"
                >
                  Soal Berikutnya →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finalizeSummative}
                  className="rounded-xl bg-emerald-700 px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-emerald-800"
                >
                  Selesai & Nilai Sekarang
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator Grid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Navigasi Nomor Soal (27 Butir)
            </h3>
            <div className="mt-3 grid grid-cols-6 gap-2 sm:grid-cols-9 lg:grid-cols-5">
              {shuffledList.map((q, idx) => {
                const ans = answers[q.id];
                const isAnswered =
                  ans !== undefined &&
                  ans !== '' &&
                  (!Array.isArray(ans) || ans.length > 0) &&
                  (typeof ans !== 'object' || Array.isArray(ans) || Object.keys(ans as object).length > 0);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`rounded-lg border py-2 font-mono text-xs font-bold transition ${
                      idx === currentIdx
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : isAnswered
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={finalizeSummative}
              className="mt-6 w-full rounded-xl border border-emerald-700 bg-emerald-50 py-2.5 text-xs sm:text-sm font-bold text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-200"
            >
              Kumpulkan Evaluasi Sekarang
            </button>
          </div>
        </div>
      )}

      {/* === REVIEW SCREEN === */}
      {evalTab === 'sumatif' && phase === 'review' && lastResult && (
        <div className="space-y-6">
          <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
            <div className="lg:col-span-5">
              <div className="text-xs font-semibold uppercase text-teal-700 dark:text-teal-400">
                Hasil Evaluasi · {lastResult.studentName} ({lastResult.classroom})
              </div>
              <div className="mt-2 font-display text-5xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                {lastResult.scoreNormalized}
                <span className="text-xl font-medium text-slate-500"> / 100</span>
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                Skor Mentah: {lastResult.totalRawScore}/{lastResult.maxRawScore} · Durasi:{' '}
                {formatTime(lastResult.durationSeconds)}
              </p>

              <button
                type="button"
                onClick={startSummative}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Ulangi Evaluasi (Soal Diacak Ulang)</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-7">
              {(['1.1.1', '1.1.2', '1.2.1', '1.2.2'] as IKTPCode[]).map((code) => {
                const st = lastResult.iktpAccuracy[code];
                const pass = st.percentage >= 75;
                return (
                  <div
                    key={code}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="font-mono text-teal-700 dark:text-teal-400">IKTP {code}</span>
                      <span className={pass ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
                        {st.percentage}%
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {pass ? 'Tuntas — Siap Pengayaan' : 'Perlu Penguatan Remedial'}
                    </p>
                    {!pass && (
                      <button
                        type="button"
                        onClick={() => onOpenUnit(code)}
                        className="mt-1.5 text-[11px] font-semibold text-teal-700 hover:underline dark:text-teal-400"
                      >
                        Pelajari Ulang Unit {code} →
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Item-by-Item Feedback & Analytic Essay Calibration */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Pembahasan Lengkap Seluruh 27 Soal
            </h2>
            {shuffledList.map((q, idx) => {
              const res = scoreQuizQuestion(q, answers[q.id], essayScores[q.id]);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span className="font-mono text-teal-700 dark:text-teal-400">
                      #{idx + 1} ({q.numberLabel}) · IKTP {q.iktp} · {QUESTION_TYPE_LABELS[q.type]} ·{' '}
                      {q.cognitiveLevel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        res.isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {res.isCorrect ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <AlertCircle className="h-4 w-4" />
                      )}
                      Skor {res.earned}/{q.maxRawScore}
                    </span>
                  </div>

                  <p className="mt-2 whitespace-pre-line text-sm font-medium text-slate-900 dark:text-white">
                    {q.stem}
                  </p>

                  {q.type === 'uraian' && (
                    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950">
                      <p className="font-semibold text-slate-700 dark:text-slate-300">
                        Jawaban Kamu: {String(answers[q.id] ?? '(kosong)')}
                      </p>
                      <p className="mt-2 font-semibold text-teal-800 dark:text-teal-300">
                        Kunci Model Penyelesaian:
                      </p>
                      <p className="whitespace-pre-line text-slate-700 dark:text-slate-300">
                        {q.modelAnswer}
                      </p>
                    </div>
                  )}

                  <div
                    className={`mt-3 rounded-xl p-3 text-xs leading-relaxed ${
                      res.isCorrect
                        ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                    }`}
                  >
                    <strong>{res.isCorrect ? 'Umpan Balik:' : 'Pembahasan:'}</strong>{' '}
                    {res.isCorrect ? q.correctFeedback : q.wrongFeedback}
                    <ul className="mt-1.5 list-disc pl-4 space-y-0.5">
                      {q.solutionSteps.map((st, sIdx) => (
                        <li key={sIdx}>{st}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* === ADAPTIVE QUIZ TAB === */}
      {evalTab === 'adaptif' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-teal-700 dark:text-teal-400">
                <Sparkles className="h-4 w-4" />
                <span>Rekomendasi Fokus Adaptif: IKTP {recommendedIktp}</span>
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                Kuis Latihan Adaptif Bertingkat (Mudah → Sedang → Sulit)
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['1.1.1', '1.1.2', '1.2.1', '1.2.2'] as IKTPCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setAdaptiveIktp(code);
                    setAdaptiveStep(0);
                    setAdaptiveAns(null);
                    setAdaptiveChecked(false);
                    setAdaptiveScoreSum({ earned: 0, total: 0 });
                  }}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold ${
                    adaptiveIktp === code
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950'
                  }`}
                >
                  IKTP {code}
                </button>
              ))}
            </div>
          </div>

          {currentAdaptiveQ ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                Tahap {adaptiveStep + 1}/{adaptivePool.length} · Tingkat {currentAdaptiveQ.difficulty} ·{' '}
                {currentAdaptiveQ.cognitiveLevel}
              </div>
              <p className="mt-2 whitespace-pre-line text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                {currentAdaptiveQ.stem}
              </p>

              <div className="mt-4 space-y-2">
                {currentAdaptiveQ.type === 'benar_salah' ? (
                  <div className="grid grid-cols-2 gap-3">
                    {[true, false].map((b) => (
                      <button
                        key={String(b)}
                        type="button"
                        disabled={adaptiveChecked}
                        onClick={() => setAdaptiveAns(b)}
                        className={`rounded-lg border py-2.5 text-sm font-bold ${
                          adaptiveAns === b
                            ? 'border-teal-600 bg-teal-50 text-teal-900 dark:bg-teal-950/60 dark:text-teal-200'
                            : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                        }`}
                      >
                        {b ? 'BENAR' : 'SALAH'}
                      </button>
                    ))}
                  </div>
                ) : currentAdaptiveQ.type === 'pg_kompleks' ? (
                  currentAdaptiveQ.options?.map((opt) => {
                    const arr = Array.isArray(adaptiveAns) ? (adaptiveAns as string[]) : [];
                    const checked = arr.includes(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-900"
                      >
                        <input
                          type="checkbox"
                          disabled={adaptiveChecked}
                          checked={checked}
                          onChange={(e) =>
                            setAdaptiveAns(
                              e.target.checked
                                ? [...arr, opt.id]
                                : arr.filter((i) => i !== opt.id)
                            )
                          }
                        />
                        <span>{opt.text}</span>
                      </label>
                    );
                  })
                ) : (
                  currentAdaptiveQ.options?.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={adaptiveChecked}
                      onClick={() => setAdaptiveAns(opt.id)}
                      className={`flex w-full items-center gap-2 rounded-lg border px-4 py-2.5 text-left text-sm ${
                        adaptiveAns === opt.id
                          ? 'border-teal-600 bg-teal-50 font-semibold dark:bg-teal-950/60'
                          : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                      }`}
                    >
                      <span className="font-mono font-bold uppercase">{opt.id}.</span>
                      <span>{opt.text}</span>
                    </button>
                  ))
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                {!adaptiveChecked ? (
                  <button
                    type="button"
                    onClick={handleCheckAdaptive}
                    className="rounded-lg bg-teal-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800"
                  >
                    Periksa Jawaban
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAdaptiveStep((s) => s + 1);
                      setAdaptiveAns(null);
                      setAdaptiveChecked(false);
                    }}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white dark:bg-teal-600"
                  >
                    Lanjut ke Tingkat Berikutnya →
                  </button>
                )}
              </div>

              {adaptiveChecked && (
                <div className="mt-3 rounded-lg bg-white p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  <p className="font-bold text-teal-700 dark:text-teal-400">
                    {scoreQuizQuestion(currentAdaptiveQ, adaptiveAns).isCorrect
                      ? currentAdaptiveQ.correctFeedback
                      : currentAdaptiveQ.wrongFeedback}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-600/40 bg-emerald-50 p-5 text-sm dark:bg-emerald-950/40">
              <div className="font-bold text-emerald-900 dark:text-emerald-200">
                Latihan Adaptif IKTP {adaptiveIktp} Selesai!
              </div>
              <p className="mt-1">
                Akurasi Sesi:{' '}
                <strong className="font-mono">
                  {adaptiveScoreSum.total > 0
                    ? Math.round((adaptiveScoreSum.earned / adaptiveScoreSum.total) * 100)
                    : 0}
                  %
                </strong>
                .{' '}
                {adaptiveScoreSum.total > 0 &&
                adaptiveScoreSum.earned / adaptiveScoreSum.total >= 0.75
                  ? 'Rekomendasi: Lanjut ke tantangan Pengayaan / Game Koordinat.'
                  : 'Rekomendasi: Tinjau ulang konsep inti & contoh di unit materi IKTP ini (Remedial Terbimbing).'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setAdaptiveStep(0);
                  setAdaptiveScoreSum({ earned: 0, total: 0 });
                }}
                className="mt-3 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white"
              >
                Ulangi Sesi Adaptif
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
