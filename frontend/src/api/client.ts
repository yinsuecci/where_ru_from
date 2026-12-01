import type {
  AdminOverviewResponse,
  AnswerQuestionResponse,
  ApiMode,
  ContributeQuestionRequest,
  ContributeQuestionResponse,
  CreateSessionResponse,
  StatsResponse,
  SubmitFeedbackResponse,
} from '../types/game';
import { mockEngine } from './mockEngine';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '/api';
const FORCE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

let detectedMode: ApiMode | null = FORCE_MOCK ? 'mock' : null;

function setMode(mode: ApiMode) {
  detectedMode = mode;
}

async function fetchJson<T>(path: string, init?: RequestInit, timeoutMs = 3500): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function checkBackendHealth(): Promise<ApiMode> {
  if (FORCE_MOCK) {
    setMode('mock');
    return 'mock';
  }
  try {
    await fetchJson<{ status: string }>('/health', { method: 'GET' }, 1500);
    setMode('live');
    return 'live';
  } catch {
    setMode('mock');
    return 'mock';
  }
}

async function withFallback<T>(
  liveFn: () => Promise<T>,
  mockFn: () => Promise<T>
): Promise<T> {
  if (detectedMode === 'mock') {
    return mockFn();
  }
  try {
    const result = await liveFn();
    setMode('live');
    return result;
  } catch {
    setMode('mock');
    return mockFn();
  }
}

export const gameApi = {
  getStats(): Promise<StatsResponse> {
    return withFallback(
      () => fetchJson<StatsResponse>('/stats', { method: 'GET' }),
      () => mockEngine.getStats()
    );
  },

  createSession(): Promise<CreateSessionResponse> {
    return withFallback(
      () =>
        fetchJson<CreateSessionResponse>('/sessions', {
          method: 'POST',
          body: JSON.stringify({}),
        }),
      () => mockEngine.createSession()
    );
  },

  answerQuestion(
    sessionId: string,
    questionId: string,
    optionId: string
  ): Promise<AnswerQuestionResponse> {
    if (sessionId.startsWith('mock_')) {
      setMode('mock');
      return mockEngine.answerQuestion(sessionId, questionId, optionId);
    }
    return withFallback(
      () =>
        fetchJson<AnswerQuestionResponse>(`/sessions/${encodeURIComponent(sessionId)}/answer`, {
          method: 'POST',
          body: JSON.stringify({ questionId, optionId }),
        }),
      () => mockEngine.answerQuestion(sessionId, questionId, optionId)
    );
  },

  submitFeedback(
    sessionId: string,
    isCorrect: boolean,
    actualProvinceCode: string
  ): Promise<SubmitFeedbackResponse> {
    if (sessionId.startsWith('mock_')) {
      setMode('mock');
      return mockEngine.submitFeedback(sessionId, isCorrect, actualProvinceCode);
    }
    return withFallback(
      () =>
        fetchJson<SubmitFeedbackResponse>(`/sessions/${encodeURIComponent(sessionId)}/feedback`, {
          method: 'POST',
          body: JSON.stringify({ isCorrect, actualProvinceCode }),
        }),
      () => mockEngine.submitFeedback(sessionId, isCorrect, actualProvinceCode)
    );
  },

  contributeQuestion(
    payload: ContributeQuestionRequest
  ): Promise<ContributeQuestionResponse> {
    return withFallback(
      () =>
        fetchJson<ContributeQuestionResponse>('/questions', {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
      () => mockEngine.contributeQuestion(payload)
    );
  },

  getAdminOverview(): Promise<AdminOverviewResponse> {
    return fetchJson<AdminOverviewResponse>('/admin/overview', { method: 'GET' }, 8000);
  },

  deleteContribution(id: string): Promise<{ deleted: boolean; id: string }> {
    return fetchJson<{ deleted: boolean; id: string }>(
      `/admin/contributions/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      5000
    );
  },
};
