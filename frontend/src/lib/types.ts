// ---------------------------------------------------------------------------
// Ingestion
// ---------------------------------------------------------------------------

export type IngestionStatus = 'uploaded' | 'parsed' | 'chunked' | 'ready';

export interface FinancialDocument {
  id: string;
  filename: string;
  fileSize: number;
  status: IngestionStatus;
  uploadedAt: string; // use ISO-8601 date-time standard
}

// ---------------------------------------------------------------------------
// Q&A
// ---------------------------------------------------------------------------

export interface Citation {
  documentName: string;
  page: number;
  section: string;
  paragraphQuote: string;
}

export type ConfidenceLevel = 'Low' | 'Medium' | 'High';

export interface QAResponse {
  answer: string;
  citations: Citation[];
  confidence: ConfidenceLevel;
  reasoning: string;
}

export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  response?: QAResponse;
  timestamp: string; // ISO-8601
}

// ---------------------------------------------------------------------------
// Intelligence Brief
// ---------------------------------------------------------------------------

export interface KeyMetric {
  label: string;
  value: string;
  period: string;
}

export interface BriefClaim {
  text: string;
  citation: Citation;
}

export interface BriefRisk {
  category: 'Operational' | 'Market' | 'Regulatory';
  description: BriefClaim;
}

export interface BriefQuote {
  speaker: string;
  title: string;
  quote: BriefClaim;
}

export interface IntelligenceBrief {
  snapshot: {
    companyName: string;
    ticker: string;
    period: string;
    documentsAnalyzed: string[];
  };
  quarterSummary: BriefClaim[];
  keyMetrics: KeyMetric[];
  driverAnalysis: BriefClaim[];
  riskSummary: BriefRisk[];
  leadershipQuotes: BriefQuote[];
}

// ---------------------------------------------------------------------------
// Debug panel
// ---------------------------------------------------------------------------

export interface RetrievalChunk {
  id: string;
  text: string;
  documentName: string;
  page: number;
  section: string;
  score: number;
}

export interface DebugData {
  query: string;
  chunks: RetrievalChunk[];
  llmPrompt: string;
}

// ---------------------------------------------------------------------------
// API task
// ---------------------------------------------------------------------------

export interface BriefTaskStatus {
  taskId: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  brief?: IntelligenceBrief;
}
