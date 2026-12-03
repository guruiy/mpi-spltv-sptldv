import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileSpreadsheet,
  Gamepad2,
  GitBranch,
  LineChart,
  Sliders,
} from 'lucide-react';
import { AppSection, IKTPCode, MPIStoreState } from '../types/mpi';
import {
  CURRICULUM_STRUCTURE,
  PEDAGOGICAL_RATIONALE,
  SCHOOL_INFO,
} from '../data/curriculumAndTraceability';

interface HomeViewProps {
  store: MPIStoreState;
  onNavigate: (section: AppSection) => void;
  onOpenUnit: (iktp: IKTPCode) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ store, onNavigate, onOpenUnit }) => {
  const [selectedNode, setSelectedNode] = useState<'bab' | '1.1' | '1.2'>('bab');

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6">
      {/* Hero Banner with School Identity & Live Interactive SVG Geometric Preview */}
      <section className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            {SCHOOL_INFO.schoolName} · {SCHOOL_INFO.phase} ({SCHOOL_INFO.classes.join(', ')}) · TA{' '}
            {SCHOOL_INFO.academicYear}
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {SCHOOL_INFO.title}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {CURRICULUM_STRUCTURE.bab.statement} Dirancang responsif untuk HP siswa dan Papan
            Interaktif Digital (PID) dengan alur Pembelajaran Mendalam:{' '}
            <strong className="text-slate-900 dark:text-white">
              Memahami · Mengaplikasi · Merefleksi
            </strong>
            .
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenUnit('1.1.1')}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 min-h-[44px]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Mulai Belajar IKTP 1.1.1</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('simulasi')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 min-h-[44px]"
            >
              <Sliders className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>Lab Simulasi Grafik & SPLTV</span>
            </button>
          </div>

          <p className="pt-1 text-xs text-slate-500 dark:text-slate-400">
            Pengampu: <strong className="text-slate-700 dark:text-slate-200">{SCHOOL_INFO.teacher}</strong>
            {' · '}
            Pendekatan: PBL & Discovery Learning · TPACK
          </p>
        </div>

        {/* Interactive Concept Diagram Stage */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Peta Konsep Bab 1 (Klik untuk rincian)</span>
            <span className="font-mono text-teal-700 dark:text-teal-400">1 CP · 2 TP · 4 IKTP</span>
          </div>
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setSelectedNode('bab')}
              className={`w-full rounded-lg border p-3 text-left transition ${
                selectedNode === 'bab'
                  ? 'border-teal-600 bg-teal-50 dark:border-teal-500 dark:bg-teal-950/60'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="text-[11px] font-semibold uppercase text-teal-700 dark:text-teal-400">
                {CURRICULUM_STRUCTURE.bab.label}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {CURRICULUM_STRUCTURE.bab.title}
              </div>
            </button>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CURRICULUM_STRUCTURE.subbabs.map((sb) => (
                <button
                  key={sb.id}
                  type="button"
                  onClick={() => setSelectedNode(sb.id as '1.1' | '1.2')}
                  className={`rounded-lg border p-3 text-left transition ${
                    selectedNode === sb.id
                      ? 'border-teal-600 bg-teal-50 dark:border-teal-500 dark:bg-teal-950/60'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase text-amber-700 dark:text-amber-400">
                    {sb.label}
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {sb.title}
                  </div>
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {selectedNode === 'bab' && (
                <p>
                  <strong>Rumusan CP:</strong> {CURRICULUM_STRUCTURE.bab.statement}
                </p>
              )}
              {selectedNode === '1.1' && (
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {CURRICULUM_STRUCTURE.subbabs[0].statement}
                  </p>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1">
                    <li>IKTP 1.1.1: Menyelesaikan SPLTV (eliminasi, substitusi, jenis solusi).</li>
                    <li>IKTP 1.1.2: Mengaplikasikan SPLTV pada masalah kontekstual.</li>
                  </ul>
                </div>
              )}
              {selectedNode === '1.2' && (
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {CURRICULUM_STRUCTURE.subbabs[1].statement}
                  </p>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1">
                    <li>IKTP 1.2.1: Menentukan DHP SPtLDV (garis utuh/putus, uji titik, irisan).</li>
                    <li>IKTP 1.2.2: Mengaplikasikan SPtLDV pada masalah kontekstual.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Tree: Exact 1 CP -> 2 TP -> 4 IKTP Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Alur Unit Pembelajaran (TP & IKTP)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pilih unit IKTP untuk menempuh materi bertahap: apersepsi, cek prasyarat, miskonsepsi,
              latihan formatif, hingga tindak lanjut.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('kurikulum')}
            className="text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
          >
            Lihat Matriks Keterlacakan Lengkap →
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {CURRICULUM_STRUCTURE.subbabs.map((subbab) => (
            <div
              key={subbab.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                {subbab.label}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                {subbab.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{subbab.statement}</p>

              <div className="mt-5 space-y-3">
                {subbab.iktps.map((iktp) => {
                  const done = store.completedUnits.includes(iktp.code);
                  const fScore = store.formativeScores[iktp.code];
                  return (
                    <div
                      key={iktp.code}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <span className="font-mono text-teal-700 dark:text-teal-400">
                            {iktp.label}
                          </span>
                          <span>·</span>
                          <span className={done ? 'text-emerald-700 dark:text-emerald-400' : ''}>
                            {done ? 'Tuntas (3/3 tahap)' : 'Belum tuntas'}
                          </span>
                          {fScore && (
                            <>
                              <span>·</span>
                              <span className="tabular-nums">
                                Formatif {fScore.correct}/{fScore.total}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {iktp.statement}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenUnit(iktp.code)}
                        className="shrink-0 rounded-lg border border-teal-700 bg-white px-4 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-700 hover:text-white dark:border-teal-500 dark:bg-slate-900 dark:text-teal-300 dark:hover:bg-teal-600 dark:hover:text-white min-h-[40px]"
                      >
                        Buka Unit
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Dock: All 12 Interactive Capabilities */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Laboratorium, Aktivitas, dan Evaluasi Interaktif
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Sliders,
              title: 'Simulasi Grafik SPtLDV & Lab SPLTV',
              meta: 'Lab Virtual · GeoGebra-style · PID Ready',
              desc: 'Ubah tanda < ≤ > ≥, lihat garis utuh vs putus-putus, geser titik uji, serta jalankan reduksi eliminasi 3 variabel bertahap.',
              action: () => onNavigate('simulasi'),
              cta: 'Buka Simulasi',
            },
            {
              icon: GitBranch,
              title: 'Flowchart, Video Explainer & Playground JS',
              meta: 'Visualisasi · Algoritma · Offline Video',
              desc: 'Pohon keputusan interaktif, pemutar animasi langkah konsep tanpa tautan mati, serta editor kode JS pemecah matriks 3×3.',
              action: () => onNavigate('simulasi'),
              cta: 'Eksplorasi Media',
            },
            {
              icon: FileSpreadsheet,
              title: 'E-LKPD Digital (Eksplorasi 4.1–4.3)',
              meta: 'Lembar Kerja · Validasi Otomatis',
              desc: 'Kerjakan Eksplorasi Menimbang Bola, Menimbang Buah, dan Lomba 17-an langsung dari HP atau PID dan simpan ke portofolio.',
              action: () => onNavigate('aktivitas'),
              cta: 'Buka E-LKPD',
            },
            {
              icon: Gamepad2,
              title: 'Game Edukasi: Titik Target & Arena Timbangan',
              meta: 'Gamifikasi · Pengayaan Hal. 127',
              desc: 'Bangun sistem pertidaksamaan untuk mengurung titik target K tanpa mengenai titik larangan P & Q, plus tantangan timbangan SPLTV.',
              action: () => onNavigate('aktivitas'),
              cta: 'Mainkan Game',
            },
            {
              icon: Compass,
              title: 'Evaluasi Akhir (27 Soal) & Kuis Adaptif',
              meta: '6 Tipe Soal · Timer 30 Menit · Skor /100',
              desc: 'Evaluasi lengkap 27 soal acak berlabel IKTP dengan penskoran parsial, rubrik uraian analitik, dan kuis adaptif per kelemahan.',
              action: () => onNavigate('evaluasi'),
              cta: 'Mulai Asesmen',
            },
            {
              icon: LineChart,
              title: 'Analitik Hasil, Portofolio & Leaderboard Lokal',
              meta: 'Diagnostik IKTP · Ekspor Laporan',
              desc: 'Pantau ketuntasan per IKTP, riwayat refleksi mendalam, unduh portofolio JSON/cetak, serta peringkat sesi lokal perangkat.',
              action: () => onNavigate('analitik'),
              cta: 'Lihat Analitik',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-600/60 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center gap-2.5 text-teal-700 dark:text-teal-400">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-wide">
                      {card.meta}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {card.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={card.action}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pedagogical Rationale Strip */}
      <section className="rounded-2xl border border-slate-200 bg-slate-100/70 p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Dasar Model Pembelajaran: {PEDAGOGICAL_RATIONALE.model}
        </h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {PEDAGOGICAL_RATIONALE.reasons.map((reason, i) => (
            <li
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
            >
              {reason}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
