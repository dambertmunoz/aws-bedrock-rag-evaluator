import { evaluateAnswer } from './evaluator.js';
const question = process.argv.slice(2).join(' ') || 'How does Bedrock support serverless AI?';
const documents = [{ id: 'bedrock', title: 'Amazon Bedrock', text: 'Amazon Bedrock provides managed access to foundation models through AWS APIs for serverless AI applications.' }];
const result = await evaluateAnswer({ question, answer: 'Amazon Bedrock provides managed foundation model access through AWS APIs.', citations: ['bedrock'], documents });
console.log(JSON.stringify(result, null, 2));
