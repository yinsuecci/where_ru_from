import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { gameApi } from '../api/client';
import { PROVINCES } from '../data/provinces';
import type { AdminOverviewResponse } from '../types/game';

interface AdminDashboardProps {
  onBack: () => void;
}

type AdminTab = 'results' | 'weights' | 'contributions';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [data, setData] = useState<AdminOverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<AdminTab>('results');

  // Filters for weights tab
  const [selectedQId, setSelectedQId] = useState<string>('');
  const [filterProvince, setFilterProvince] = useState<string>('');
  const [onlyActiveProvinces, setOnlyActiveProvinces] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDeleteContribution = async (id: string, text: string) => {
    if (!window.confirm(`确定删除贡献题「${text}」及其学习记录吗？`)) return;
    setDeletingId(id);
    try {
      await gameApi.deleteContribution(id);
      await loadData();
    } catch (err) {
      alert(err instanceof Error ? err.message : '删除失败');
    } finally {
      setDeletingId(null);
    }
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await gameApi.getAdminOverview();
      setData(res);
      setSelectedQId((prev) => prev || res.questions[0]?.id || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : '无法连接后端统计接口');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const selectedQuestion = useMemo(() => {
    if (!data) return null;
    return data.questions.find((q) => q.id === selectedQId) ?? data.questions[0] ?? null;
  }, [data, selectedQId]);

  const displayedProvinces = useMemo(() => {
    if (!data) return [];
    if (!onlyActiveProvinces) return data.provinceStats;
    return data.provinceStats.filter((p) => p.actualCount > 0 || p.guessedCount > 0);
  }, [data, onlyActiveProvinces]);

  const contributedQuestions = useMemo(() => {
    if (!data) return [];
    return data.questions.filter((q) => q.isContributed);
  }, [data]);

  return (
    <div className="admin-container">
      <div className="admin-topbar">
        <div className="admin-topbar-left">
          <button type="button" className="btn-secondary admin-sm-btn" onClick={onBack}>
            ← 返回游戏
          </button>
          <h1 className="admin-title">后台数据看板</h1>
        </div>
        <button
          type="button"
          className="btn-primary admin-sm-btn"
          style={{ width: 'auto', minHeight: 40, fontSize: 14, padding: '8px 18px' }}
          onClick={loadData}
          disabled={loading}
        >
          {loading ? '刷新中…' : '刷新数据'}
        </button>
      </div>

      {error && (
        <div className="admin-card" style={{ textAlign: 'center', color: 'var(--clay)' }}>
          <p style={{ margin: '0 0 12px', fontWeight: 800 }}>加载失败：{error}</p>
          <button type="button" className="btn-secondary" onClick={loadData}>
            重试
          </button>
        </div>
      )}

      {data && (
        <>
          {/* KPI Cards */}
          <div className="admin-kpi-grid">
            <div className="admin-kpi-card">
              <span className="admin-kpi-label">总开局数</span>
              <strong className="admin-kpi-val">{data.summary.totalSessions}</strong>
            </div>
            <div className="admin-kpi-card">
              <span className="admin-kpi-label">已完成反馈</span>
              <strong className="admin-kpi-val">{data.summary.completedSessions}</strong>
              <span className="admin-kpi-sub">
                中 {data.summary.hitCount} / 偏 {data.summary.missCount}
              </span>
            </div>
            <div className="admin-kpi-card">
              <span className="admin-kpi-label">总体命中率</span>
              <strong className="admin-kpi-val is-teal">
                {Math.round(data.summary.hitRate * 100)}%
              </strong>
            </div>
            <div className="admin-kpi-card">
              <span className="admin-kpi-label">平均答题数</span>
              <strong className="admin-kpi-val">{data.summary.avgQuestions}</strong>
            </div>
            <div className="admin-kpi-card">
              <span className="admin-kpi-label">累计学习样本</span>
              <strong className="admin-kpi-val is-accent">
                +{data.summary.totalLearnedSamples}
              </strong>
              <span className="admin-kpi-sub">题库共 {data.summary.questionCount} 题</span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="admin-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'results'}
              className={`admin-tab ${tab === 'results' ? 'is-active' : ''}`}
              onClick={() => setTab('results')}
            >
              测试结果统计
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'weights'}
              className={`admin-tab ${tab === 'weights' ? 'is-active' : ''}`}
              onClick={() => setTab('weights')}
            >
              题目 × 省份当下权重
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'contributions'}
              className={`admin-tab ${tab === 'contributions' ? 'is-active' : ''}`}
              onClick={() => setTab('contributions')}
            >
              用户贡献题 ({contributedQuestions.length})
            </button>
          </div>

          {/* TAB 1: Results & Province Stats */}
          {tab === 'results' && (
            <div className="admin-stack">
              <section className="admin-card">
                <div className="admin-section-head">
                  <h2 className="admin-section-title">最近测试记录</h2>
                  <span className="admin-muted">最近 {data.recentFeedback.length} 局</span>
                </div>

                {data.recentFeedback.length === 0 ? (
                  <p className="admin-empty">暂无已完成的测试反馈记录。</p>
                ) : (
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>结果</th>
                          <th>系统猜测</th>
                          <th>真实省份</th>
                          <th>候选排名</th>
                          <th>答题数</th>
                          <th>确信度</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.recentFeedback.map((item) => (
                          <tr key={item.sessionId}>
                            <td>
                              <span
                                className={`admin-badge ${
                                  item.isCorrect
                                    ? 'is-hit'
                                    : item.rankOfActual <= 3
                                      ? 'is-close'
                                      : 'is-miss'
                                }`}
                              >
                                {item.isCorrect
                                  ? '猜中'
                                  : item.rankOfActual <= 3
                                    ? '差一点'
                                    : '偏离'}
                              </span>
                            </td>
                            <td>
                              <strong>{item.guessedProvinceName}</strong>
                            </td>
                            <td>
                              <strong>{item.actualProvinceName}</strong>
                            </td>
                            <td>第 {item.rankOfActual} 名</td>
                            <td>{item.totalQuestions} 题</td>
                            <td>{Math.round(item.confidence * 100)}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              <section className="admin-card">
                <div className="admin-section-head">
                  <h2 className="admin-section-title">各省测试统计与先验权重</h2>
                  <label className="admin-checkbox">
                    <input
                      type="checkbox"
                      checked={onlyActiveProvinces}
                      onChange={(e) => setOnlyActiveProvinces(e.target.checked)}
                    />
                    <span>仅看有记录省份</span>
                  </label>
                </div>

                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>省份</th>
                        <th>真实玩家数</th>
                        <th>被猜次数</th>
                        <th>猜中次数</th>
                        <th>命中率</th>
                        <th>当下先验权重</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayedProvinces.map((p) => (
                        <tr key={p.code}>
                          <td>
                            <strong>{p.name}</strong>{' '}
                            <span className="admin-code">{p.code}</span>
                          </td>
                          <td>{p.actualCount}</td>
                          <td>{p.guessedCount}</td>
                          <td>{p.hitCount}</td>
                          <td>
                            {p.actualCount > 0 ? (
                              <div className="admin-bar-cell">
                                <div className="admin-mini-bar">
                                  <div
                                    className="admin-mini-bar-fill"
                                    style={{ width: `${Math.round(p.hitRate * 100)}%` }}
                                  />
                                </div>
                                <span>{Math.round(p.hitRate * 100)}%</span>
                              </div>
                            ) : (
                              <span className="admin-muted">—</span>
                            )}
                          </td>
                          <td>
                            {p.priorCount}
                            {p.learnedPrior > 0 && (
                              <span className="admin-learned-tag">+{p.learnedPrior}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: Question -> Province Weight Matrix */}
          {tab === 'weights' && (
            <div className="admin-stack">
              <section className="admin-card">
                <div className="admin-controls-row">
                  <div className="admin-control-group" style={{ flex: 2 }}>
                    <label className="form-label">题目（{data.questions.length}）</label>
                    <select
                      className="form-select"
                      value={selectedQuestion?.id ?? ''}
                      onChange={(e) => setSelectedQId(e.target.value)}
                    >
                      {data.questions.map((q, idx) => (
                        <option key={q.id} value={q.id}>
                          {idx + 1}. [{q.categoryLabel}] {q.text}
                          {q.totalLearned > 0 ? ` (+${q.totalLearned})` : ''}
                          {q.isContributed ? ' [贡献]' : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-control-group" style={{ flex: 1 }}>
                    <label className="form-label">筛选省份</label>
                    <select
                      className="form-select"
                      value={filterProvince}
                      onChange={(e) => setFilterProvince(e.target.value)}
                    >
                      <option value="">全部 34 省</option>
                      {PROVINCES.map((p) => (
                        <option key={p.code} value={p.code}>
                          {p.name} ({p.code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {selectedQuestion && (
                  <div className="admin-q-banner">
                    <span className="admin-badge is-close">{selectedQuestion.categoryLabel}</span>
                    <strong>{selectedQuestion.text}</strong>
                    {selectedQuestion.totalLearned > 0 && (
                      <span className="admin-learned-tag">+{selectedQuestion.totalLearned}</span>
                    )}
                  </div>
                )}

                <p className="admin-formula-note">
                  权重 = 10人先验 + 真实反馈（%）
                </p>

                {selectedQuestion && (
                  <div className="admin-options-grid">
                    {selectedQuestion.options.map((opt, oIdx) => {
                      const list = [...opt.provinces]
                        .filter((p) => !filterProvince || p.code === filterProvince)
                        .sort((a, b) => b.totalWeight - a.totalWeight || b.probability - a.probability);
                      const maxW = Math.max(...opt.provinces.map((p) => p.totalWeight), 1);

                      return (
                        <div key={opt.id} className="admin-option-panel">
                          <div className="admin-option-head">
                            <span className="admin-option-title">
                              选项 {oIdx + 1}：{opt.label}
                            </span>
                            <span className="admin-muted">
                              累计反馈 +{opt.totalLearned}
                            </span>
                          </div>

                          <div className="admin-weight-grid">
                            {list.map((p) => {
                              const intensity = Math.min(1, p.totalWeight / maxW);
                              const isStrong = intensity >= 0.65;
                              const isMed = intensity >= 0.3 && intensity < 0.65;
                              return (
                                <div
                                  key={p.code}
                                  className={`admin-weight-tile ${
                                    isStrong ? 'is-strong' : isMed ? 'is-med' : ''
                                  }`}
                                  title={`${p.name}: 基础 ${p.baseWeight} + 平滑 1 + 学习 ${p.learnedCount} = ${p.totalWeight} (似然 ${Math.round(p.probability * 100)}%)`}
                                >
                                  <div className="admin-wt-top">
                                    <span className="admin-wt-name">{p.name}</span>
                                    {p.learnedCount > 0 && (
                                      <span className="admin-learned-tag">+{p.learnedCount}</span>
                                    )}
                                  </div>
                                  <div className="admin-wt-bottom">
                                    <strong>{p.totalWeight}</strong>
                                    <span>{Math.round(p.probability * 100)}%</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* TAB 3: User Contributions */}
          {tab === 'contributions' && (
            <section className="admin-card">
              <div className="admin-section-head">
                <h2 className="admin-section-title">用户贡献的题目</h2>
                <span className="admin-muted">共 {contributedQuestions.length} 题</span>
              </div>

              {contributedQuestions.length === 0 ? (
                <p className="admin-empty">目前还没有玩家提交新题目。</p>
              ) : (
                <div className="admin-stack">
                  {contributedQuestions.map((q) => (
                    <div key={q.id} className="admin-option-panel">
                      <div className="admin-option-head">
                        <div>
                          <span className="admin-badge is-close" style={{ marginRight: 8 }}>
                            {q.categoryLabel}
                          </span>
                          <strong>{q.text}</strong>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span className="admin-muted">
                            {q.authorProvinceCode ? `来自 ${q.authorProvinceCode} · ` : ''}
                            +{q.totalLearned}
                          </span>
                          <button
                            type="button"
                            className="admin-del-btn"
                            disabled={deletingId === q.id}
                            onClick={() => handleDeleteContribution(q.id, q.text)}
                          >
                            {deletingId === q.id ? '删除中…' : '删除'}
                          </button>
                        </div>
                      </div>
                      <div className="picker-grid">
                        {q.options.map((o) => (
                          <span key={o.id} className="clue-trail-chip">
                            {o.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
};
