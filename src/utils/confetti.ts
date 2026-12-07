import confetti from 'canvas-confetti';

const WEDDING_COLORS = ['#065F46', '#F4B8C1', '#EBD6BC', '#C8A152', '#0D7A5F'];

export function fireWeddingConfetti(intensity: 'soft' | 'celebration' = 'celebration') {
  if (intensity === 'soft') {
    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.65 },
      colors: WEDDING_COLORS,
      scalar: 0.95,
    });
    return;
  }

  const end = Date.now() + 1400;
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 58,
      origin: { x: 0.05, y: 0.68 },
      colors: WEDDING_COLORS,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 58,
      origin: { x: 0.95, y: 0.68 },
      colors: WEDDING_COLORS,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}

