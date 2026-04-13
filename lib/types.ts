// 角色 ID
export type CharacterId = 'libai' | 'sushi' | 'zhugeliang';

// 角色配置
export interface Character {
  id: CharacterId;
  name: string;
  title: string;
  description: string;
  color: string;        // Tailwind 主色
  bgColor: string;      // 卡片背景色
  borderColor: string;  // 边框色
  textColor: string;    // 文字强调色
  icon: string;         // emoji 图标
  tags: string[];       // 风格标签
}

// 模型返回的单个角色回答
export interface CharacterResponse {
  role: string;
  judgement: string;
  analysis: string;
  signature: string;
}

// API 请求
export interface AskRequest {
  question: string;
  characters: CharacterId[];
}

// API 响应
export interface AskResponse {
  results: CharacterResponse[];
  question: string;
}

// API 错误
export interface ApiError {
  error: string;
  message: string;
}
