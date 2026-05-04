export interface AssessmentInput {
  bodyAreas: string[];
  duration: number;
  severity: number;
  itching: number;
  age: number;
  gender: string;
  region: string;
  fever: boolean;
}

export interface DiseaseScore {
  disease: string;
  score: number;
}

export interface AssessmentResult {
  scores: DiseaseScore[];
  topDisease: string;
  confidence: number;
}

export interface ModelInfo {
  algorithm: string;
  version: string;
  diseases: string[];
}

export interface DiseaseInfo {
  displayName: string;
  description: string;
  treatments: string[];
  prevention: string[];
  severityLabel: string;
}
