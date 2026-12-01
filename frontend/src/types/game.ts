export type QuestionCategory =
  | 'food'
  | 'dialect'
  | 'climate'
  | 'habit'
  | 'festival'
  | 'memory';

export interface QuestionOption {
  id: string;
  label: string;
}

export interface QuestionDTO {
  id: string;
  category: QuestionCategory;
  categoryLabel: string;
  text: string;
  options: QuestionOption[];
}

export interface CandidateProvince {
  provinceCode: string;
  provinceName: string;
  probability: number;
  clueBadge?: string;
}

export interface DecisiveClue {
  questionId: string;
  questionText: string;
  optionLabel: string;
  impactNote: string;
  strength: 'high' | 'medium';
}

export interface StatsResponse {
  totalSessions: number;
  completedSessions: number;
  hitRate: number;
  questionCount: number;
  totalDataUpdates: number;
}

export interface CreateSessionResponse {
  sessionId: string;
  questionIndex: number;
  maxQuestions: number;
  confidence: number;
  question: QuestionDTO;
  topCandidates: CandidateProvince[];
}

export interface AnswerQuestionResponse {
  status: 'question' | 'guess';
  sessionId: string;
  questionIndex: number;
  maxQuestions: number;
  confidence: number;
  nextQuestion?: QuestionDTO;
  guess?: CandidateProvince;
  topCandidates: CandidateProvince[];
  decisiveClues?: DecisiveClue[];
}

export interface FeedbackSummary {
  sessionId: string;
  guessedProvinceCode: string;
  guessedProvinceName: string;
  actualProvinceCode: string;
  actualProvinceName: string;
  isCorrect: boolean;
  rankOfActual: number;
  totalQuestions: number;
  confidence: number;
  provinceDistribution: CandidateProvince[];
  decisiveClues: DecisiveClue[];
}

export interface SubmitFeedbackResponse {
  updated: boolean;
  updatedAnswerCount: number;
  summary: FeedbackSummary;
}

export interface ContributeQuestionRequest {
  category: QuestionCategory;
  text: string;
  options: { label: string }[];
  authorProvinceCode?: string;
}

export interface ContributeQuestionResponse {
  id: string;
  status: 'accepted' | 'pending';
  message: string;
}

export type ApiMode = 'live' | 'mock';

export interface AdminSummary {
  totalSessions: number;
  completedSessions: number;
  hitCount: number;
  missCount: number;
  hitRate: number;
  avgQuestions: number;
  questionCount: number;
  contributionCount: number;
  totalLearnedSamples: number;
}

export interface AdminProvinceStat {
  code: string;
  name: string;
  priorCount: number;
  learnedPrior: number;
  actualCount: number;
  guessedCount: number;
  hitCount: number;
  hitRate: number;
}

export interface AdminFeedbackItem {
  sessionId: string;
  guessedProvinceCode: string;
  guessedProvinceName: string;
  actualProvinceCode: string;
  actualProvinceName: string;
  isCorrect: boolean;
  rankOfActual: number;
  totalQuestions: number;
  confidence: number;
}

export interface AdminProvinceWeight {
  code: string;
  name: string;
  baseWeight: number;
  learnedCount: number;
  totalWeight: number;
  probability: number;
}

export interface AdminQuestionOption {
  id: string;
  label: string;
  totalLearned: number;
  provinces: AdminProvinceWeight[];
}

export interface AdminQuestionItem {
  id: string;
  category: QuestionCategory;
  categoryLabel: string;
  text: string;
  isContributed: boolean;
  authorProvinceCode: string | null;
  totalLearned: number;
  options: AdminQuestionOption[];
}

export interface AdminOverviewResponse {
  summary: AdminSummary;
  provinceStats: AdminProvinceStat[];
  recentFeedback: AdminFeedbackItem[];
  questions: AdminQuestionItem[];
}
