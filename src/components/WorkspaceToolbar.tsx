import React, { useState } from 'react';
import { Contrast, Eye, Moon, Sun, UserCheck } from 'lucide-react';
import { AccessibilitySettings, ClassRoom, MPIStoreState } from '../types/mpi';
import { SCHOOL_INFO } from '../data/curriculumAndTraceability';
import { PWAInstallButton } from './PWAInstallButton';

interface WorkspaceToolbarProps {
  store: MPIStoreState;
  a11y: AccessibilitySettings;
  onUpdateProfile: (name: string, classroom: ClassRoom) => void;
  onUpdateA11y: (updater: (prev: AccessibilitySettings) => AccessibilitySettings) => void;
}

export const WorkspaceToolbar: React.FC<WorkspaceToolbarProps> = ({
  store,
  a11y,
  onUpdateProfile,
  onUpdateA11y,
}) => {
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(store.profile.name);
  const [draftClass, setDraftClass] = useState<ClassRoom>(store.profile.classroom);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(draftName, draftClass);
    setEditingProfile(false);
  };

  return (
    <div className="border-b border-slate-200 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-900/80 no-print">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 text-xs">
        {/* Session Identity & Linear Progress Readout */}
        <div className="flex flex-wrap items-center gap-2 text-slate-700 dark:text-slate-300">
          {!editingProfile ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setDraftName(store.profile.name);
                  setDraftClass(store.profile.classroom);
                  setEditingProfile(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-800 transition hover:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 min-h-[34px]"
                title="Ubah identitas sesi murid"
              >
                <UserCheck className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <span>{store.profile.name}</span>
                <span className="text-slate-400">·</span>
                <span className="text-teal-700 dark:text-teal-400">{store.profile.classroom}</span>
              </button>
              <span className="hidden sm:inline text-slate-500 dark:text-slate-400 tabular-nums">
                Unit Selesai: <strong className="text-slate-800 dark:text-slate-100">{store.completedUnits.length}/4</strong>
                {' · '}
                XP Lokal: <strong className="text-slate-800 dark:text-slate-100">{store.xp}</strong>
                {' · '}
                Guru: {SCHOOL_INFO.teacher}
              </span>
            </>
          ) : (
            <form onSubmit={handleSave} className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="student-name-input">
                Nama Siswa
              </label>
              <input
                id="student-name-input"
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Nama lengkap siswa"
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white min-h-[34px]"
                maxLength={48}
                required
              />
              <label className="sr-only" htmlFor="student-class-select">
                Kelas
              </label>
              <select
                id="student-class-select"
                value={draftClass}
                onChange={(e) => setDraftClass(e.target.value as ClassRoom)}
                className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white min-h-[34px]"
              >
                {SCHOOL_INFO.classes.map((cls) => (
                  <option key={cls} value={cls}>
                    Kelas {cls}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="rounded-md bg-teal-700 px-3 py-1 font-semibold text-white hover:bg-teal-800 min-h-[34px]"
              >
                Simpan
              </button>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="rounded-md border border-slate-300 px-2.5 py-1 text-slate-600 hover:bg-slate-200 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 min-h-[34px]"
              >
                Batal
              </button>
            </form>
          )}
        </div>

        {/* Accessibility, Theme, and PWA Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <PWAInstallButton />

          {/* Font Size Scaler */}
          <div
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800 overflow-hidden"
            role="group"
            aria-label="Ukuran huruf"
          >
            {(['sm', 'md', 'lg'] as const).map((sz, idx) => (
              <button
                key={sz}
                type="button"
                onClick={() => onUpdateA11y((p) => ({ ...p, fontSize: sz }))}
                aria-pressed={a11y.fontSize === sz}
                className={`px-2 py-1 text-xs font-semibold min-h-[34px] transition ${
                  a11y.fontSize === sz
                    ? 'bg-slate-900 text-white dark:bg-teal-600'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
                title={`Ukuran huruf ${sz === 'sm' ? 'Kecil' : sz === 'md' ? 'Normal' : 'Besar'}`}
              >
                {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onUpdateA11y((p) => ({ ...p, highContrast: !p.highContrast }))}
            aria-pressed={a11y.highContrast}
            title="Mode Kontras Tinggi"
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-medium min-h-[34px] transition ${
              a11y.highContrast
                ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Kontras</span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateA11y((p) => ({ ...p, reduceMotion: !p.reduceMotion }))}
            aria-pressed={a11y.reduceMotion}
            title="Kurangi Animasi"
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-medium min-h-[34px] transition ${
              a11y.reduceMotion
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Minimal Gerak</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onUpdateA11y((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }))
            }
            aria-label={a11y.theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 min-h-[34px]"
          >
            {a11y.theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span className="hidden sm:inline">Terang</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
                <span className="hidden sm:inline">Gelap</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
