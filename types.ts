
export type Grade = '9' | '10';

export type Subject = 'Science' | 'Maths' | 'SST';

export type Language = 'en' | 'hi';

export interface SearchHistoryItem {
  id: string;
  subject: Subject;
  topic: string;
  grade: Grade;
  date: string;
}

export interface ExplanationData {
  simple: string;
  examples: string[];
  tips: string[];
  mistakes: string[];
}

export interface SearchResult {
  videoId: string;
  title: string;
  channel: string;
  views: string;
  explanation: ExplanationData;
}
