export interface Score {
  value: number;
  label: string;
  band: string;
  confidence: string;
  justification: string;
}

export interface Evidence {
  quote: string;
  signal: 'positive' | 'negative' | 'neutral';
  dimension: string;
  interpretation: string;
}

export interface KpiMapping {
  kpi: string;
  evidence: string;
  systemOrPersonal: string;
}

export interface Gap {
  dimension: string;
  detail: string;
}

export interface FollowUpQuestion {
  question: string;
  targetGap: string;
  lookingFor: string;
}

export interface AnalysisResult {
  score: Score;
  evidence: Evidence[];
  kpiMapping: KpiMapping[];
  gaps: Gap[];
  followUpQuestions: FollowUpQuestion[];
}
