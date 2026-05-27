export function getScoreColorClass(score: number): string {
  if (score <= 4) return "text-red-400 bg-red-500/10 border-red-500/30";
  if (score <= 7) return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
  return "text-green-400 bg-green-500/10 border-green-500/30";
}

export function getScoreRingClass(score: number): string {
  if (score <= 4) return "from-red-500/20 to-red-600/5";
  if (score <= 7) return "from-yellow-500/20 to-yellow-600/5";
  return "from-green-500/20 to-green-600/5";
}
