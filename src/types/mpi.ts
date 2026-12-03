export type ClassRoom = 'X.5' | 'X.6' | 'X.7' | 'X.8';

export type IKTPCode = '1.1.1' | '1.1.2' | '1.2.1' | '1.2.2';

export type AppSection =
  | 'beranda'
  | 'materi'
  | 'simulasi'
  | 'aktivitas'
  | 'evaluasi'
  | 'analitik'
  | 'kurikulum';

export type LearningDepthStage = 'memahami' | 'mengaplikasi' | 'merefleksi';

export type DifferentiationTrack = 'reguler' | 'dukungan' | 'pengayaan';

export type QuestionType =
  | 'pg_tunggal'
  | 'pg_kompleks'
  | 'benar_salah'
  | 'menjodohkan'
  | 'isian_singkat'
  | 'uraian';

export type CognitiveLevel = 'C3' | 'C4' | 'C5' | 'C6';

export type DifficultyLevel = 'Mudah' | 'Sedang' | 'Sulit';

export interface MatchingPair {
  id: string;
  prompt: string;
  correctMatchId: string;
}

export interface MatchingOption {
  id: string;
  label: string;
}

export interface RubricCriterion {
  criterion: string;
  maxPoints: number;
  descriptor: string;
}

export interface QuizQuestion {
  id: string;
  numberLabel: string;
  iktp: IKTPCode;
  type: QuestionType;
  cognitiveLevel: CognitiveLevel;
  difficulty: DifficultyLevel;
  indicator: string;
  stem: string;
  contextTable?: {
    headers: string[];
    rows: string[][];
  };
  // pg_tunggal & pg_kompleks
  options?: { id: string; text: string }[];
  correctOptionId?: string;
  correctOptionIds?: string[];
  // benar_salah
  correctBool?: boolean;
  // menjodohkan
  matchingPairs?: MatchingPair[];
  matchingOptions?: MatchingOption[];
  // isian_singkat
  acceptedShortAnswers?: string[];
  shortAnswerPlaceholder?: string;
  // uraian
  rubric?: RubricCriterion[];
  expectedKeywords?: string[];
  modelAnswer?: string;
  // scoring & feedback
  maxRawScore: number;
  correctFeedback: string;
  wrongFeedback: string;
  solutionSteps: string[];
}

export interface StudentProfile {
  id: string;
  name: string;
  classroom: ClassRoom;
  createdAt: string;
}

export interface QuizAttemptSummary {
  id: string;
  timestamp: string;
  studentName: string;
  classroom: ClassRoom;
  mode: 'sumatif' | 'adaptif';
  scoreNormalized: number;
  totalRawScore: number;
  maxRawScore: number;
  durationSeconds: number;
  iktpAccuracy: Record<IKTPCode, { earned: number; possible: number; percentage: number }>;
  cognitiveAccuracy: Record<CognitiveLevel, { earned: number; possible: number }>;
}

export interface ELKPDSubmission {
  lkpdId: 'eks_4_1' | 'eks_4_2' | 'eks_4_3';
  completed: boolean;
  score: number;
  maxScore: number;
  savedAt: string;
  notes: string;
}

export interface ReflectionEntry {
  iktp: IKTPCode;
  understandingRating: number; // 1..5
  keyTakeaway: string;
  stillConfused: string;
  updatedAt: string;
}

export interface LeaderboardEntry {
  id: string;
  studentName: string;
  classroom: ClassRoom;
  xp: number;
  bestQuizScore: number;
  badgesCount: number;
  updatedAt: string;
}

export interface MPIStoreState {
  profile: StudentProfile;
  completedUnits: IKTPCode[];
  completedStages: Record<string, boolean>; // `${iktp}_${stage}`
  formativeScores: Partial<Record<IKTPCode, { correct: number; total: number }>>;
  elkpdSubmissions: Partial<Record<'eks_4_1' | 'eks_4_2' | 'eks_4_3', ELKPDSubmission>>;
  reflections: Partial<Record<IKTPCode, ReflectionEntry>>;
  quizHistory: QuizAttemptSummary[];
  xp: number;
  gameHighScore: number;
  badges: string[];
  leaderboard: LeaderboardEntry[];
}

export interface AccessibilitySettings {
  theme: 'light' | 'dark';
  fontSize: 'sm' | 'md' | 'lg';
  highContrast: boolean;
  reduceMotion: boolean;
}
