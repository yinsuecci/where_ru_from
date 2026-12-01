import React, { useCallback, useEffect, useState } from 'react';
import { checkBackendHealth, gameApi } from './api/client';
import { AdminDashboard } from './components/AdminDashboard';
import { HowItWorksScreen } from './components/HowItWorksScreen';
import { ContributeModal } from './components/Modals';
import { QuestionScreen } from './components/QuestionScreen';
import { RevealScreen } from './components/RevealScreen';
import { ShareModal } from './components/ShareModal';
import { StartScreen } from './components/StartScreen';
import { SummaryScreen } from './components/SummaryScreen';
import type {
  CandidateProvince,
  ContributeQuestionRequest,
  FeedbackSummary,
  QuestionDTO,
  StatsResponse,
} from './types/game';
import {
  playOptionSelect,
  playReveal,
  playStamp,
  playSuspense,
  playTap,
} from './utils/sound';

type ScreenPhase = 'start' | 'question' | 'reveal' | 'summary' | 'how';

function summarizeOptionForTrail(label: string): string {
  const clean = label.split(/[，,（(！!/]/)[0].trim();
  return clean.length > 7 ? `${clean.slice(0, 7)}…` : clean;
}

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.startsWith('/admin') || window.location.hash === '#admin';
}

export const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState<boolean>(isAdminPath);
  const [phase, setPhase] = useState<ScreenPhase>('start');
  const [prevPhase, setPrevPhase] = useState<ScreenPhase>('start');
  const [stats, setStats] = useState<StatsResponse | null>(null);

  const [sessionId, setSessionId] = useState<string>('');
  const [currentQuestion, setCurrentQuestion] = useState<QuestionDTO | null>(null);
  const [questionIndex, setQuestionIndex] = useState<number>(1);
  const [confidence, setConfidence] = useState<number>(0.03);
  const [clueTrail, setClueTrail] = useState<string[]>([]);
  const [guess, setGuess] = useState<CandidateProvince | null>(null);
  const [summary, setSummary] = useState<FeedbackSummary | null>(null);

  const [loading, setLoading] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showContribute, setShowContribute] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const refreshStats = useCallback(async () => {
    try {
      const data = await gameApi.getStats();
      setStats(data);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    checkBackendHealth().then(() => {
      refreshStats();
    });
  }, [refreshStats]);

  useEffect(() => {
    const syncRoute = () => setIsAdmin(isAdminPath());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-night', !isAdmin && phase === 'reveal');
    return () => {
      document.body.classList.remove('is-night');
    };
  }, [isAdmin, phase]);

  const handleOpenHow = () => {
    playTap();
    setPrevPhase(phase === 'how' ? 'start' : phase);
    setPhase('how');
  };

  const handleBackHome = () => {
    playTap();
    setPhase('start');
    setSummary(null);
    setGuess(null);
    setClueTrail([]);
    refreshStats();
  };

  const handleStart = async () => {
    playTap();
    setLoading(true);
    try {
      const res = await gameApi.createSession();
      setSessionId(res.sessionId);
      setCurrentQuestion(res.question);
      setQuestionIndex(res.questionIndex);
      setConfidence(res.confidence);
      setClueTrail([]);
      setGuess(null);
      setSummary(null);
      setPhase('question');
    } catch {
      showToast('开局失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = useCallback(
    async (optionId: string, optionLabel: string) => {
      if (!currentQuestion || loading) return;
      setLoading(true);
      try {
        const res = await gameApi.answerQuestion(sessionId, currentQuestion.id, optionId);
        setConfidence(res.confidence);
        setQuestionIndex(res.questionIndex);
        setClueTrail((prev) => [...prev, summarizeOptionForTrail(optionLabel)]);

        if (res.status === 'guess' && res.guess) {
          playSuspense();
          setGuess(res.guess);
          setPhase('reveal');
        } else if (res.nextQuestion) {
          playOptionSelect(res.confidence);
          setCurrentQuestion(res.nextQuestion);
        }
      } catch {
        showToast('提交失败，请重试');
      } finally {
        setLoading(false);
      }
    },
    [currentQuestion, loading, sessionId, showToast]
  );

  const handleFeedback = async (isCorrect: boolean, actualProvinceCode: string) => {
    setLoading(true);
    try {
      const res = await gameApi.submitFeedback(sessionId, isCorrect, actualProvinceCode);
      setSummary(res.summary);
      setPhase('summary');
      playStamp();
      refreshStats();
    } catch {
      showToast('保存失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleContributeSubmit = async (payload: ContributeQuestionRequest) => {
    const res = await gameApi.contributeQuestion(payload);
    showToast(res.message);
    refreshStats();
  };

  if (isAdmin) {
    return (
      <div className="app-shell is-admin-shell">
        <AdminDashboard
          onBack={() => {
            window.history.pushState({}, '', '/');
            setIsAdmin(false);
            refreshStats();
          }}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <main className="app-container">
        {phase === 'start' && (
          <StartScreen
            stats={stats}
            loading={loading}
            onStart={handleStart}
            onOpenHow={handleOpenHow}
          />
        )}

        {phase === 'how' && (
          <HowItWorksScreen
            onBack={() => {
              playTap();
              setPhase(prevPhase === 'summary' && summary ? 'summary' : 'start');
            }}
          />
        )}

        {phase === 'question' && currentQuestion && (
          <QuestionScreen
            question={currentQuestion}
            questionIndex={questionIndex}
            confidence={confidence}
            clueTrail={clueTrail}
            submitting={loading}
            onSelectOption={handleSelectOption}
            onBack={handleBackHome}
          />
        )}

        {phase === 'reveal' && guess && (
          <RevealScreen
            guess={guess}
            questionCount={questionIndex}
            confidence={confidence}
            submittingFeedback={loading}
            onRevealOpened={() => playReveal()}
            onConfirmCorrect={() => handleFeedback(true, guess.provinceCode)}
            onSubmitActualProvince={(code) => handleFeedback(code === guess.provinceCode, code)}
          />
        )}

        {phase === 'summary' && summary && (
          <SummaryScreen
            summary={summary}
            onPlayAgain={handleStart}
            onOpenShare={() => {
              playTap();
              setShowShare(true);
            }}
            onOpenContribute={() => {
              playTap();
              setShowContribute(true);
            }}
            onOpenHow={handleOpenHow}
          />
        )}
      </main>

      {showShare && summary && (
        <ShareModal
          summary={summary}
          onClose={() => setShowShare(false)}
          onNotify={showToast}
        />
      )}

      {showContribute && (
        <ContributeModal
          defaultProvinceCode={summary?.actualProvinceCode}
          onClose={() => setShowContribute(false)}
          onSubmit={handleContributeSubmit}
        />
      )}

      {toast && <div className="toast-banner">{toast}</div>}
    </div>
  );
};

export default App;
