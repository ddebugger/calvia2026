import { WEDDING_INFO } from '../data/weddingData';

interface BoardingPassOptions {
  guestName: string;
  partySize: number;
  seatCode: string;
}

export function downloadBoardingPassPNG({
  guestName,
  partySize,
  seatCode,
}: BoardingPassOptions) {
  const canvas = document.createElement('canvas');
  const width = 1400;
  const height = 620;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Outer warm cream background
  ctx.fillStyle = '#FAF5EE';
  ctx.fillRect(0, 0, width, height);

  // Ticket rounded shadow card
  const pad = 28;
  const cardX = pad;
  const cardY = pad;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;
  const stubX = width - 390;

  // Main Beige Card Body
  ctx.save();
  roundRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fillStyle = '#FDF9F2';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#C8A152';
  ctx.stroke();
  ctx.clip();

  // Top Emerald Header Bar
  const headerH = 104;
  const headerGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
  headerGrad.addColorStop(0, '#043D2D');
  headerGrad.addColorStop(0.65, '#065F46');
  headerGrad.addColorStop(1, '#043D2D');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(cardX, cardY, cardW, headerH);

  // Gold accent line under header
  ctx.fillStyle = '#C8A152';
  ctx.fillRect(cardX, cardY + headerH, cardW, 4);

  // Soft blush radial glow bottom-right of main section
  const blushGrad = ctx.createRadialGradient(stubX - 90, cardY + cardH - 60, 20, stubX - 90, cardY + cardH - 60, 280);
  blushGrad.addColorStop(0, 'rgba(244, 184, 193, 0.35)');
  blushGrad.addColorStop(1, 'rgba(244, 184, 193, 0)');
  ctx.fillStyle = blushGrad;
  ctx.fillRect(cardX, cardY + headerH, stubX - cardX, cardH - headerH);

  // Stub subtle beige-blush tint
  ctx.fillStyle = '#F5EAE0';
  ctx.fillRect(stubX, cardY + headerH + 4, cardX + cardW - stubX, cardH - headerH - 4);

  // Header Text (Left)
  ctx.fillStyle = '#F5E6D3';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('LOVE CLASS  •  BOARDING PASS', cardX + 46, cardY + 54);
  ctx.fillStyle = '#F4B8C1';
  ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THE NWENJOH & MBUNWE FAMILIES INVITE YOU', cardX + 46, cardY + 82);

  // Header Text (Stub Right)
  ctx.fillStyle = '#E2C278';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`FLIGHT ${WEDDING_INFO.flightNumber}`, stubX + 36, cardY + 52);
  ctx.fillStyle = '#F5E6D3';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PRIORITY VIP PASS', stubX + 36, cardY + 78);

  // Couple Names in main section
  ctx.fillStyle = '#043D2D';
  ctx.font = 'italic 700 58px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${WEDDING_INFO.groom}  &  ${WEDDING_INFO.bride}`, cardX + 46, cardY + 194);

  // Decorative divider
  ctx.strokeStyle = '#E6D2B8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 46, cardY + 220);
  ctx.lineTo(stubX - 48, cardY + 220);
  ctx.stroke();

  // Passenger Name & Info Grid
  drawLabelValue(ctx, 'PASSENGER / GUEST', guestName.toUpperCase() || 'HONORED GUEST', cardX + 46, cardY + 266, '#043D2D', 26);
  drawLabelValue(ctx, 'DATE', WEDDING_INFO.shortDate, cardX + 46, cardY + 356, '#065F46', 24);
  drawLabelValue(ctx, 'SOLEMNISATION', WEDDING_INFO.solemnisationTime, cardX + 275, cardY + 356, '#065F46', 24);
  drawLabelValue(ctx, 'RECEPTION', WEDDING_INFO.receptionTime, cardX + 515, cardY + 356, '#065F46', 24);
  drawLabelValue(ctx, 'PARTY', `${partySize} ${partySize === 1 ? 'GUEST' : 'GUESTS'}`, cardX + 735, cardY + 356, '#065F46', 24);

  // Venue Pill
  roundRect(ctx, cardX + 46, cardY + 412, stubX - cardX - 94, 58, 14);
  ctx.fillStyle = '#065F46';
  ctx.fill();
  ctx.fillStyle = '#FAF5EE';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `VENUE:  ${WEDDING_INFO.venue.name.toUpperCase()}, ${WEDDING_INFO.venue.city.toUpperCase()}`,
    cardX + 72,
    cardY + 448
  );

  // Color swatches legend at bottom left
  const swatchY = cardY + 516;
  ctx.fillStyle = '#4D5E55';
  ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('WEDDING COLORS:', cardX + 46, swatchY + 5);

  const swatches = [
    { color: '#065F46', label: 'Emerald Green', x: cardX + 215 },
    { color: '#EBD6BC', label: 'Beige', x: cardX + 395 },
    { color: '#F4B8C1', label: 'Blush Pink', x: cardX + 510 },
  ];
  swatches.forEach((s) => {
    ctx.beginPath();
    ctx.arc(s.x, swatchY, 11, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#C8A152';
    ctx.stroke();

    ctx.fillStyle = '#18241E';
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(s.label, s.x + 20, swatchY + 5);
  });

  // Passport Stamp Circle on Main Area
  ctx.save();
  ctx.translate(stubX - 135, cardY + 268);
  ctx.rotate(-0.14);
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(200, 161, 82, 0.75)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.setLineDash([4, 4]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#065F46';
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NGAOUNDÉRÉ', 0, -14);
  ctx.font = '700 18px "Cormorant Garamond", serif';
  ctx.fillText('NGE • CM', 0, 8);
  ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('19 DEC 2026', 0, 26);
  ctx.restore();
  ctx.textAlign = 'left';

  // Perforated vertical divider line
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = '#C9B193';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(stubX, cardY + headerH + 14);
  ctx.lineTo(stubX, cardY + cardH - 14);
  ctx.stroke();
  ctx.restore();

  // Stub Content (Right)
  drawLabelValue(ctx, 'PASSENGER', (guestName || 'HONORED GUEST').slice(0, 22), stubX + 36, cardY + 170, '#043D2D', 20);
  drawLabelValue(ctx, 'CLASS / SEAT', `LOVE CLASS • ${seatCode}`, stubX + 36, cardY + 245, '#065F46', 18);
  drawLabelValue(ctx, 'DESTINATION', 'NGAOUNDÉRÉ (NGE)', stubX + 36, cardY + 320, '#065F46', 18);
  drawLabelValue(ctx, 'DIRECTIVES', '+237 670 741 078', stubX + 36, cardY + 392, '#18241E', 16);

  // Decorative Vector Barcode on Stub
  const barX = stubX + 36;
  const barY = cardY + 448;
  const barW = 285;
  const barH = 62;
  ctx.fillStyle = '#043D2D';
  let cursor = barX;
  const seed = (guestName + seatCode).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 1926);
  let i = 0;
  while (cursor < barX + barW) {
    const w = ((seed + i * 17) % 4) + 2;
    const gap = ((seed + i * 11) % 3) + 2;
    if (cursor + w <= barX + barW) {
      ctx.fillRect(cursor, barY, w, barH);
    }
    cursor += w + gap;
    i++;
  }
  ctx.fillStyle = '#4D5E55';
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`#CALVIA2026  •  CALVIA.CM  •  ${seatCode}`, barX, barY + barH + 22);

  ctx.restore();

  // Semi-circle ticket punch notches at perforation top and bottom
  ctx.fillStyle = '#FAF5EE';
  ctx.beginPath();
  ctx.arc(stubX, cardY, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(stubX, cardY + cardH, 16, 0, Math.PI * 2);
  ctx.fill();

  const link = document.createElement('a');
  const safeName = (guestName || 'guest').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.download = `CalVia2026-Boarding-Pass-${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function drawLabelValue(
  ctx: CanvasRenderingContext2D,
  label: string,
  value: string,
  x: number,
  y: number,
  color: string,
  size: number
) {
  ctx.fillStyle = '#7A6C5D';
  ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(label, x, y);
  ctx.fillStyle = color;
  ctx.font = `700 ${size}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(value, x, y + size + 8);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

