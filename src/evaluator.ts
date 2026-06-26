import type { AnswerInput, EvaluationResult, JudgeClient } from './types.js';
import { retrieve, tokenize } from './retriever.js';
export async function evaluateAnswer(input: AnswerInput, judge?: JudgeClient): Promise<EvaluationResult> {
  const retrieved = retrieve(input.question, input.documents);
  const citationCoverage = input.citations.length === 0 ? 0 : input.citations.filter((id) => input.documents.some((doc) => doc.id === id)).length / input.citations.length;
  const unsupportedClaims = findUnsupportedClaims(input.answer, input.citations, input.documents);
  const retrievalScore = retrieved[0]?.score ?? 0;
  let score = Math.round((retrievalScore * 45) + (citationCoverage * 35) + (unsupportedClaims.length === 0 ? 20 : 0));
  let judgeComment: string | undefined;
  if (judge) { const judged = await judge.judge({ ...input, retrieved }); score = Math.round((score * 0.7) + (judged.score * 0.3)); judgeComment = judged.comment; }
  const decision = score >= 75 ? 'pass' : score >= 55 ? 'review' : 'fail';
  return { decision, score, citationCoverage: Number(citationCoverage.toFixed(2)), unsupportedClaims, retrieved, judgeComment };
}
function findUnsupportedClaims(answer: string, citations: string[], documents: AnswerInput['documents']): string[] { const citedText = documents.filter((doc) => citations.includes(doc.id)).map((doc) => doc.text).join(' '); const evidenceTerms = tokenize(citedText); return answer.split(/[.!?]/).map((sentence) => sentence.trim()).filter((sentence) => sentence.length > 20).filter((sentence) => { const terms = tokenize(sentence); if (terms.size === 0) return false; const overlap = [...terms].filter((term) => evidenceTerms.has(term)).length; return overlap / terms.size < 0.35; }); }
