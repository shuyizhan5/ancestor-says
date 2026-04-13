-- 祖宗请发言 — Supabase 数据库 Schema（预留）
-- 第一版暂不启用，但提前设计好结构，方便后续接入

-- 会话表
CREATE TABLE sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  user_agent TEXT,
  ip_hash TEXT
);

-- 问题表
CREATE TABLE questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  characters TEXT[] NOT NULL, -- 选择的角色 ID 数组
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 回答表
CREATE TABLE responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  character_id TEXT NOT NULL,   -- 'libai' | 'sushi' | 'zhugeliang'
  role_name TEXT NOT NULL,      -- '李白' | '苏轼' | '诸葛亮'
  judgement TEXT NOT NULL,
  analysis TEXT NOT NULL,
  signature TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_questions_session ON questions(session_id);
CREATE INDEX idx_responses_question ON responses(question_id);
CREATE INDEX idx_questions_created ON questions(created_at DESC);
