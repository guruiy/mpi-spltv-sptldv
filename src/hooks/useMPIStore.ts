import { useEffect, useState } from 'react';
import {
  AccessibilitySettings,
  ClassRoom,
  ELKPDSubmission,
  IKTPCode,
  LeaderboardEntry,
  MPIStoreState,
  QuizAttemptSummary,
  ReflectionEntry,
} from '../types/mpi';

const STORAGE_KEY = 'mpi_spl_sptl_sman1pgb_v1';
const A11Y_KEY = 'mpi_spl_sptl_a11y_v1';

const DEFAULT_STORE: MPIStoreState = {
  profile: {
    id: 'siswa-default',
    name: 'Siswa Kelas X',
    classroom: 'X.5',
    createdAt: new Date().toISOString(),
  },
  completedUnits: [],
  completedStages: {},
  formativeScores: {},
  elkpdSubmissions: {},
  reflections: {},
  quizHistory: [],
  xp: 0,
  gameHighScore: 0,
  badges: [],
  leaderboard: [],
};

const DEFAULT_A11Y: AccessibilitySettings = {
  theme: 'light',
  fontSize: 'md',
  highContrast: false,
  reduceMotion: false,
};

function computeBadges(state: MPIStoreState): string[] {
  const badges = new Set<string>(state.badges);
  if (state.completedUnits.includes('1.1.1') && state.completedUnits.includes('1.1.2')) {
    badges.add('Penakluk SPLTV');
  }
  if (state.completedUnits.includes('1.2.1') && state.completedUnits.includes('1.2.2')) {
    badges.add('Navigator DHP SPtLDV');
  }
  if (Object.values(state.elkpdSubmissions).filter((e) => e?.completed).length >= 3) {
    badges.add('Eksplorator E-LKPD');
  }
  if (state.quizHistory.some((q) => q.scoreNormalized >= 80)) {
    badges.add('Master Evaluasi >= 80');
  }
  if (state.gameHighScore >= 300) {
    badges.add('Juara Arena Koordinat');
  }
  if (Object.keys(state.reflections).length >= 4) {
    badges.add('Pemikir Reflektif');
  }
  return Array.from(badges);
}

function syncLeaderboard(state: MPIStoreState): LeaderboardEntry[] {
  const bestQuiz =
    state.quizHistory.length > 0
      ? Math.max(...state.quizHistory.map((q) => q.scoreNormalized))
      : 0;
  const entryId = `${state.profile.name.trim().toLowerCase()}_${state.profile.classroom}`;
  const updatedEntry: LeaderboardEntry = {
    id: entryId,
    studentName: state.profile.name.trim() || 'Siswa Kelas X',
    classroom: state.profile.classroom,
    xp: state.xp,
    bestQuizScore: bestQuiz,
    badgesCount: state.badges.length,
    updatedAt: new Date().toISOString(),
  };
  const filtered = state.leaderboard.filter((e) => e.id !== entryId);
  return [...filtered, updatedEntry].sort((a, b) => b.xp - a.xp).slice(0, 15);
}

export function useMPIStore() {
  const [store, setStore] = useState<MPIStoreState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_STORE, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STORE;
  });

  const [a11y, setA11y] = useState<AccessibilitySettings>(() => {
    try {
      const raw = localStorage.getItem(A11Y_KEY);
      if (raw) {
        return { ...DEFAULT_A11Y, ...JSON.parse(raw) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_A11Y;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore quota errors
    }
  }, [store]);

  useEffect(() => {
    try {
      localStorage.setItem(A11Y_KEY, JSON.stringify(a11y));
    } catch {
      // ignore
    }
    const root = document.documentElement;
    if (a11y.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');

    root.classList.remove('a11y-font-sm', 'a11y-font-md', 'a11y-font-lg');
    root.classList.add(`a11y-font-${a11y.fontSize}`);

    if (a11y.highContrast) root.classList.add('a11y-high-contrast');
    else root.classList.remove('a11y-high-contrast');

    if (a11y.reduceMotion) root.classList.add('a11y-reduce-motion');
    else root.classList.remove('a11y-reduce-motion');
  }, [a11y]);

  const updateProfile = (name: string, classroom: ClassRoom) => {
    setStore((prev) => {
      const next: MPIStoreState = {
        ...prev,
        profile: {
          ...prev.profile,
          name: name.trim() || 'Siswa Kelas X',
          classroom,
        },
      };
      next.leaderboard = syncLeaderboard(next);
      return next;
    });
  };

  const markStageCompleted = (iktp: IKTPCode, stageKey: string, xpGain = 25) => {
    setStore((prev) => {
      const fullKey = `${iktp}_${stageKey}`;
      const already = prev.completedStages[fullKey];
      const nextStages = { ...prev.completedStages, [fullKey]: true };
      const allThreeDone =
        nextStages[`${iktp}_memahami`] &&
        nextStages[`${iktp}_mengaplikasi`] &&
        nextStages[`${iktp}_merefleksi`];

      const completedUnits =
        allThreeDone && !prev.completedUnits.includes(iktp)
          ? [...prev.completedUnits, iktp]
          : prev.completedUnits;

      const next: MPIStoreState = {
        ...prev,
        completedStages: nextStages,
        completedUnits,
        xp: prev.xp + (already ? 0 : xpGain),
      };
      next.badges = computeBadges(next);
      next.leaderboard = syncLeaderboard(next);
      return next;
    });
  };

  const recordFormative = (iktp: IKTPCode, correct: number, total: number) => {
    setStore((prev) => {
      const existing = prev.formativeScores[iktp];
      const isImprovement = !existing || correct > existing.correct;
      const next: MPIStoreState = {
        ...prev,
        formativeScores: {
          ...prev.formativeScores,
          [iktp]: {
            correct: Math.max(existing?.correct ?? 0, correct),
            total,
          },
        },
        xp: prev.xp + (isImprovement ? 30 : 5),
      };
      next.badges = computeBadges(next);
      next.leaderboard = syncLeaderboard(next);
      return next;
    });
  };

  const saveELKPD = (submission: ELKPDSubmission) => {
    setStore((prev) => {
      const wasDone = prev.elkpdSubmissions[submission.lkpdId]?.completed;
      const next: MPIStoreState = {
        ...prev,
        elkpdSubmissions: {
          ...prev.elkpdSubmissions,
          [submission.lkpdId]: submission,
        },
        xp: prev.xp + (!wasDone && submission.completed ? 60 : 10),
      };
      next.badges = computeBadges(next);
      next.leaderboard = syncLeaderboard(next);
      return next;
    });
  };

  const saveReflection = (entry: ReflectionEntry) => {
    setStore((prev) => {
      const existed = Boolean(prev.reflections[entry.iktp]);
      const next: MPIStoreState = {
        ...prev,
        reflections: {
          ...prev.reflections,
          [entry.iktp]: entry,
        },
        xp: prev.xp + (existed ? 5 : 35),
      };
      next.badges = computeBadges(next);
      next.leaderboard = syncLeaderboard(next);
      return next;
    });
  };

  const recordQuizAttempt = (attempt: QuizAttemptSummary) => {
    setStore((prev) => {
      const bonus = attempt.scoreNormalized >= 75 ? 100 : 45;
      const next: MPIStoreState = {
        ...prev,
        quizHistory: [attempt, ...prev.quizHistory].slice(0, 20),
        xp: prev.xp + bonus,
      };
      next.badges = computeBadges(next);
      next.leaderboard = syncLeaderboard(next);
      return next;
    });
  };

  const recordGameScore = (score: number) => {
    setStore((prev) => {
      const next: MPIStoreState = {
        ...prev,
        gameHighScore: Math.max(prev.gameHighScore, score),
        xp: prev.xp + Math.min(80, Math.max(15, Math.round(score / 10))),
      };
      next.badges = computeBadges(next);
      next.leaderboard = syncLeaderboard(next);
      return next;
    });
  };

  const resetProgress = () => {
    setStore((prev) => ({
      ...DEFAULT_STORE,
      profile: prev.profile,
      leaderboard: prev.leaderboard.filter(
        (e) => e.id !== `${prev.profile.name.trim().toLowerCase()}_${prev.profile.classroom}`
      ),
    }));
  };

  return {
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
  };
}
