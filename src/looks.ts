export const LOOK = {
  from: "2026-11-22",
  rotation: ["kalighat-pat", "temple-mural", "tanjore-gold", "kalighat-pat", "cinematic-2-5d", "pichwai-night", "golden-hour"],
} as const;

export function lookFor(n: number, date: string): string | undefined {
  if (date < LOOK.from || n < 1) return undefined;
  return LOOK.rotation[(n - 1) % LOOK.rotation.length];
}
