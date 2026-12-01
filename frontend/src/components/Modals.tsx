import React, { useState } from 'react';
import { PROVINCES } from '../data/provinces';
import type { ContributeQuestionRequest, QuestionCategory } from '../types/game';

interface ContributeModalProps {
  defaultProvinceCode?: string;
  onClose: () => void;
  onSubmit: (payload: ContributeQuestionRequest) => Promise<void>;
}

const CATEGORY_OPTIONS: { value: QuestionCategory; label: string }[] = [
  { value: 'food', label: '饮食口味' },
  { value: 'dialect', label: '方言词汇' },
  { value: 'climate', label: '气候体感' },
  { value: 'habit', label: '生活习惯' },
  { value: 'festival', label: '节庆习俗' },
  { value: 'memory', label: '童年与日常' },
];

export const ContributeModal: React.FC<ContributeModalProps> = ({
  defaultProvinceCode = '',
  onClose,
  onSubmit,
}) => {
  const [category, setCategory] = useState<QuestionCategory>('dialect');
  const [text, setText] = useState('');
  const [options, setOptions] = useState(['', '', '']);
  const [authorProvinceCode, setAuthorProvinceCode] = useState(defaultProvinceCode);
  const [submitting, setSubmitting] = useState(false);

  const handleOptionChange = (idx: number, val: string) => {
    setOptions((prev) => prev.map((item, i) => (i === idx ? val : item)));
  };

  const handleAddOption = () => {
    if (options.length < 5) setOptions((prev) => [...prev, '']);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = options.map((s) => s.trim()).filter(Boolean);
    if (!text.trim() || cleaned.length < 2) return;
    setSubmitting(true);
    try {
      await onSubmit({
        category,
        text: text.trim(),
        options: cleaned.map((label) => ({ label })),
        authorProvinceCode: authorProvinceCode || undefined,
      });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="贡献新题">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">贡献新题</h3>
          <button type="button" className="kg-icon-btn" onClick={onClose} aria-label="关闭">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label">分类</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value as QuestionCategory)}
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">题目</label>
            <input
              type="text"
              className="form-input"
              placeholder="输入简短题目"
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label">选项</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {options.map((opt, idx) => (
                <input
                  key={idx}
                  type="text"
                  className="form-input"
                  placeholder={`选项 ${idx + 1}`}
                  value={opt}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                  required={idx < 2}
                />
              ))}
            </div>
            {options.length < 5 ? (
              <button
                type="button"
                className="btn-secondary"
                style={{ marginTop: 8, minHeight: 36, fontSize: 13, padding: '6px 12px' }}
                onClick={handleAddOption}
              >
                + 添加选项
              </button>
            ) : null}
          </div>

          <div className="form-field">
            <label className="form-label">你的省份（可选）</label>
            <select
              className="form-select"
              value={authorProvinceCode}
              onChange={(e) => setAuthorProvinceCode(e.target.value)}
            >
              <option value="">不填</option>
              {PROVINCES.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ maxWidth: 'none', minHeight: 50, marginTop: 6 }}
            disabled={submitting || !text.trim() || options.filter((o) => o.trim()).length < 2}
          >
            {submitting ? '提交中…' : '提交'}
          </button>
        </form>
      </div>
    </div>
  );
};
