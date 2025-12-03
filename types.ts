export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  TOPIC_SELECTION = 'TOPIC_SELECTION',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface TopicSuggestion {
  topic: string;
  reason: string;
}

export interface ViralAnalysis {
  hookStrategy: string;
  pacingStyle: string;
  retentionTechniques: string[];
  emotionalArc: string;
  engagementScore: number; // 0-100 estimate
  structureBreakdown: {
    sectionName: string;
    purpose: string;
    percentageOfDuration: number;
  }[];
  suggestedTopics: TopicSuggestion[];
}

export interface ScriptSection {
  sectionTitle: string;
  visualCue: string;
  audioScript: string;
  estimatedDuration: string;
}

export interface GeneratedScript {
  title: string;
  thumbnailIdea: string;
  sections: ScriptSection[];
}

// LocalStorage에 저장할 데이터 타입
export interface SavedData {
  analysis: ViralAnalysis | null;
  script: GeneratedScript | null;
  lastUpdated: number; // timestamp
}