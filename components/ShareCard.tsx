'use client';

import { useRef, useState } from 'react';
import { CharacterResponse } from '@/lib/types';
import { characters } from '@/lib/characters';
import html2canvas from 'html2canvas';

interface ShareCardProps {
  question: string;
  results: CharacterResponse[];
}

function getCharacterByName(name: string) {
  const entry = Object.entries(characters).find(([, c]) => c.name === name);
  return entry ? entry[1] : null;
}

export default function ShareCard({ question, results }: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [generating, setGenerating] = useState(false);
  const [showCard, setShowCard] = useState(false);

  const handleGenerate = async () => {
    setShowCard(true);
    setGenerating(true);

    // 等 DOM 渲染
    await new Promise((r) => setTimeout(r, 100));

    if (!cardRef.current) {
      setGenerating(false);
      return;
    }

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#faf9f7',
        scale: 2,
        useCORS: true,
      });

      const link = document.createElement('a');
      link.download = `祖宗请发言-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('生成分享卡片失败:', err);
      alert('生成失败，请尝试截图分享');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleGenerate}
        disabled={generating}
        className="w-full py-3 px-6 rounded-xl bg-gray-900 text-white font-medium
          hover:bg-gray-800 transition-colors duration-200 disabled:opacity-50"
      >
        {generating ? '正在生成...' : '📷 生成分享卡片'}
      </button>

      {/* 隐藏的分享卡片 - 用于截图 */}
      {showCard && (
        <div className="fixed -left-[9999px] top-0">
          <div
            ref={cardRef}
            className="w-[400px] bg-[#faf9f7] p-8 space-y-6"
          >
            {/* 标题 */}
            <div className="text-center space-y-1">
              <h2 className="text-xl font-bold text-gray-900">祖宗请发言</h2>
              <p className="text-xs text-gray-400">古人锐评你的感情问题</p>
            </div>

            {/* 问题 */}
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-xs text-gray-400 mb-1">我的困惑</p>
              <p className="text-base text-gray-800 leading-relaxed">「{question}」</p>
            </div>

            {/* 回答 */}
            {results.map((result) => {
              const character = getCharacterByName(result.role);
              if (!character) return null;
              return (
                <div
                  key={result.role}
                  className={`rounded-xl border ${character.borderColor} ${character.bgColor} p-4 space-y-2`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{character.icon}</span>
                    <span className={`font-semibold ${character.textColor}`}>{character.name}</span>
                  </div>
                  <p className={`font-medium ${character.textColor}`}>「{result.judgement}」</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{result.analysis}</p>
                  <p className={`text-xs italic ${character.textColor} text-right pt-1 border-t ${character.borderColor}`}>
                    —— {result.signature}
                  </p>
                </div>
              );
            })}

            {/* 底部 */}
            <div className="text-center pt-2 border-t border-gray-200">
              <p className="text-xs text-gray-400">祖宗请发言 · 古人锐评你的感情问题</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
