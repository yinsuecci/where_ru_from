import React from 'react';

interface HowItWorksScreenProps {
  onBack: () => void;
}

export const HowItWorksScreen: React.FC<HowItWorksScreenProps> = ({ onBack }) => {
  return (
    <section style={{ width: '100%' }} aria-label="原理揭秘">
      <article className="paper-card">
        <div className="how-head">
          <button type="button" className="subtle-back-link" onClick={onBack} aria-label="返回">
            ‹
          </button>
          <h2 className="how-title">原理揭秘</h2>
        </div>

        <div className="how-steps">
          <div className="how-step">
            <span className="how-num">01</span>
            <div>
              <h3 className="how-step-title">10 人先验</h3>
              <p className="how-step-desc">每题对全国 34 省预设 10 人初始分布。</p>
            </div>
          </div>

          <div className="how-step">
            <span className="how-num">02</span>
            <div>
              <h3 className="how-step-title">动态追问</h3>
              <p className="how-step-desc">贝叶斯实时更新概率，按信息增益选下一题。</p>
            </div>
          </div>

          <div className="how-step">
            <span className="how-num">03</span>
            <div>
              <h3 className="how-step-title">反馈自学习</h3>
              <p className="how-step-desc">每次真实省份反馈 +1 写入题库，越猜越准。</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 22, display: 'flex', justifyContent: 'center' }}>
          <button type="button" className="btn-primary" onClick={onBack}>
            返回
          </button>
        </div>
      </article>
    </section>
  );
};
