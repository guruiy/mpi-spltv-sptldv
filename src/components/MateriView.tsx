import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Layers,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import {
  AppSection,
  DifferentiationTrack,
  IKTPCode,
  LearningDepthStage,
  MPIStoreState,
  ReflectionEntry,
} from '../types/mpi';
import { LEARNING_MODULES } from '../data/learningModules';

interface MateriViewProps {
  selectedIktp: IKTPCode;
  onSelectIktp: (iktp: IKTPCode) => void;
  store: MPIStoreState;
  onMarkStage: (iktp: IKTPCode, stage: LearningDepthStage) => void;
  onRecordFormative: (iktp: IKTPCode, correct: number, total: number) => void;
  onSaveReflection: (entry: ReflectionEntry) => void;
  onNavigate: (section: AppSection) => void;
}

const IKTP_ORDER: IKTPCode[] = ['1.1.1', '1.1.2', '1.2.1', '1.2.2'];

export const MateriView: React.FC<MateriViewProps> = ({
  selectedIktp,
  onSelectIktp,
  store,
  onMarkStage,
  onRecordFormative,
  onSaveReflection,
  onNavigate,
}) => {
  const unit = LEARNING_MODULES[selectedIktp];
  const [track, setTrack] = useState<DifferentiationTrack>('reguler');
  const [diagChoice, setDiagChoice] = useState<number | null>(null);
  const [formativeAnswers, setFormativeAnswers] = useState<Record<string, number>>({});
  const [formativeSubmitted, setFormativeSubmitted] = useState<Record<string, boolean>>({});
  const [activeExampleStep, setActiveExampleStep] = useState<number>(unit.contohKonkret.steps.length);

  const existingReflection = store.reflections[selectedIktp];
  const [rating, setRating] = useState<number>(existingReflection?.understandingRating ?? 4);
  const [takeaway, setTakeaway] = useState<string>(existingReflection?.keyTakeaway ?? '');
  const [confused, setConfused] = useState<string>(existingReflection?.stillConfused ?? '');
  const [reflectionSavedToast, setReflectionSavedToast] = useState(false);

  const handleSwitchUnit = (code: IKTPCode) => {
    onSelectIktp(code);
    setDiagChoice(null);
    setActiveExampleStep(LEARNING_MODULES[code].contohKonkret.steps.length);
    const ref = store.reflections[code];
    setRating(ref?.understandingRating ?? 4);
    setTakeaway(ref?.keyTakeaway ?? '');
    setConfused(ref?.stillConfused ?? '');
    setReflectionSavedToast(false);
  };

  const handleSubmitFormative = () => {
    let correctCount = 0;
    const nextSub: Record<string, boolean> = { ...formativeSubmitted };
    unit.latihanFormatif.forEach((item) => {
      nextSub[item.id] = true;
      if (formativeAnswers[item.id] === item.correctIndex) {
        correctCount += 1;
      }
    });
    setFormativeSubmitted(nextSub);
    onRecordFormative(selectedIktp, correctCount, unit.latihanFormatif.length);
    onMarkStage(selectedIktp, 'mengaplikasi');
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveReflection({
      iktp: selectedIktp,
      understandingRating: rating,
      keyTakeaway: takeaway.trim() || 'Memahami konsep inti unit ini.',
      stillConfused: confused.trim() || 'Tidak ada kendala berarti.',
      updatedAt: new Date().toISOString(),
    });
    onMarkStage(selectedIktp, 'merefleksi');
    setReflectionSavedToast(true);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Unit Selector Tabs */}
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {IKTP_ORDER.map((code) => {
          const mod = LEARNING_MODULES[code];
          const isCurrent = code === selectedIktp;
          const isDone = store.completedUnits.includes(code);
          return (
            <button
              key={code}
              type="button"
              onClick={() => handleSwitchUnit(code)}
              className={`rounded-xl border p-3.5 text-left transition min-h-[64px] ${
                isCurrent
                  ? 'border-teal-600 bg-teal-50 dark:border-teal-500 dark:bg-teal-950/60'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="font-mono text-teal-700 dark:text-teal-400">IKTP {code}</span>
                {isDone && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-label="Unit tuntas" />
                )}
              </div>
              <div className="mt-1 line-clamp-2 text-xs font-bold text-slate-900 dark:text-white">
                {mod.iktpTitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Unit Header & Deep Learning Stage Tracker */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
          {unit.subbabLabel} · IKTP {unit.iktp}
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {unit.iktpTitle}
        </h1>

        {/* Differentiation Track Selector (Without Negative Labels) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Jalur Dukungan Belajar:
            </span>
            {(
              [
                { id: 'dukungan', label: 'Scaffolding Bertahap' },
                { id: 'reguler', label: 'Alur Mandiri' },
                { id: 'pengayaan', label: 'Tantangan Lanjutan' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTrack(opt.id)}
                aria-pressed={track === opt.id}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition min-h-[34px] ${
                  track === opt.id
                    ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-600'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
            {(['memahami', 'mengaplikasi', 'merefleksi'] as LearningDepthStage[]).map((st) => {
              const completed = Boolean(store.completedStages[`${selectedIktp}_${st}`]);
              return (
                <span key={st} className="inline-flex items-center gap-1 capitalize">
                  <CheckCircle2
                    className={`h-4 w-4 ${
                      completed ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                  {st}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">Rekomendasi Jalur Terpilih: </strong>
          {unit.diferensiasi[track]}
        </div>
      </div>

      {/* 1. Apersepsi & 2. Tujuan */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>1. Apersepsi & Pertanyaan Pemantik</span>
          </div>
          <p className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            {unit.apersepsi.hookQuestion}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {unit.apersepsi.contextStory}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>2. Tujuan Pembelajaran</span>
          </div>
          <p className="mt-2 text-sm sm:text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
            {unit.tujuanPembelajaran}
          </p>
          <div className="mt-4">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              3. Prasyarat Pengetahuan:
            </div>
            <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {unit.prasyarat.list.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Diagnostic Prerequisite Check */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>Cek Kesiapan Prasyarat (Diagnostik Awal)</span>
        </div>
        <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
          {unit.prasyarat.diagnostic.prompt}
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {unit.prasyarat.diagnostic.options.map((opt, idx) => {
            const picked = diagChoice === idx;
            const isCorrect = idx === unit.prasyarat.diagnostic.correctIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDiagChoice(idx);
                  onMarkStage(selectedIktp, 'memahami');
                }}
                className={`rounded-xl border p-3 text-left text-xs sm:text-sm font-medium transition min-h-[44px] ${
                  diagChoice === null
                    ? 'border-slate-200 bg-slate-50 hover:border-teal-600 dark:border-slate-800 dark:bg-slate-950'
                    : picked && isCorrect
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : picked && !isCorrect
                        ? 'border-rose-600 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        : isCorrect
                          ? 'border-emerald-600/60 bg-emerald-50/50 dark:bg-emerald-950/30'
                          : 'border-slate-200 bg-slate-50 opacity-75 dark:border-slate-800 dark:bg-slate-950'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {diagChoice !== null && (
          <p
            className={`mt-3 rounded-lg p-3 text-xs sm:text-sm ${
              diagChoice === unit.prasyarat.diagnostic.correctIndex
                ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                : 'bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
            }`}
          >
            {diagChoice === unit.prasyarat.diagnostic.correctIndex
              ? unit.prasyarat.diagnostic.feedbackCorrect
              : unit.prasyarat.diagnostic.feedbackWrong}
          </p>
        )}
      </section>

      {/* 4. Penjelasan Konsep & Tahap Memahami */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>4. Pengalaman Belajar: Memahami Konsep Inti</span>
          </div>
          <button
            type="button"
            onClick={() => onMarkStage(selectedIktp, 'memahami')}
            className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
          >
            Tandai Tahap Memahami Selesai ✓
          </button>
        </div>

        <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {unit.konsepInti.summary}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {unit.konsepInti.keyDefinitions.map((def) => (
            <div
              key={def.term}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="text-sm font-bold text-slate-900 dark:text-white">{def.term}</div>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {def.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-100 dark:border-slate-700 dark:bg-slate-950">
          <div className="text-xs font-semibold uppercase tracking-wide text-teal-400">
            Algoritma / Strategi Langkah Demi Langkah
          </div>
          <ul className="mt-2 space-y-1.5 font-mono text-xs sm:text-sm">
            {unit.konsepInti.mathNotation.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Contoh Konkret + 6. Ilustrasi Interaktif + 7. Miskonsepsi */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                5. Contoh Konkret ({unit.contohKonkret.sourceRef})
              </span>
              <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {unit.contohKonkret.title}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveExampleStep((s) => Math.max(1, s - 1))}
                className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                Kurangi Langkah
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveExampleStep((s) => Math.min(unit.contohKonkret.steps.length, s + 1))
                }
                className="rounded-lg bg-teal-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-teal-800"
              >
                Langkah Berikutnya
              </button>
            </div>
          </div>

          <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
            {unit.contohKonkret.problem}
          </p>

          <ol className="mt-4 space-y-2">
            {unit.contohKonkret.steps.slice(0, activeExampleStep).map((st, idx) => (
              <li
                key={idx}
                className="flex gap-3 rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 text-xs sm:text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-700 font-mono text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span>{st}</span>
              </li>
            ))}
          </ol>

          <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs sm:text-sm font-semibold text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
            Kesimpulan: {unit.contohKonkret.conclusion}
          </p>
        </section>

        <section className="space-y-6 lg:col-span-5">
          {/* Common Misconceptions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-rose-700 dark:text-rose-400">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>6. Waspadai Miskonsepsi Umum</span>
            </div>
            <div className="mt-3 space-y-3">
              {unit.miskonsepsiUmum.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="font-semibold text-rose-700 dark:text-rose-400">
                    Kekeliruan: {m.myth}
                  </p>
                  <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                    <strong>Pelurusan:</strong> {m.correction}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 7. Mengaplikasi CTA to Interactive Lab / Game */}
          <div className="rounded-2xl border border-teal-600/40 bg-teal-50/70 p-6 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-teal-800 dark:text-teal-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>7. Pengalaman Belajar: Mengaplikasi</span>
            </div>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
              {unit.tahapPembelajaran.mengaplikasi.prompt}
            </p>
            <button
              type="button"
              onClick={() => {
                onMarkStage(selectedIktp, 'mengaplikasi');
                onNavigate(unit.tahapPembelajaran.mengaplikasi.targetSection);
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800 min-h-[44px]"
            >
              <span>{unit.tahapPembelajaran.mengaplikasi.recommendedToolLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>

      {/* 8. Latihan Formatif Terintegrasi */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
              8. Latihan Formatif & Umpan Balik Spesifik (IKTP {selectedIktp})
            </span>
            <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
              Uji Pemahaman Unit Ini
            </h2>
          </div>
          <button
            type="button"
            onClick={handleSubmitFormative}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500 min-h-[40px]"
          >
            Periksa Semua Jawaban
          </button>
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          {unit.latihanFormatif.map((item, qIdx) => {
            const chosen = formativeAnswers[item.id];
            const isSub = formativeSubmitted[item.id];
            const isOk = chosen === item.correctIndex;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {qIdx + 1}. {item.question}
                </p>
                <div className="mt-3 space-y-2">
                  {item.options.map((opt, oIdx) => {
                    const isPicked = chosen === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setFormativeAnswers((prev) => ({ ...prev, [item.id]: oIdx }))
                        }
                        className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs sm:text-sm transition min-h-[40px] ${
                          isSub
                            ? oIdx === item.correctIndex
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                              : isPicked
                                ? 'border-rose-600 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                            : isPicked
                              ? 'border-teal-600 bg-teal-50 font-semibold text-teal-900 dark:bg-teal-950/60 dark:text-teal-200'
                              : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                        }`}
                      >
                        <span className="font-mono text-xs font-bold">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {isSub && (
                  <div
                    className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
                      isOk
                        ? 'bg-emerald-100/70 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'bg-amber-100/70 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                    }`}
                  >
                    <strong>{isOk ? 'Benar!' : 'Pembahasan:'}</strong> {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Refleksi + 10. Rangkuman + 11. Tindak Lanjut */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
            9. Pengalaman Belajar: Merefleksi (Tersimpan ke Portofolio)
          </span>
          <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
            Jurnal Refleksi Diri IKTP {selectedIktp}
          </h2>
          <ul className="mt-2 list-disc pl-5 text-xs text-slate-600 dark:text-slate-400 space-y-1">
            {unit.tahapPembelajaran.merefleksi.prompts.map((pr, idx) => (
              <li key={idx}>{pr}</li>
            ))}
          </ul>

          <form onSubmit={handleSaveReflection} className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Tingkat Pemahaman Saya Saat Ini (1–5):{' '}
                <strong className="font-mono text-teal-700 dark:text-teal-400">{rating}/5</strong>
              </label>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="mt-1 w-full accent-teal-700"
              />
            </div>

            <div>
              <label
                htmlFor="refl-takeaway"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Inti Konsep yang Saya Pahami:
              </label>
              <textarea
                id="refl-takeaway"
                rows={2}
                value={takeaway}
                onChange={(e) => setTakeaway(e.target.value)}
                placeholder="Tuliskan ringkasan pemahamanmu dengan bahasamu sendiri..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="refl-confused"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Bagian yang Masih Perlu Latihan:
              </label>
              <input
                id="refl-confused"
                type="text"
                value={confused}
                onChange={(e) => setConfused(e.target.value)}
                placeholder="Misal: membedakan garis utuh vs putus-putus..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="rounded-lg bg-teal-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800 min-h-[40px]"
              >
                Simpan Refleksi
              </button>
              {reflectionSavedToast && (
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Refleksi tersimpan ke portofolio!
                </span>
              )}
            </div>
          </form>
        </section>

        <section className="space-y-6 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
              10. Rangkuman & Penerapan Kontekstual
            </span>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {unit.penerapanKontekstual}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
              {unit.rangkuman.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
              11. Tindak Lanjut Berdiferensiasi
            </span>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 text-xs leading-relaxed">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-bold text-slate-900 dark:text-white">Program Remedial</div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{unit.tindakLanjut.remedial}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-bold text-slate-900 dark:text-white">Program Pengayaan</div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{unit.tindakLanjut.pengayaan}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
