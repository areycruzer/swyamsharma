// The same ordered 4 by 4 Bayer pattern and blue palette as the footer Earth.
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const PALETTE = ["deep", "ocean", "light", "cloud"] as const;

// Connected segments trace the bends of a capital S in the 40px pixel grid.
const points = [[30, 8], [17, 8], [10, 12], [10, 16], [15, 19], [24, 20], [29, 24], [28, 28], [22, 31], [9, 31]];

function insideMark(x: number, y: number) {
  return points.slice(1).some(([endX, endY], index) => {
    const [startX, startY] = points[index];
    const dx = endX - startX;
    const dy = endY - startY;
    const fraction = Math.max(0, Math.min(1, ((x - startX) * dx + (y - startY) * dy) / (dx * dx + dy * dy)));
    return (x - startX - fraction * dx) ** 2 + (y - startY - fraction * dy) ** 2 <= 8;
  });
}

export const pixelPaths = PALETTE.map(() => "");

for (let y = 0; y < 40; y++) {
  for (let x = 0; x < 40; x++) {
    const front = insideMark(x + 0.5, y + 0.5);
    const side = insideMark(x - 1.5, y - 1.5);
    if (!front && !side) continue;

    const threshold = (DITHER[(y % 4) * 4 + x % 4] + 0.5) / 16;
    const light = 1 - (x / 40 * 0.65 + y / 40 * 0.35);
    if (front && threshold > 0.84 + light * 0.14) continue;

    const shade = front
      ? Math.min(3, Math.floor(0.45 + light * 2.5 + threshold))
      : threshold > 0.8 ? 1 : 0;
    pixelPaths[shade] += `M${x} ${y}h1v1h-1z`;
  }
}
