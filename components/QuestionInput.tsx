'use client';

import { sampleQuestions, brandCopy } from '@/lib/constants';

interface QuestionInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function QuestionInput({ value, onChange }: QuestionInputProps) {
  // 随机选 4 个示例
  const displayQuestions = sampleQuestions.slice(0, 6);

  return (
    <div className="w-full space-y-4">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={brandCopy.inputPlaceholder}
        maxLength={500}
        rows={3}
        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white text-gray-900
          placeholder:text-gray-400 resize-none transition-colors duration-200
          focus:border-gray-400 focus:ring-0 text-base leading-relaxed"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">试试这些问题 ↓</span>
        <span className="text-xs text-gray-400">{value.length}/500</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {displayQuestions.map((q) => (
          <button
            key={q}
            onClick={() => onChange(q)}
            className="px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-full
              text-gray-600 hover:border-gray-400 hover:text-gray-900
              transition-colors duration-150 whitespace-nowrap"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
