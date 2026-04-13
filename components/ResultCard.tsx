'use client';

import { CharacterResponse } from '@/lib/types';
import { characters } from '@/lib/characters';
import { CharacterId } from '@/lib/types';

interface ResultCardProps {
  result: CharacterResponse;
  index?: number;
}

function getCharacterByName(name: string) {
  const entry = Object.entries(characters).find(([, c]) => c.name === name);
  return entry ? entry[1] : null;
}

export default function ResultCard({ result, index = 0 }: ResultCardProps) {
  const character = getCharacterByName(result.role);
  const delay = index * 150;

  if (!character) return null;

  return (
    <div
      className="animate-slide-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'backwards' }}
    >
      <div className={`rounded-2xl border-2 ${character.borderColor} ${character.bgColor} p-6 space-y-4`}>
        {/* 角色头部 */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">{character.icon}</span>
          <div>
            <span className={`font-bold text-lg ${character.textColor}`}>{character.name}</span>
            <span className="text-xs text-gray-400 ml-2">{character.title}</span>
          </div>
        </div>

        {/* 判断 */}
        <div className="space-y-1">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">判断</span>
          <p className={`text-lg font-semibold ${character.textColor} leading-relaxed`}>
            「{result.judgement}」
          </p>
        </div>

        {/* 分析 */}
        <div className="space-y-1">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">解读</span>
          <p className="text-gray-700 leading-relaxed text-base">
            {result.analysis}
          </p>
        </div>

        {/* 签语 */}
        <div className={`pt-3 border-t ${character.borderColor}`}>
          <p className={`text-sm italic ${character.textColor} text-right`}>
            —— {result.signature}
          </p>
        </div>
      </div>
    </div>
  );
}
