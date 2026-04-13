'use client';

import { Character } from '@/lib/types';

interface CharacterCardProps {
  character: Character;
  selected: boolean;
  onClick: () => void;
}

export default function CharacterCard({ character, selected, onClick }: CharacterCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative w-full p-4 rounded-2xl border-2 text-left transition-all duration-200
        hover:shadow-md hover:-translate-y-0.5
        ${selected
          ? `${character.borderColor} ${character.bgColor} shadow-sm`
          : 'border-gray-200 bg-white hover:border-gray-300'
        }
      `}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">{character.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`font-semibold ${selected ? character.textColor : 'text-gray-900'}`}>
              {character.name}
            </span>
            <span className="text-xs text-gray-400">{character.title}</span>
          </div>
          <p className="mt-1 text-sm text-gray-500 leading-relaxed">
            {character.description}
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {character.tags.map((tag) => (
              <span
                key={tag}
                className={`
                  inline-block px-2 py-0.5 text-xs rounded-full
                  ${selected
                    ? `${character.bgColor} ${character.textColor}`
                    : 'bg-gray-100 text-gray-500'
                  }
                `}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      {selected && (
        <div className={`absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs
          ${character.color === 'indigo' ? 'bg-indigo-500' : ''}
          ${character.color === 'emerald' ? 'bg-emerald-500' : ''}
          ${character.color === 'amber' ? 'bg-amber-500' : ''}
        `}>
          ✓
        </div>
      )}
    </button>
  );
}
