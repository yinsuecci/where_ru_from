import React, { useEffect, useMemo, useState } from 'react';
import type { FeedbackSummary } from '../types/game';
import {
  buildShareText,
  downloadSummaryCardPng,
  getShareCardBlob,
  getShareCardDataUrl,
} from '../utils/shareCard';

interface ShareModalProps {
  summary: FeedbackSummary;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

async function copyImageSafe(summary: FeedbackSummary): Promise<boolean> {
  try {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') return false;
    const blob = await getShareCardBlob(summary);
    if (!blob) return false;
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  } catch {
    return false;
  }
}

export const ShareModal: React.FC<ShareModalProps> = ({ summary, onClose, onNotify }) => {
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [hint, setHint] = useState<string>('');

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return window.location.origin;
  }, []);

  const shareText = useMemo(() => buildShareText(summary), [summary]);

  useEffect(() => {
    setPreviewUrl(getShareCardDataUrl(summary));
  }, [summary]);

  const handleWeChat = async () => {
    const imgCopied = await copyImageSafe(summary);
    if (!imgCopied) {
      downloadSummaryCardPng(summary);
    }
    await copyTextSafe(`${shareText} ${shareUrl}`);
    const msg = imgCopied
      ? '已复制卡片，去微信粘贴即可'
      : '已保存卡片并复制文案，去微信发送即可';
    setHint(msg);
    onNotify(msg);
  };

  const handleQQ = async () => {
    await copyTextSafe(`${shareText} ${shareUrl}`);
    const qqUrl = `https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(
      shareUrl
    )}&title=${encodeURIComponent('猜猜你是哪省人')}&summary=${encodeURIComponent(shareText)}`;
    window.open(qqUrl, '_blank', 'noopener,noreferrer');
    setHint('已打开 QQ 分享页，同时已复制文案备用');
    onNotify('已打开 QQ 转发');
  };

  const handleBilibili = async () => {
    const biliText = `${shareText} #猜猜你是哪省人# ${shareUrl}`;
    await copyTextSafe(biliText);
    downloadSummaryCardPng(summary);
    window.open('https://t.bilibili.com/', '_blank', 'noopener,noreferrer');
    const msg = '已保存卡片并复制文案，去 B 站粘贴发布';
    setHint(msg);
    onNotify(msg);
  };

  const handleTelegram = () => {
    const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(
      shareUrl
    )}&text=${encodeURIComponent(shareText)}`;
    window.open(tgUrl, '_blank', 'noopener,noreferrer');
    onNotify('已打开 Telegram 转发');
  };

  const handleX = () => {
    const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      `${shareText} #猜猜你是哪省人`
    )}&url=${encodeURIComponent(shareUrl)}`;
    window.open(xUrl, '_blank', 'noopener,noreferrer');
    onNotify('已打开 X 转发');
  };

  const handleSavePng = () => {
    downloadSummaryCardPng(summary);
    onNotify('转发卡已保存');
  };

  const handleCopyImage = async () => {
    const ok = await copyImageSafe(summary);
    if (ok) {
      onNotify('转发卡图片已复制');
    } else {
      downloadSummaryCardPng(summary);
      onNotify('当前浏览器不支持复制图片，已为你直接保存');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="转发结果卡">
      <div className="modal-card share-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">转发风物卡</h3>
          <button type="button" className="kg-icon-btn" onClick={onClose} aria-label="关闭">
            ×
          </button>
        </div>

        {/* Live preview of the generated postcard */}
        <div className="share-preview-box">
          {previewUrl ? (
            <img src={previewUrl} alt="风物转发卡预览" className="share-preview-img" />
          ) : (
            <div className="share-preview-loading">正在绘制转发卡…</div>
          )}
        </div>

        {/* 5 Platforms Row */}
        <div className="share-platforms" role="group" aria-label="选择转发平台">
          <button type="button" className="share-plat-btn" onClick={handleWeChat}>
            <span className="share-plat-icon is-wx" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.5 4C5.4 4 2 6.8 2 10.2c0 1.9 1.1 3.7 2.8 4.8l-.7 2.2 2.4-1.2c.9.3 1.9.4 3 .4.3 0 .6 0 .9-.1-.2-.6-.4-1.2-.4-1.9 0-3.1 2.9-5.6 6.5-5.6.3 0 .6 0 .9.1C16.7 6.1 13.4 4 9.5 4zm-2.4 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4.8 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM16.5 10c-3.1 0-5.5 2.1-5.5 4.7s2.4 4.7 5.5 4.7c.8 0 1.6-.1 2.3-.4l1.9 1-.5-1.8c1.1-.9 1.8-2.1 1.8-3.5 0-2.6-2.4-4.7-5.5-4.7zm-1.8 4.1a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7zm3.6 0a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7z" />
              </svg>
            </span>
            <span>微信</span>
          </button>

          <button type="button" className="share-plat-btn" onClick={handleQQ}>
            <span className="share-plat-icon is-qq" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.5c-3.6 0-6 2.8-6 6.7 0 .8.1 1.6.3 2.3-1.2 1.2-2.2 2.9-2.2 4.3 0 .8.4 1.3.9 1.3.7 0 1.4-.9 1.9-1.7.5.9 1.3 1.7 2.3 2.1-.6.4-1.2 1-1.2 1.6 0 .8 1.2 1.4 3 1.4.4 0 .7 0 1-.1.3.1.6.1 1 .1 1.8 0 3-.6 3-1.4 0-.6-.6-1.2-1.2-1.6 1-.4 1.8-1.2 2.3-2.1.5.8 1.2 1.7 1.9 1.7.5 0 .9-.5.9-1.3 0-1.4-1-3.1-2.2-4.3.2-.7.3-1.5.3-2.3 0-3.9-2.4-6.7-6-6.7z" />
              </svg>
            </span>
            <span>QQ</span>
          </button>

          <button type="button" className="share-plat-btn" onClick={handleBilibili}>
            <span className="share-plat-icon is-bili" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="6.5" width="18" height="12.5" rx="3.5" />
                <path d="M8 3.5l2.5 3M16 3.5l-2.5 3" />
                <path d="M8.5 11.5v2M15.5 11.5v2" />
              </svg>
            </span>
            <span>B站</span>
          </button>

          <button type="button" className="share-plat-btn" onClick={handleTelegram}>
            <span className="share-plat-icon is-tg" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.2 4.6L2.9 11.7c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.4c.2.6.1.9.8.9.5 0 .8-.2 1.1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.7-1.4zM9.2 14.3l8.9-5.6c.4-.3.8-.1.5.2l-7.2 6.5-.3 3.2-1.9-4.3z" />
              </svg>
            </span>
            <span>TG</span>
          </button>

          <button type="button" className="share-plat-btn" onClick={handleX}>
            <span className="share-plat-icon is-x" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </span>
            <span>X</span>
          </button>
        </div>

        {hint && <p className="share-hint-note">{hint}</p>}

        <div className="share-quick-actions">
          <button type="button" className="btn-secondary" style={{ flex: 1 }} onClick={handleCopyImage}>
            复制卡片
          </button>
          <button type="button" className="btn-primary" style={{ flex: 1, minHeight: 46 }} onClick={handleSavePng}>
            保存图片
          </button>
        </div>
      </div>
    </div>
  );
};
