import React, { useState } from 'react';
import { Award, BarChart3, Download, FileText, Printer, Trash2, Trophy } from 'lucide-react';
import { IKTPCode, MPIStoreState } from '../types/mpi';
import { PanduanKurikulumView } from './PanduanKurikulumView';

interface AnalyticsPortfolioViewProps {
  store: MPIStoreState;
  initialSubTab?: 'analitik' | 'portofolio' | 'leaderboard' | 'matriks';
  onResetProgress: () => void;
  onOpenUnit: (iktp: IKTPCode) => void;
}

export const AnalyticsPortfolioView: React.FC<AnalyticsPortfolioViewProps> = ({
  store,
  initialSubTab = 'analitik',
  onResetProgress,
  onOpenUnit,
}) => {
  const [tab, setTab] = useState<'analitik' | 'portofolio' | 'leaderboard' | 'matriks'>(
    initialSubTab
  );
  const [confirmReset, setConfirmReset] = useState(false);

  const latestQuiz = store.quizHistory[0];

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portofolio_mpi_${store.profile.classroom}_${store.profile.name
      .replace(/\s+/g, '_')
      .toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Analitik Hasil, Portofolio, & Kurikulum
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Rekam jejak belajar lokal perangkat (localStorage) · Matriks Keterlacakan CP–TP–IKTP · Panduan Multi-Platform.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'analitik' as const, label: 'Analitik Belajar', icon: BarChart3 },
            { id: 'portofolio' as const, label: 'Portofolio & Refleksi', icon: FileText },
            { id: 'leaderboard' as const, label: 'Leaderboard & Lencana', icon: Trophy },
            { id: 'matriks' as const, label: 'Matriks & Multi-Platform', icon: Award },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold min-h-[40px] ${
                  tab === item.id
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* === TAB 1: ANALITIK HASIL BELAJAR === */}
      {tab === 'analitik' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500">Unit IKTP Tuntas</div>
              <div className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {store.completedUnits.length} / 4
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500">E-LKPD Selesai</div>
              <div className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {Object.values(store.elkpdSubmissions).filter((s) => s?.completed).length} / 3
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500">Skor Evaluasi Terbaru</div>
              <div className="mt-1 font-display text-3xl font-extrabold tabular-nums text-teal-700 dark:text-teal-400">
                {latestQuiz ? `${latestQuiz.scoreNormalized}/100` : 'Belum Ada'}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500">Total XP & Lencana</div>
              <div className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                {store.xp} XP · {store.badges.length}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Ketuntasan Penguasaan Per IKTP (Berdasarkan Evaluasi & Formatif)
            </h2>
            <div className="mt-4 space-y-4">
              {(['1.1.1', '1.1.2', '1.2.1', '1.2.2'] as IKTPCode[]).map((code) => {
                const quizPct = latestQuiz?.iktpAccuracy[code]?.percentage;
                const form = store.formativeScores[code];
                const formPct = form ? Math.round((form.correct / form.total) * 100) : null;
                const displayPct = quizPct ?? formPct ?? 0;
                const needRemedial = (quizPct !== undefined || formPct !== null) && displayPct < 75;

                return (
                  <div key={code} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="font-mono font-bold text-slate-900 dark:text-white">
                        IKTP {code}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="tabular-nums text-slate-600 dark:text-slate-300">
                          {quizPct !== undefined
                            ? `Evaluasi: ${quizPct}%`
                            : formPct !== null
                              ? `Formatif: ${formPct}%`
                              : 'Belum ada data asesmen'}
                        </span>
                        {needRemedial && (
                          <button
                            type="button"
                            onClick={() => onOpenUnit(code)}
                            className="text-xs font-semibold text-amber-700 hover:underline dark:text-amber-400"
                          >
                            Rekomendasi Remedial →
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className={`h-full transition-all ${
                          displayPct >= 75 ? 'bg-teal-600' : 'bg-amber-500'
                        }`}
                        style={{ width: `${displayPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === TAB 2: PORTOFOLIO & REFLEKSI === */}
      {tab === 'portofolio' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Portofolio Belajar: {store.profile.name} ({store.profile.classroom})
              </h2>
              <p className="text-xs text-slate-500">
                Ekspor laporan portofolio sebagai berkas JSON atau cetak untuk dikumpulkan ke guru.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 no-print">
              <button
                type="button"
                onClick={handleExportJSON}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh JSON</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Cetak Laporan</span>
              </button>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Reset Data</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-lg bg-rose-700 px-3.5 py-2 text-xs font-semibold text-white"
                >
                  Konfirmasi Hapus Progres
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Catatan Refleksi Murid
              </h3>
              {Object.values(store.reflections).length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">
                  Belum ada jurnal refleksi tersimpan. Isi refleksi di bagian akhir tiap unit Materi.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {Object.values(store.reflections).map((ref) =>
                    ref ? (
                      <div
                        key={ref.iktp}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                      >
                        <div className="font-mono font-bold text-teal-700 dark:text-teal-400">
                          IKTP {ref.iktp} · Skala Pemahaman {ref.understandingRating}/5
                        </div>
                        <p className="mt-1 text-slate-800 dark:text-slate-200">
                          <strong>Poin Inti:</strong> {ref.keyTakeaway}
                        </p>
                        <p className="mt-1 text-slate-600 dark:text-slate-400">
                          <strong>Perlu Latihan:</strong> {ref.stillConfused}
                        </p>
                      </div>
                    ) : null
                  )}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Riwayat Evaluasi & E-LKPD
              </h3>
              {store.quizHistory.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">
                  Belum ada riwayat evaluasi akhir tersimpan.
                </p>
              ) : (
                <ul className="mt-3 space-y-2 text-xs">
                  {store.quizHistory.slice(0, 6).map((q) => (
                    <li
                      key={q.id}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <span>{new Date(q.timestamp).toLocaleString('id-ID')}</span>
                      <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
                        Skor {q.scoreNormalized}/100
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* === TAB 3: LEADERBOARD LOKAL === */}
      {tab === 'leaderboard' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Papan Peringkat Sesi Lokal Perangkat
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Catatan transparansi: Karena MPI dijalankan sebagai web statis tanpa server basis data terpusat, peringkat mencatat sesi siswa yang aktif pada perangkat/peramban ini (cocok untuk PID kelas bergilir).
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800">
                    <th className="py-2 pr-3">#</th>
                    <th className="py-2 px-3">Nama Siswa</th>
                    <th className="py-2 px-3">Kelas</th>
                    <th className="py-2 px-3">XP</th>
                    <th className="py-2 pl-3">Skor Terbaik</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                  {store.leaderboard.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-4 text-center text-slate-500">
                        Mulai kerjakan unit materi, E-LKPD, atau game untuk mencatat skor XP pertama!
                      </td>
                    </tr>
                  ) : (
                    store.leaderboard.map((row, idx) => (
                      <tr key={row.id}>
                        <td className="py-2.5 pr-3 font-mono font-bold">{idx + 1}</td>
                        <td className="py-2.5 px-3 font-semibold">{row.studentName}</td>
                        <td className="py-2.5 px-3">{row.classroom}</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-teal-700 dark:text-teal-400">
                          {row.xp}
                        </td>
                        <td className="py-2.5 pl-3 font-mono">{row.bestQuizScore}/100</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Koleksi Lencana Pencapaian
            </h3>
            <div className="mt-3 grid gap-2.5">
              {[
                'Penakluk SPLTV',
                'Navigator DHP SPtLDV',
                'Eksplorator E-LKPD',
                'Master Evaluasi >= 80',
                'Juara Arena Koordinat',
                'Pemikir Reflektif',
              ].map((b) => {
                const unlocked = store.badges.includes(b);
                return (
                  <div
                    key={b}
                    className={`flex items-center justify-between rounded-xl border p-3 text-xs font-semibold ${
                      unlocked
                        ? 'border-amber-500/60 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200'
                        : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-950'
                    }`}
                  >
                    <span>{b}</span>
                    <span>{unlocked ? 'Diraih ✓' : 'Terkunci'}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === TAB 4: MATRIKS KETERLACAKAN & PANDUAN PLATFORM === */}
      {tab === 'matriks' && <PanduanKurikulumView />}
    </div>
  );
};
