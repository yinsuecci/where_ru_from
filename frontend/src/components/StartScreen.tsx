import React from 'react';
import type { StatsResponse } from '../types/game';

interface StartScreenProps {
  stats: StatsResponse | null;
  loading: boolean;
  onStart: () => void;
  onOpenHow: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  stats,
  loading,
  onStart,
  onOpenHow,
}) => {
  return (
    <section className="start-screen" aria-label="开始页面">
      <div className="start-postcard">
        <svg className="postmark-ornament" viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="30" stroke="#FF6B4A" strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="40" cy="40" r="22" stroke="#1DB4A3" strokeWidth="1.2" />
          <text x="40" y="43" textAnchor="middle" fill="#FF6B4A" fontSize="8" fontWeight="900">
            CHINA · 34
          </text>
        </svg>

        <div className="mascot-wrap" aria-hidden="true">
          <svg viewBox="0 0 160 130" width="140" height="118" fill="none">
            <circle cx="116" cy="30" r="18" fill="#FFC83D" />
            <path d="M14 96 Q52 52 94 84 T148 76 L148 112 L14 112 Z" fill="#FFAE70" />
            <path d="M12 104 Q48 70 86 96 T148 92 L148 114 L12 114 Z" fill="#FF7B54" />
            <path
              d="M26 74 Q56 62 78 44"
              stroke="#1DB4A3"
              strokeWidth="2.6"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
            <g transform="translate(74, 22) rotate(-8)">
              <path
                d="M4 22 L48 5 L29 35 L18 25 Z"
                fill="#FFFFFF"
                stroke="#2C1D17"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M48 5 L18 25 L20 35 L26 28"
                fill="#FFE0B5"
                stroke="#2C1D17"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </g>
            <path
              d="M34 32 L37 39.5 L44.5 42.5 L37 45.5 L34 53 L31 45.5 L23.5 42.5 L31 39.5 Z"
              fill="#FFB72B"
            />
          </svg>
        </div>

        <h1 className="hero-title">
          <span className="hl-mark">猜猜你是哪省人</span>
        </h1>

        <button
          type="button"
          className="btn-primary"
          style={{ marginTop: 14 }}
          onClick={onStart}
          disabled={loading}
        >
          {loading ? '准备中…' : '开始'}
        </button>
      </div>

      <div className="social-proof">
        <span>
          总测试人数：<strong>{stats ? stats.totalSessions.toLocaleString() : '—'}</strong> 人
        </span>
        <span>·</span>
        <button type="button" className="inline-text-link" onClick={onOpenHow}>
          原理揭秘
        </button>
      </div>
    </section>
  );
};
