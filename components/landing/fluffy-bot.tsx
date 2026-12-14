import { memo } from "react";

export type FluffyMood = "happy" | "focused" | "sleepy" | "excited";

const PUFFS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2;
  return { x: 32 + Math.cos(a) * 21, y: 34 + Math.sin(a) * 19 };
});

export const FluffyBot = memo(function FluffyBot({
  tint,
  mood,
  size = 56,
}: {
  tint: string;
  mood: FluffyMood;
  size?: number;
}) {
  const eye =
    mood === "sleepy" ? (
      <>
        <path d="M22 35q3 2.5 6 0M36 35q3 2.5 6 0" stroke="#7df9ff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </>
    ) : mood === "excited" ? (
      <>
        <path d="M22 36q3-4 6 0M36 36q3-4 6 0" stroke="#7df9ff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        <ellipse cx="25" cy={mood === "focused" ? 35 : 34} rx="3" ry={mood === "focused" ? 2 : 3.6} fill="#7df9ff" />
        <ellipse cx="39" cy={mood === "focused" ? 35 : 34} rx="3" ry={mood === "focused" ? 2 : 3.6} fill="#7df9ff" />
        <circle cx="26" cy="32.5" r="1" fill="#fff" />
        <circle cx="40" cy="32.5" r="1" fill="#fff" />
      </>
    );

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" overflow="visible">
      <line x1="32" y1="14" x2="32" y2="6" stroke="#2a2a2a" strokeWidth="2" />
      <circle cx="32" cy="5" r="3" fill="var(--ichigo-orange)">
        <animate attributeName="opacity" values="1;0.4;1" dur="1.6s" repeatCount="indefinite" />
      </circle>
      <g fill={tint} stroke="#1a1a1a" strokeWidth="2">
        {PUFFS.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="7" />
        ))}
      </g>
      <ellipse cx="32" cy="34" rx="21" ry="19" fill={tint} />
      <rect x="16" y="25" width="32" height="20" rx="10" fill="#14161c" />
      {eye}
      <path d="M29 41q3 2 6 0" stroke="#7df9ff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <ellipse cx="19" cy="44" rx="3" ry="1.6" fill="#ff8fa3" opacity="0.8" />
      <ellipse cx="45" cy="44" rx="3" ry="1.6" fill="#ff8fa3" opacity="0.8" />
      <ellipse cx="24" cy="55" rx="5" ry="3" fill={tint} stroke="#1a1a1a" strokeWidth="2" />
      <ellipse cx="40" cy="55" rx="5" ry="3" fill={tint} stroke="#1a1a1a" strokeWidth="2" />
    </svg>
  );
});
