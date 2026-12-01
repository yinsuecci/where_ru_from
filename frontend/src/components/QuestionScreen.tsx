import React, { useEffect, useState } from 'react';
import type { QuestionCategory, QuestionDTO } from '../types/game';

interface QuestionScreenProps {
  question: QuestionDTO;
  questionIndex: number;
  confidence: number;
  clueTrail: string[];
  submitting: boolean;
  onSelectOption: (optionId: string, optionLabel: string) => void;
  onBack: () => void;
}

const CATEGORY_STYLE: Record<QuestionCategory, { bg: string; icon: string }> = {
  food: { bg: '#FF6B4A', icon: '食' },
  dialect: { bg: '#1DB4A3', icon: '语' },
  climate: { bg: '#FFB72B', icon: '季' },
  habit: { bg: '#9B5DE5', icon: '习' },
  festival: { bg: '#FF4D6D', icon: '节' },
  memory: { bg: '#3A86FF', icon: '忆' },
};

function getConfidenceColor(pct: number): string {
  if (pct >= 72) return '#FF4D6D';
  if (pct >= 48) return '#FF6B4A';
  if (pct >= 24) return '#FFB72B';
  return '#1DB4A3';
}

export const QuestionScreen: React.FC<QuestionScreenProps> = ({
  question,
  questionIndex,
  confidence,
  clueTrail,
  submitting,
  onSelectOption,
  onBack,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const pct = Math.min(99, Math.max(3, Math.round(confidence * 100)));
  const catStyle = CATEGORY_STYLE[question.category] ?? CATEGORY_STYLE.habit;

  useEffect(() => {
    setSelectedId(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [question.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (submitting) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const num = Number(e.key);
      if (num >= 1 && num <= question.options.length) {
        const opt = question.options[num - 1];
        if (opt) {
          setSelectedId(opt.id);
          onSelectOption(opt.id, opt.label);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [question, submitting, onSelectOption]);

  const handleClick = (optionId: string, optionLabel: string) => {
    if (submitting) return;
    setSelectedId(optionId);
    onSelectOption(optionId, optionLabel);
  };

  return (
    <section style={{ width: '100%' }} aria-label="答题页面">
      <div className="quiz-header-row">
        <button type="button" className="subtle-back-link" onClick={onBack} aria-label="返回">
          ‹
        </button>

        <div className="compass-badge">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FF6B4A"
            strokeWidth="2.2"
            style={{ transform: `rotate(${Math.min(180, pct * 1.8)}deg)`, transition: 'transform 0.6s ease' }}
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <polygon points="12,6 14.5,12 12,18 9.5,12" fill="#FF6B4A" />
          </svg>
          <span className="q-counter">Q.{questionIndex}</span>
        </div>

        <div className="confidence-track-wrap">
          <div
            className="confidence-track"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="confidence-fill"
              style={{
                width: `${pct}%`,
                backgroundColor: getConfidenceColor(pct),
              }}
            />
          </div>
        </div>

        <span className={`confidence-pct ${pct >= 72 ? 'is-high' : ''}`}>{pct}%</span>
      </div>

      {clueTrail.length > 0 && (
        <div className="clue-trail" aria-label="线索">
          {clueTrail.slice(-3).map((tag, i) => (
            <span key={`${tag}-${i}`} className="clue-trail-chip">
              {tag}
            </span>
          ))}
        </div>
      )}

      <article key={question.id} className="paper-card">
        <svg className="postmark-ornament" viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="28" stroke="#FF6B4A" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="40" y="43" textAnchor="middle" fill="#FF6B4A" fontSize="10" fontWeight="900">
            No.{String(questionIndex).padStart(2, '0')}
          </text>
        </svg>

        <div className="question-meta">
          <span className="cat-badge">
            <span className="cat-icon-circle" style={{ backgroundColor: catStyle.bg }}>
              {catStyle.icon}
            </span>
            <span>{question.categoryLabel}</span>
          </span>
        </div>
        <h2 className="question-text">{question.text}</h2>
      </article>

      <div key={question.id} className="options-stack" role="list">
        {question.options.map((opt, idx) => (
          <button
            key={`${question.id}-${opt.id}`}
            type="button"
            className={`option-btn ${selectedId === opt.id ? 'is-selected' : ''}`}
            disabled={submitting}
            onClick={() => handleClick(opt.id, opt.label)}
          >
            <span>{opt.label}</span>
            <span className="option-key" aria-hidden="true">
              {idx + 1}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
