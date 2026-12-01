import type { FeedbackSummary } from '../types/game';

const STRATA_COLORS = [
  { fill: '#FF8559', bg: '#FFF1EB' },
  { fill: '#FFC233', bg: '#FFF8E3' },
  { fill: '#28C2B0', bg: '#E7FAF7' },
  { fill: '#F26CA7', bg: '#FEEEf5' },
  { fill: '#9B72F2', bg: '#F3EEFF' },
];

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function truncateText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let s = text;
  while (s.length > 1 && ctx.measureText(`${s}…`).width > maxWidth) {
    s = s.slice(0, -1);
  }
  return `${s}…`;
}

export function buildShareText(summary: FeedbackSummary): string {
  const pct = Math.round(summary.confidence * 100);
  const verdict = summary.isCorrect
    ? `居然猜中了（确信度 ${pct}%）`
    : `猜我是${summary.guessedProvinceName}人，其实我是${summary.actualProvinceName}人`;
  return `我刚玩了「猜猜你是哪省人」，系统用了 ${summary.totalQuestions} 道题，${verdict}！你也来测测它几题能猜出你的老家？`;
}

export function renderShareCardCanvas(summary: FeedbackSummary): HTMLCanvasElement {
  const width = 720;
  const rows = summary.provinceDistribution.slice(0, 4);
  const clues = summary.decisiveClues.slice(0, 2);
  const height = 650 + rows.length * 48 + (clues.length > 0 ? 52 + clues.length * 56 : 0);
  const dpr = 2;

  const canvas = document.createElement('canvas');
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.scale(dpr, dpr);

  // 1. Vibrant sunlit sunset background + colorful watercolor glows
  ctx.fillStyle = '#FFF3E2';
  ctx.fillRect(0, 0, width, height);

  const glow1 = ctx.createRadialGradient(110, 120, 10, 110, 120, 340);
  glow1.addColorStop(0, 'rgba(255, 162, 86, 0.44)');
  glow1.addColorStop(1, 'rgba(255, 162, 86, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  const glow2 = ctx.createRadialGradient(width - 90, height - 140, 10, width - 90, height - 140, 360);
  glow2.addColorStop(0, 'rgba(40, 194, 176, 0.28)');
  glow2.addColorStop(1, 'rgba(40, 194, 176, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // 2. Main crisp white travel ticket card
  const cardX = 36;
  const cardY = 38;
  const cardW = width - 72;
  const cardH = height - 92;

  ctx.save();
  ctx.shadowColor = 'rgba(214, 98, 52, 0.16)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  drawRoundRect(ctx, cardX, cardY, cardW, cardH, 26);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  // Top vibrant airmail stripe clipped to card
  ctx.save();
  drawRoundRect(ctx, cardX, cardY, cardW, cardH, 26);
  ctx.clip();
  const stripeColors = ['#FF6B4A', '#FFFFFF', '#1DB4A3', '#FFFFFF', '#FFB72B', '#FFFFFF'];
  for (let sx = cardX - 40; sx < cardX + cardW + 40; sx += 24) {
    const idx = Math.floor((sx - cardX + 40) / 24) % stripeColors.length;
    ctx.fillStyle = stripeColors[(idx + stripeColors.length) % stripeColors.length];
    ctx.beginPath();
    ctx.moveTo(sx, cardY);
    ctx.lineTo(sx + 18, cardY);
    ctx.lineTo(sx + 8, cardY + 9);
    ctx.lineTo(sx - 10, cardY + 9);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 3. Top-left minimal label & top-right circular postmark + wavy cancel lines
  ctx.textAlign = 'left';
  ctx.fillStyle = '#A6988D';
  ctx.font = '700 13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('猜猜你是哪省人 · 风物邮笺', cardX + 34, cardY + 46);

  // Postmark circle
  const pmX = cardX + cardW - 62;
  const pmY = cardY + 56;
  ctx.save();
  ctx.strokeStyle = 'rgba(201, 145, 106, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.arc(pmX, pmY, 27, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(pmX, pmY, 20, 0, Math.PI * 2);
  ctx.stroke();
  // Wavy cancellation lines to the left of postmark
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(pmX - 66, pmY + i * 7);
    ctx.quadraticCurveTo(pmX - 54, pmY + i * 7 - 3, pmX - 42, pmY + i * 7);
    ctx.quadraticCurveTo(pmX - 36, pmY + i * 7 + 2, pmX - 31, pmY + i * 7);
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(154, 120, 94, 0.72)';
  ctx.font = '800 10px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(summary.actualProvinceCode, pmX, pmY + 4);
  ctx.restore();

  // 4. Giant result province + tilted stamp
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7C6E63';
  ctx.font = '700 17px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('系统判定你是', width / 2, cardY + 106);

  ctx.fillStyle = '#4A3E35';
  ctx.font = '900 58px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(`${summary.guessedProvinceName}人。`, width / 2, cardY + 174);

  const stampText = summary.isCorrect
    ? '猜中了'
    : summary.rankOfActual <= 3
      ? '差一点'
      : '被骗了';
  const stampStroke = summary.isCorrect
    ? '#1DB4A3'
    : summary.rankOfActual <= 3
      ? '#FFB72B'
      : '#FF4D6D';
  const stampFill = summary.isCorrect
    ? '#E3F9F6'
    : summary.rankOfActual <= 3
      ? '#FFF6DC'
      : '#FFE8EE';

  ctx.save();
  ctx.translate(width / 2, cardY + 218);
  ctx.rotate((-2.5 * Math.PI) / 180);
  drawRoundRect(ctx, -60, -20, 120, 40, 10);
  ctx.fillStyle = stampFill;
  ctx.fill();
  ctx.strokeStyle = stampStroke;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.fillStyle = stampStroke;
  ctx.font = '800 21px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(stampText, 0, 8);
  ctx.restore();

  // Stat summary pill
  const statText = summary.isCorrect
    ? `实际：${summary.actualProvinceName}  ·  ${summary.totalQuestions} 题  ·  确信度 ${Math.round(summary.confidence * 100)}%`
    : `实际：${summary.actualProvinceName}（第 ${summary.rankOfActual} 候选）  ·  ${summary.totalQuestions} 题`;
  ctx.font = '700 14px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  const statW = Math.min(cardW - 80, ctx.measureText(statText).width + 34);
  drawRoundRect(ctx, width / 2 - statW / 2, cardY + 258, statW, 32, 16);
  ctx.fillStyle = '#F6EFE6';
  ctx.fill();
  ctx.fillStyle = '#7C6E63';
  ctx.fillText(statText, width / 2, cardY + 279);

  // Dashed divider
  let curY = cardY + 318;
  ctx.save();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = 'rgba(154, 120, 94, 0.28)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, curY);
  ctx.lineTo(cardX + cardW - 34, curY);
  ctx.stroke();
  ctx.restore();

  // 5. Strata section (地域分布)
  const secX = cardX + 34;
  curY += 32;
  drawRoundRect(ctx, secX, curY - 17, 94, 26, 13);
  ctx.fillStyle = '#F6EBE1';
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4A3E35';
  ctx.font = '800 13.5px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('· 地域分布', secX + 12, curY);

  const barW = cardW - 68;
  curY += 20;
  rows.forEach((item, idx) => {
    const palette = STRATA_COLORS[idx % STRATA_COLORS.length];
    const barH = 40;
    const pct = Math.max(3, Math.round(item.probability * 100));
    const fillW = Math.max(76, (barW * Math.min(pct, 100)) / 100);

    drawRoundRect(ctx, secX, curY, barW, barH, 10);
    ctx.fillStyle = palette.bg;
    ctx.fill();

    drawRoundRect(ctx, secX, curY, fillW, barH, 10);
    ctx.fillStyle = palette.fill;
    ctx.fill();

    ctx.fillStyle = '#4A3E35';
    ctx.font = '800 14.5px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${item.provinceName}  ${pct}%`, secX + 14, curY + 25);

    if (item.clueBadge) {
      ctx.font = '700 12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
      const badge = truncateText(ctx, item.clueBadge, 180);
      const tw = ctx.measureText(badge).width;
      const pillW = tw + 20;
      const pillX = secX + barW - pillW - 10;
      drawRoundRect(ctx, pillX, curY + 8, pillW, 24, 12);
      ctx.fillStyle = 'rgba(255, 253, 249, 0.9)';
      ctx.fill();
      ctx.fillStyle = '#7C6E63';
      ctx.textAlign = 'center';
      ctx.fillText(badge, pillX + pillW / 2, curY + 24);
    }

    curY += barH + 8;
  });

  // 6. Decisive clues excerpt (关键线索)
  if (clues.length > 0) {
    curY += 16;
    drawRoundRect(ctx, secX, curY - 17, 94, 26, 13);
    ctx.fillStyle = '#F6EBE1';
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#4A3E35';
    ctx.font = '800 13.5px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('· 关键线索', secX + 12, curY);
    curY += 18;

    clues.forEach((clue) => {
      drawRoundRect(ctx, secX, curY, barW, 48, 12);
      ctx.fillStyle = '#FAF4EC';
      ctx.fill();

      ctx.fillStyle = '#A6988D';
      ctx.font = '500 12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(truncateText(ctx, clue.questionText, barW - 28), secX + 14, curY + 19);

      ctx.fillStyle = '#4A3E35';
      ctx.font = '800 13.5px "Noto Sans SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(truncateText(ctx, `「${clue.optionLabel}」`, barW - 28), secX + 14, curY + 38);

      curY += 56;
    });
  }

  // 7. Invite footer strip inside card
  const footY = cardY + cardH - 34;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#A6988D';
  ctx.font = '600 13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('「测测系统几道题能猜出你的老家」', width / 2, footY);

  // Outer subtle brand stamp
  ctx.fillStyle = '#B2A397';
  ctx.font = '600 12px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('where_ru_from · 猜猜你是哪省人', width / 2, height - 22);

  return canvas;
}

export function getShareCardDataUrl(summary: FeedbackSummary): string {
  return renderShareCardCanvas(summary).toDataURL('image/png');
}

export async function getShareCardBlob(summary: FeedbackSummary): Promise<Blob | null> {
  const canvas = renderShareCardCanvas(summary);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export function downloadSummaryCardPng(summary: FeedbackSummary): void {
  const url = getShareCardDataUrl(summary);
  const link = document.createElement('a');
  link.download = `猜猜你是哪省人-${summary.actualProvinceName}.png`;
  link.href = url;
  link.click();
}
