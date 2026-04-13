import OpenAI from 'openai';
import { CharacterId, CharacterResponse } from './types';
import { getSystemPrompt, buildUserPrompt } from './prompts';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

export async function askCharacter(
  question: string,
  characterId: CharacterId
): Promise<CharacterResponse> {
  const systemPrompt = getSystemPrompt(characterId);
  const userPrompt = buildUserPrompt(question);

  const completion = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.85,
    max_tokens: 800,
    response_format: { type: 'json_object' },
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error('模型未返回内容');
  }

  const parsed = JSON.parse(content) as CharacterResponse;

  // 校验必要字段
  if (!parsed.role || !parsed.judgement || !parsed.analysis || !parsed.signature) {
    throw new Error('模型返回格式不完整');
  }

  return parsed;
}

export async function askMultipleCharacters(
  question: string,
  characterIds: CharacterId[]
): Promise<CharacterResponse[]> {
  const results = await Promise.all(
    characterIds.map((id) => askCharacter(question, id))
  );
  return results;
}
