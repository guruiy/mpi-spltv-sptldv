import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppSection } from '../types/mpi';
import { SCHOOL_INFO } from '../data/curriculumAndTraceability';

interface HeaderProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'simulasi', label: 'Simulasi & Lab' },
  { id: 'aktivitas', label: 'E-LKPD & Game' },
  { id: 'analitik', label: 'Portofolio & Kurikulum' },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const isAnalyticsOrCurriculum = activeSection === 'analitik' || activeSection === 'kurikulum';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone 1: Brand / School Mark */}
        <button
          type="button"
          onClick={() => {
            onNavigate('beranda');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2"
        >
          {!logoError ? (
            <img
              src={SCHOOL_INFO.logoUrl}
              alt="Logo SMA Negeri 1 Pagerbarang"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-9 rounded-lg object-contain bg-white p-0.5 border border-slate-200 dark:border-slate-700"
            />
          ) : (
            <svg
              viewBox="0 0 36 36"
              className="h-9 w-9 shrink-0 rounded-lg border border-teal-700/30 bg-teal-700 p-1 text-white"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
              <line x1="9" y1="27" x2="27" y2="9" stroke="currentColor" strokeWidth="2.5" />
              <line x1="9" y1="15" x2="27" y2="23" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="3 2" />
            </svg>
          )}
          <div className="leading-tight">
            <span className="block font-display text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white">
              MPI Linear
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500 dark:text-slate-400">
              SMAN 1 Pagerbarang
            </span>
          </div>
        </button>

        {/* Zone 2: Single-line Primary Navigation (Desktop) */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'analitik' ? isAnalyticsOrCurriculum : activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-teal-50 text-teal-800 font-semibold dark:bg-teal-950/70 dark:text-teal-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onNavigate('evaluasi');
              setMobileMenuOpen(false);
            }}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition min-h-[40px] ${
              activeSection === 'evaluasi'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500'
            }`}
          >
            Evaluasi Akhir
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label="Buka menu navigasi"
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 min-h-[40px] min-w-[40px]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === 'analitik' ? isAnalyticsOrCurriculum : activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left rounded-lg px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
                    isActive
                      ? 'bg-teal-50 text-teal-800 font-semibold dark:bg-teal-950/70 dark:text-teal-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
