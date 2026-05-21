export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: number;
}

export interface StatCard {
  id: string;
  label: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
  color: 'blue' | 'green' | 'orange' | 'purple';
}

export interface TimeSeriesPoint {
  date: string;
  accuracy: number;
  wer: number;
  requests: number;
}

export interface LanguageDataPoint {
  language: string;
  count: number;
  accuracy: number;
}

export interface ModelPerformance {
  model: string;
  wer: number;
  rtf: number;
  latency: number;
}
