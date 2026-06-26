import { BedrockRuntimeClient, ConverseCommand } from '@aws-sdk/client-bedrock-runtime';
import type { AnswerInput, JudgeClient, RetrievedChunk } from './types.js';
export class BedrockJudgeClient implements JudgeClient {
  constructor(private readonly modelId: string, private readonly client = new BedrockRuntimeClient({})) {}
  async judge(input: AnswerInput & { retrieved: RetrievedChunk[] }): Promise<{ score: number; comment: string }> {
    const prompt = JSON.stringify({ task: 'Score RAG answer grounding from 0 to 100', input });
    const response = await this.client.send(new ConverseCommand({ modelId: this.modelId, messages: [{ role: 'user', content: [{ text: prompt }] }] }));
    const text = response.output?.message?.content?.map((part) => 'text' in part ? part.text : '').join('') ?? '';
    const score = Number(text.match(/\b([0-9]{1,3})\b/)?.[1] ?? 50);
    return { score: Math.max(0, Math.min(score, 100)), comment: text };
  }
}
