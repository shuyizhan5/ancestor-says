import { NextRequest, NextResponse } from 'next/server';
import { askMultipleCharacters } from '@/lib/openai';
import { checkRateLimit } from '@/lib/rate-limit';
import { AskRequest, CharacterId } from '@/lib/types';

const validCharacters: CharacterId[] = ['libai', 'sushi', 'zhugeliang'];

export async function POST(request: NextRequest) {
  try {
    // 频率限制：每个 IP 每分钟最多 3 次
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const { allowed, retryAfterSeconds } = checkRateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        { error: 'rate_limit', message: `祖宗也需要休息，请 ${retryAfterSeconds} 秒后再问` },
        { status: 429 }
      );
    }

    const body = (await request.json()) as AskRequest;
    const { question, characters } = body;

    // 校验输入
    if (!question || typeof question !== 'string' || question.trim().length === 0) {
      return NextResponse.json(
        { error: 'invalid_input', message: '请输入你的问题' },
        { status: 400 }
      );
    }

    if (question.trim().length > 500) {
      return NextResponse.json(
        { error: 'input_too_long', message: '问题不能超过 500 字' },
        { status: 400 }
      );
    }

    if (!characters || !Array.isArray(characters) || characters.length === 0) {
      return NextResponse.json(
        { error: 'invalid_characters', message: '请选择至少一个角色' },
        { status: 400 }
      );
    }

    // 校验角色 ID
    for (const c of characters) {
      if (!validCharacters.includes(c)) {
        return NextResponse.json(
          { error: 'invalid_character', message: `未知角色：${c}` },
          { status: 400 }
        );
      }
    }

    // 检查 API key
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'sk-your-api-key-here') {
      return NextResponse.json(
        { error: 'config_error', message: '请先配置 OpenAI API Key' },
        { status: 500 }
      );
    }

    const results = await askMultipleCharacters(question.trim(), characters);

    return NextResponse.json({ results, question: question.trim() });
  } catch (error) {
    console.error('API Error:', error);

    const message =
      error instanceof Error ? error.message : '祖宗暂时不在线，请稍后再试';

    return NextResponse.json(
      { error: 'server_error', message },
      { status: 500 }
    );
  }
}
