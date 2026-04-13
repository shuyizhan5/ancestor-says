import { Character, CharacterId } from './types';

export const characters: Record<CharacterId, Character> = {
  libai: {
    id: 'libai',
    name: '李白',
    title: '诗仙·情感浪漫派',
    description: '浪漫洒脱，最懂心动与遗憾。用诗意的方式帮你看清爱情里的执念。',
    color: 'indigo',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    textColor: 'text-indigo-700',
    icon: '🌙',
    tags: ['浪漫', '洒脱', '诗意', '心动'],
  },
  sushi: {
    id: 'sushi',
    name: '苏轼',
    title: '东坡·情感治愈师',
    description: '温柔通透，经历过风浪依然热爱生活。用温暖的话帮你减少内耗。',
    color: 'emerald',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    textColor: 'text-emerald-700',
    icon: '🍃',
    tags: ['温柔', '通透', '治愈', '安慰'],
  },
  zhugeliang: {
    id: 'zhugeliang',
    name: '诸葛亮',
    title: '卧龙·感情军师',
    description: '冷静理性，擅长分析局势。像军师一样帮你看清关系中的进退。',
    color: 'amber',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
    icon: '🪶',
    tags: ['理性', '冷静', '分析', '军师'],
  },
};

export const characterList = Object.values(characters);

export function getCharacter(id: CharacterId): Character {
  return characters[id];
}
