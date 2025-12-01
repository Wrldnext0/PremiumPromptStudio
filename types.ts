export interface TechnicalDetails {
  lighting: string[];
  camera: string[];
  vfx: string[];
}

export interface PromptResult {
  analysis: string;
  imagePrompts: string[];
  videoPrompts: string[];
  technicalDetails: TechnicalDetails;
  trendingTags: string[];
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
