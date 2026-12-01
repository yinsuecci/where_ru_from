import React from 'react';
import type { FeedbackSummary } from '../types/game';

interface SummaryScreenProps {
  summary: FeedbackSummary;
  onPlayAgain: () => void;
  onOpenShare: () => void;
  onOpenContribute: () => void;
  onOpenHow: () => void;
}

const STRATA_PALETTE = [
  { fill: 'var(--strata-1)', bg: 'var(--strata-1-bg)' },
  { fill: 'var(--strata-2)', bg: 'var(--strata-2-bg)' },
  { fill: 'var(--strata-3)', bg: 'var(--strata-3-bg)' },
  { fill: 'var(--strata-4)', bg: 'var(--strata-4-bg)' },
  { fill: 'var(--strata-5)', bg: 'var(--strata-5-bg)' },
];

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  summary,
  onPlayAgain,
  onOpenShare,
  onOpenContribute,
  onOpenHow,
}) => {
  const stampLabel = summary.isCorrect
    ? '猜中了'
    : summary.rankOfActual <= 3
      ? '差一点'
      : '被骗了';

  const stampClass = summary.isCorrect
    ? 'is-hit'
    : summary.rankOfActual <= 3
      ? 'is-close'
      : '';

  const topSum = summary.provinceDistribution.reduce((acc, item) => acc + item.probability, 0);
  const remainingPct = Math.max(0, Math.round((1 - topSum) * 100));

  return (
    <section style={{ width: '100%' }} aria-label="结果">
      <article className="paper-card">
        <svg className="postmark-ornament" viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="28" stroke="#1DB4A3" strokeWidth="1.6" strokeDasharray="3 3" />
          <text x="40" y="43" textAnchor="middle" fill="#1DB4A3" fontSize="9.5" fontWeight="900">
            {summary.actualProvinceCode}
          </text>
        </svg>

        <div className="result-header">
          <h2 className="result-big-province">{summary.guessedProvinceName}人。</h2>

          <div>
            <span className={`stamp-badge ${stampClass}`}>{stampLabel}</span>
          </div>

          <p className="result-actual-line">
            {summary.isCorrect
              ? `实际：${summary.actualProvinceName}`
              : `实际：${summary.actualProvinceName}（第 ${summary.rankOfActual} 候选）`}
          </p>

          <div className="data-updated-pill">
            <span>✓</span>
            <span>已更新至题库</span>
          </div>
        </div>

        <div className="sketch-divider" />

        <div>
          <div className="hl-tag">地域分布</div>
          <div className="strata-list">
            {summary.provinceDistribution.map((item, idx) => {
              const palette = STRATA_PALETTE[idx % STRATA_PALETTE.length];
              const pct = Math.max(2, Math.round(item.probability * 100));
              const isActual = item.provinceCode === summary.actualProvinceCode;
              return (
                <div
                  key={item.provinceCode}
                  className={`strata-row ${isActual ? 'is-actual' : ''}`}
                  style={{ backgroundColor: palette.bg }}
                >
                  <div
                    className="strata-fill"
                    style={{
                      width: `${Math.min(100, Math.max(18, pct))}%`,
                      backgroundColor: palette.fill,
                    }}
                  />
                  <span className="strata-label">
                    <span>{item.provinceName}</span>
                    <span className="strata-pct">{pct}%</span>
                  </span>
                  {item.clueBadge ? (
                    <span className="strata-clue-pill" title={item.clueBadge}>
                      {item.clueBadge}
                    </span>
                  ) : null}
                </div>
              );
            })}

            {remainingPct > 0 ? (
              <div className="strata-row is-hatched">
                <span className="strata-label" style={{ color: 'var(--ink-soft)' }}>
                  其他
                </span>
                <span className="strata-pct" style={{ position: 'relative', zIndex: 2 }}>
                  {remainingPct}%
                </span>
              </div>
            ) : null}
          </div>
        </div>

        {summary.decisiveClues.length > 0 ? (
          <>
            <div className="sketch-divider" />
            <div>
              <div className="hl-tag">关键线索</div>
              <div className="clues-list">
                {summary.decisiveClues.slice(0, 3).map((clue) => (
                  <div key={clue.questionId} className="clue-item">
                    <span className="clue-q">{clue.questionText}</span>
                    <span className="clue-a">{clue.optionLabel}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : null}

        <div className="result-actions">
          <button type="button" className="btn-primary" onClick={onPlayAgain}>
            再玩一次
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenShare}>
            转发结果卡
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenContribute}>
            贡献新题
          </button>
        </div>

        <div className="sketch-divider" style={{ margin: '20px 0 14px' }} />

        <footer className="author-footer">
          <div className="author-links">
            <a
              href="https://x.com/yinsuecci"
              target="_blank"
              rel="noopener noreferrer"
              className="author-link"
            >
              X @yinsuecci
            </a>
            <a
              href="https://github.com/yinsuecci/yinsuecci"
              target="_blank"
              rel="noopener noreferrer"
              className="author-link"
            >
              GitHub
            </a>
          </div>
          <button type="button" className="inline-text-link" onClick={onOpenHow}>
            原理揭秘
          </button>
        </footer>
      </article>
    </section>
  );
};
