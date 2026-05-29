export interface Metric {
  label: string;
  value: string;
  context?: string;
  trend?: 'up' | 'down' | 'neutral' | 'critical';
}

export interface ContentBlock {
  heading?: string;
  paragraphs?: string[];
  type: 'text' | 'formula' | 'quote' | 'table';
  tableHeaders?: string[];
  tableRows?: string[][];
  codeSnippet?: string;
}

export interface Thread {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  summary: string;
  metrics: Metric[];
  content: ContentBlock[];
}
