import { useState } from 'react';
import { AppSection, IKTPCode } from './types/mpi';
import { useMPIStore } from './hooks/useMPIStore';
import { Header } from './components/Header';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { HomeView } from './components/HomeView';
import { MateriView } from './components/MateriView';
import { LabsAndToolsView } from './components/LabsAndToolsView';
import { ELKPDGameView } from './components/ELKPDGameView';
import { EvaluasiView } from './components/EvaluasiView';
import { AnalyticsPortfolioView } from './components/AnalyticsPortfolioView';
import { SCHOOL_INFO } from './data/curriculumAndTraceability';

export default function App() {
  const {
    store,
    a11y,
    setA11y,
    updateProfile,
    markStageCompleted,
    recordFormative,
    saveELKPD,
    saveReflection,
    recordQuizAttempt,
    recordGameScore,
    resetProgress,
  } = useMPIStore();

  const [activeSection, setActiveSection] = useState<AppSection>('beranda');
  const [selectedIktp, setSelectedIktp] = useState<IKTPCode>('1.1.1');

  const handleOpenUnit = (iktp: IKTPCode) => {
    setSelectedIktp(iktp);
    setActiveSection('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <WorkspaceToolbar
        store={store}
        a11y={a11y}
        onUpdateProfile={updateProfile}
        onUpdateA11y={setA11y}
      />

      <main className="flex-1 pb-12">
        {activeSection === 'beranda' && (
          <HomeView
            store={store}
            onNavigate={handleNavigate}
            onOpenUnit={handleOpenUnit}
          />
        )}

        {activeSection === 'materi' && (
          <MateriView
            selectedIktp={selectedIktp}
            onSelectIktp={setSelectedIktp}
            store={store}
            onMarkStage={(iktp, stage) => markStageCompleted(iktp, stage)}
            onRecordFormative={recordFormative}
            onSaveReflection={saveReflection}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'simulasi' && <LabsAndToolsView />}

        {activeSection === 'aktivitas' && (
          <ELKPDGameView
            store={store}
            onSaveELKPD={saveELKPD}
            onRecordGameScore={recordGameScore}
          />
        )}

        {activeSection === 'evaluasi' && (
          <EvaluasiView
            store={store}
            onRecordAttempt={recordQuizAttempt}
            onOpenUnit={handleOpenUnit}
          />
        )}

        {(activeSection === 'analitik' || activeSection === 'kurikulum') && (
          <AnalyticsPortfolioView
            key={activeSection}
            store={store}
            initialSubTab={activeSection === 'kurikulum' ? 'matriks' : 'analitik'}
            onResetProgress={resetProgress}
            onOpenUnit={handleOpenUnit}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <strong>{SCHOOL_INFO.title}</strong> · {SCHOOL_INFO.schoolName} · Pengampu:{' '}
          {SCHOOL_INFO.teacher} · Tahun Ajaran {SCHOOL_INFO.academicYear}
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
