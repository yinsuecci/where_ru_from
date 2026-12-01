import React, { useEffect, useMemo, useState } from 'react';
import { PROVINCES, PROVINCE_REGIONS } from '../data/provinces';
import type { CandidateProvince } from '../types/game';

interface RevealScreenProps {
  guess: CandidateProvince;
  questionCount: number;
  confidence: number;
  submittingFeedback: boolean;
  onRevealOpened: () => void;
  onConfirmCorrect: () => void;
  onSubmitActualProvince: (provinceCode: string) => void;
}

export const RevealScreen: React.FC<RevealScreenProps> = ({
  guess,
  questionCount,
  confidence,
  submittingFeedback,
  onRevealOpened,
  onConfirmCorrect,
  onSubmitActualProvince,
}) => {
  const [stage, setStage] = useState<'suspense' | 'guess' | 'picker'>('suspense');
  const [search, setSearch] = useState('');
  const [selectedCode, setSelectedCode] = useState<string>('');

  const pct = Math.min(99, Math.round(confidence * 100));

  useEffect(() => {
    if (stage !== 'suspense') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setStage('guess');
        onRevealOpened();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [stage, onRevealOpened]);

  const filteredByRegion = useMemo(() => {
    const kw = search.trim().toLowerCase();
    return PROVINCE_REGIONS.map((region) => {
      const items = PROVINCES.filter((p) => {
        if (p.region !== region) return false;
        if (!kw) return true;
        return (
          p.name.includes(kw) ||
          p.pinyin.includes(kw) ||
          p.code.toLowerCase().includes(kw) ||
          region.includes(kw)
        );
      });
      return { region, items };
    }).filter((g) => g.items.length > 0);
  }, [search]);

  if (stage === 'suspense') {
    return (
      <section className="night-stage" aria-label="揭晓">
        <button
          type="button"
          className="night-suspense-btn"
          onClick={() => {
            setStage('guess');
            onRevealOpened();
          }}
        >
          <p className="night-lead">我想我猜到了。</p>
          <span className="night-tap-hint">点击揭晓</span>
        </button>
      </section>
    );
  }

  if (stage === 'picker') {
    return (
      <section className="night-stage" aria-label="选择真实省份">
        <div className="picker-card">
          <h2 className="picker-title">你其实是哪省人？</h2>

          <input
            type="text"
            className="picker-search"
            placeholder="搜索省份"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
          />

          <div className="picker-groups">
            {filteredByRegion.map(({ region, items }) => (
              <div key={region}>
                <div className="picker-region-label">{region}</div>
                <div className="picker-grid">
                  {items.map((p) => (
                    <button
                      key={p.code}
                      type="button"
                      className={`province-pill ${selectedCode === p.code ? 'is-selected' : ''}`}
                      onClick={() => setSelectedCode(p.code)}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="picker-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setStage('guess')}
              disabled={submittingFeedback}
            >
              返回
            </button>
            <button
              type="button"
              className="btn-primary"
              style={{ flex: 1, minHeight: 48 }}
              disabled={!selectedCode || submittingFeedback}
              onClick={() => onSubmitActualProvince(selectedCode)}
            >
              {submittingFeedback ? '保存中…' : '确认'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="night-stage" aria-label="猜测揭晓">
      <p className="night-guess-prefix">你是</p>
      <h2 className="night-guess-province">{guess.provinceName}人。</h2>
      <p className="night-guess-meta">
        {questionCount} 题 · {pct}%
      </p>

      <div className="night-actions">
        <button
          type="button"
          className="btn-primary"
          disabled={submittingFeedback}
          onClick={onConfirmCorrect}
        >
          {submittingFeedback ? '记录中…' : '猜中了'}
        </button>
        <button
          type="button"
          className="btn-night-outline"
          disabled={submittingFeedback}
          onClick={() => setStage('picker')}
        >
          猜错了
        </button>
      </div>
    </section>
  );
};
