import React from 'react';
import {
  CURRICULUM_STRUCTURE,
  PLATFORM_WORKFLOWS,
  SOURCE_DISCLOSURE,
  TRACEABILITY_MATRIX,
} from '../data/curriculumAndTraceability';

export const PanduanKurikulumView: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Matriks Keterlacakan CP - TP - IKTP */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Matriks Keterlacakan Instruksional (CP – TP – IKTP – Asesmen)
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {CURRICULUM_STRUCTURE.bab.label}: {CURRICULUM_STRUCTURE.bab.statement}
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[960px] text-left text-xs leading-relaxed">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                <th className="p-3">IKTP & TP Induk</th>
                <th className="p-3">Prasyarat & Materi Inti</th>
                <th className="p-3">Contoh Konteks</th>
                <th className="p-3">Memahami · Mengaplikasi · Merefleksi</th>
                <th className="p-3">Asesmen & Nomor Soal</th>
                <th className="p-3">Kriteria & Tindak Lanjut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {TRACEABILITY_MATRIX.map((row) => (
                <tr key={row.iktp} className="align-top">
                  <td className="p-3">
                    <div className="font-mono font-bold text-teal-700 dark:text-teal-400">
                      IKTP {row.iktp}
                    </div>
                    <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                      {row.rumusanIktp}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">{row.tpInduk}</div>
                  </td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">
                    <div>
                      <strong>Prasyarat:</strong> {row.prasyarat}
                    </div>
                    <div className="mt-1">
                      <strong>Inti:</strong> {row.materiInti}
                    </div>
                  </td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{row.contohKonteks}</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300 space-y-1">
                    <div>
                      <strong>Memahami:</strong> {row.aktivitasMemahami}
                    </div>
                    <div>
                      <strong>Mengaplikasi:</strong> {row.aktivitasMengaplikasi}
                    </div>
                    <div>
                      <strong>Merefleksi:</strong> {row.aktivitasMerefleksi}
                    </div>
                  </td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">
                    <div>{row.bentukAsesmen}</div>
                    <div className="mt-1 font-mono font-bold text-teal-700 dark:text-teal-400">
                      {row.nomorSoalEvaluasi}
                    </div>
                  </td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">
                    <div>
                      <strong>Kriteria:</strong> {row.kriteriaKeberhasilan}
                    </div>
                    <div className="mt-1">
                      <strong>Tindak Lanjut:</strong> {row.tindakLanjut}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Multi-Platform Workflow & Static Hosting Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Jalur Kerja Portabel Multi-Platform AI & Hosting Statis (GitHub Pages)
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {PLATFORM_WORKFLOWS.map((pw) => (
            <div
              key={pw.platform}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="text-[11px] font-bold uppercase text-teal-700 dark:text-teal-400">
                {pw.category}
              </div>
              <h3 className="mt-0.5 font-bold text-slate-900 dark:text-white">{pw.platform}</h3>
              <p className="mt-1.5 text-slate-700 dark:text-slate-300">{pw.workflow}</p>
              <p className="mt-1.5 text-xs text-amber-800 dark:text-amber-300">
                <strong>Batasan Realistis:</strong> {pw.limitation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Transparansi Sumber & Asumsi */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-xs sm:text-sm dark:border-slate-800 dark:bg-slate-950">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Kejujuran Sumber Materi, Asumsi, & Batasan Arsitektur
        </h2>
        <div className="mt-3 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Dokumen Sumber Utama:</h3>
            <ul className="mt-1.5 list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
              {SOURCE_DISCLOSURE.primarySources.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">
              Asumsi & Batasan Transparan:
            </h3>
            <ul className="mt-1.5 list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
              {SOURCE_DISCLOSURE.assumptionsAndBoundaries.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
