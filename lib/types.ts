export interface ScorecardDimension {
  name: string;
  score: number;
  explanation: string;
  emoji: string;
}

export interface Scorecard {
  handle: string;
  dimensions: ScorecardDimension[];
}

export const REQUIRED_DIMENSIONS = [
  "Hook Quality",
  "Posting Consistency",
  "Engagement Potential",
  "Content-Market Fit",
  "Trend Awareness",
] as const;
