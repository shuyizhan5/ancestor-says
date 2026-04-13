'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import QuestionInput from '@/components/QuestionInput';
import CharacterCard from '@/components/CharacterCard';
import ResultCard from '@/components/ResultCard';
import ShareCard from '@/components/ShareCard';
import Loading from '@/components/Loading';
import { characterList } from '@/lib/characters';
import { brandCopy } from '@/lib/constants';
import { CharacterId, CharacterResponse } from '@/lib/types';

type SelectionMode = CharacterId | 'all';

export default function Home() {
  const [question, setQuestion] = useState('');
  const [mode, setMode] = useState<SelectionMode>('all');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CharacterResponse[] | null>(null);
  const [answeredQuestion, setAnsweredQuestion] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!question.trim()) {
      setError('请先输入你的问题');
      return;
    }

    setError('');
    setLoading(true);
    setResults(null);

    const characterIds: CharacterId[] =
      mode === 'all'
        ? ['libai', 'sushi', 'zhugeliang']
        : [mode];

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: question.trim(), characters: characterIds }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || '请求失败');
      }

      const data = await res.json();
      setResults(data.results);
      setAnsweredQuestion(data.question);
    } catch (err) {
      setError(err instanceof Error ? err.message : '祖宗暂时不在线，请稍后再试');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setAnsweredQuestion('');
    setError('');
  };

  return (
    <main className="flex-1 flex flex-col">
      <Header />

      <div className="flex-1 w-full max-w-2xl mx-auto px-4 pb-12">
        {/* 结果视图 */}
        {results && results.length > 0 ? (
          <div className="space-y-6 animate-fade-in">
            {/* 用户问题回显 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <p className="text-xs text-gray-400 mb-1">你的问题</p>
              <p className="text-base text-gray-800 leading-relaxed">「{answeredQuestion}」</p>
            </div>

            {/* 会审标题 */}
            {results.length > 1 && (
              <div className="text-center py-2">
                <h2 className="text-lg font-semibold text-gray-700">
                  ⚖️ {brandCopy.tribunalTitle}
                </h2>
                <p className="text-sm text-gray-400">{brandCopy.tribunalDesc}</p>
              </div>
            )}

            {/* 角色回答 */}
            {results.map((result, index) => (
              <ResultCard key={result.role} result={result} index={index} />
            ))}

            {/* 分享卡片 */}
            <ShareCard question={answeredQuestion} results={results} />

            {/* 再问一个 */}
            <button
              onClick={handleReset}
              className="w-full py-3 px-6 rounded-xl border-2 border-gray-200 text-gray-600 font-medium
                hover:border-gray-400 hover:text-gray-900 transition-colors duration-200"
            >
              再问一个问题
            </button>
          </div>
        ) : loading ? (
          <Loading />
        ) : (
          /* 输入视图 */
          <div className="space-y-8">
            {/* 品牌介绍 */}
            <div className="text-center py-4">
              <p className="text-gray-500 text-base leading-relaxed max-w-md mx-auto">
                {brandCopy.description}
              </p>
            </div>

            {/* 问题输入 */}
            <QuestionInput value={question} onChange={setQuestion} />

            {/* 角色选择 */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-500">选择你的祖宗</h3>

              {/* 三堂会审按钮 */}
              <button
                onClick={() => setMode('all')}
                className={`w-full p-4 rounded-2xl border-2 text-left transition-all duration-200
                  hover:shadow-md hover:-translate-y-0.5
                  ${mode === 'all'
                    ? 'border-gray-800 bg-gray-900 text-white shadow-sm'
                    : 'border-gray-200 bg-white hover:border-gray-300 text-gray-900'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⚖️</span>
                  <div>
                    <span className="font-semibold">三堂会审</span>
                    <p className={`text-sm mt-0.5 ${mode === 'all' ? 'text-gray-300' : 'text-gray-500'}`}>
                      李白、苏轼、诸葛亮同时发言，各执一词
                    </p>
                  </div>
                </div>
              </button>

              {/* 单角色选择 */}
              <div className="grid grid-cols-1 gap-3">
                {characterList.map((char) => (
                  <CharacterCard
                    key={char.id}
                    character={char}
                    selected={mode === char.id}
                    onClick={() => setMode(char.id)}
                  />
                ))}
              </div>
            </div>

            {/* 错误提示 */}
            {error && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm animate-fade-in">
                {error}
              </div>
            )}

            {/* 提交按钮 */}
            <button
              onClick={handleSubmit}
              disabled={loading || !question.trim()}
              className="w-full py-4 px-6 rounded-xl bg-gray-900 text-white text-lg font-semibold
                hover:bg-gray-800 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed
                active:scale-[0.98]"
            >
              {brandCopy.ctaText}
            </button>
          </div>
        )}
      </div>

      {/* 底部 */}
      <footer className="py-6 text-center">
        <p className="text-xs text-gray-400">{brandCopy.footerText}</p>
      </footer>
    </main>
  );
}
