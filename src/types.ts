export interface VideoData {
  id: string;
  title: string;
  caseName: string;
  location: string;
  duration: string;
  projectedCtr: string;
  avdForecast: string;
  channelScore: number;
  status: 'optimal' | 'needs_tweaks' | 'high_risk';
}

export interface HookCritique {
  timeframe: string;
  score: number;
  retentionEstimate: string;
  strengths: string[];
  weaknesses: string[];
  growthHack: {
    title: string;
    description: string;
    currentAudio: string;
    proposedAudio: string;
    expectedGain: string;
  };
}

export interface TensionPoint {
  timestamp: string;
  seconds: number;
  label: string;
  tensionLevel: number; // 0 - 100
  type: 'peak' | 'lull' | 'steady' | 'cliffhanger';
  description: string;
  editSuggestion: string;
  audioAdjustment: string;
}

export interface SafetyCheckItem {
  category: string;
  status: 'passed' | 'warning' | 'flagged';
  riskLevel: 'Low' | 'Medium' | 'High';
  details: string;
  recommendation: string;
}

export interface TitleOption {
  id: string;
  title: string;
  angle: 'Mysterious' | 'Psychological' | 'Analytical' | 'High-Stakes' | 'Investigative';
  ctrRating: string;
  curiosityScore: number;
  rationale: string;
}

export interface ThumbnailConcept {
  id: string;
  name: string;
  composition: string;
  focalPoint: string;
  lightingAndAtmosphere: string;
  textOverlay: string;
  ctrBoost: string;
  bgGradient: string;
  badge: string;
}

export interface SeoPackage {
  description: string;
  keywords: string[];
  chapters: {
    timestamp: string;
    title: string;
    hookScore: string;
  }[];
}
