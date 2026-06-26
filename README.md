# AWS Bedrock RAG Evaluator

Small evaluator for RAG systems built on AWS Bedrock. It scores retrieval relevance, citation coverage, and answer grounding before a response is accepted.

## Architecture

```text
question -> retriever -> context pack -> answer evaluator -> pass/review/fail
```

## What It Demonstrates

- Deterministic quality gates for RAG answers.
- Citation coverage and unsupported-claim detection.
- Optional model-judge interface for Bedrock without making tests depend on AWS.
- Clean TypeScript contracts that can run inside Lambda or CI.

## Run

```sh
npm install
npm test
npm run build
npm start -- "How does Bedrock fit serverless AI?"
```

## Staff-Level Notes

RAG quality should not be judged only by user feedback after production release. This project treats answer quality as a contract: retrieve, cite, score, and fail closed when evidence is weak.

## Author

Dambert Muñoz

Email: [dmsantillana2705@gmail.com](mailto:dmsantillana2705@gmail.com)
