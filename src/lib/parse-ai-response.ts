import { ParsedResponse, ElementRecommendation } from './types';

export function parseAIResponse(text: string): ParsedResponse {
  let stage: number | null = null;
  const options: string[] = [];

  const stageMatch = text.match(/\[STAGE:(\d+)\]/);
  if (stageMatch) {
    stage = parseInt(stageMatch[1], 10);
  }

  const cleanText = text
    .replace(/\[STAGE:\d+\]\s*/g, '')
    .trim();

  return { stage, options, cleanText };
}

export function parseElementRecommendations(text: string): ElementRecommendation[] {
  const results: ElementRecommendation[] = [];
  const regex = /\[ELEMENT:(\d+)\|([^|]+)\|([^|]+)\|(\d+)\|([^\]]+)\]/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    results.push({
      rank: parseInt(match[1], 10),
      symbol: match[2].trim(),
      name: match[3].trim(),
      atomicNumber: parseInt(match[4], 10),
      reason: match[5].trim(),
    });
  }

  return results.sort((a, b) => a.rank - b.rank);
}
