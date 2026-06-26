export interface DocumentChunk { id: string; title: string; text: string; }
export interface RetrievedChunk extends DocumentChunk { score: number; }
export interface AnswerInput { question: string; answer: string; citations: string[]; documents: DocumentChunk[]; }
export interface EvaluationResult { decision: 'pass' | 'review' | 'fail'; score: number; citationCoverage: number; unsupportedClaims: string[]; retrieved: RetrievedChunk[]; judgeComment?: string; }
export interface JudgeClient { judge(input: AnswerInput & { retrieved: RetrievedChunk[] }): Promise<{ score: number; comment: string }>; }
