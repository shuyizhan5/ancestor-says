# 祖宗请发言

> 古人锐评你的感情问题

输入你的感情困惑，让李白、苏轼、诸葛亮帮你看清。

## 功能

- **单人锐评**：选择李白（浪漫派）、苏轼（治愈派）或诸葛亮（理性派）单独回答
- **三堂会审**：同一个问题，三位古人同时发言，各执一词
- **结构化回答**：每个角色固定输出「判断 + 解读 + 签语」三段式
- **分享卡片**：一键生成适合截图分享的精美卡片

## 技术栈

- Next.js 16 + TypeScript
- Tailwind CSS
- OpenAI API（gpt-4o-mini）
- html2canvas（分享卡片生成）

## 本地运行

```bash
# 1. 进入项目目录
cd ancestor-says

# 2. 安装依赖
npm install

# 3. 配置环境变量
# 复制 .env.example 为 .env.local，填入你的 OpenAI API Key
cp .env.example .env.local
# 编辑 .env.local，将 OPENAI_API_KEY 替换为你的真实 key

# 4. 启动开发服务器
npm run dev
```

打开 http://localhost:3000 即可使用。

## 环境变量

| 变量名 | 必填 | 说明 |
|--------|------|------|
| `OPENAI_API_KEY` | 是 | OpenAI API Key |
| `OPENAI_MODEL` | 否 | 模型名称，默认 `gpt-4o-mini` |

## 部署到 Vercel

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 在 Vercel 项目设置中添加环境变量 `OPENAI_API_KEY`
4. 部署完成

## 项目结构

```
app/
  layout.tsx          — 全局布局
  page.tsx            — 首页（输入+角色选择+结果展示）
  globals.css         — 全局样式
  api/ask/route.ts    — API 路由
components/
  Header.tsx          — 顶部标题
  QuestionInput.tsx   — 问题输入框
  CharacterCard.tsx   — 角色选择卡片
  ResultCard.tsx      — 结果展示卡片
  ShareCard.tsx       — 分享卡片生成
  Loading.tsx         — 加载动画
lib/
  types.ts            — TypeScript 类型
  characters.ts       — 角色配置
  prompts.ts          — 角色 Prompt
  constants.ts        — 常量和文案
  openai.ts           — OpenAI 调用封装
  schema.sql          — Supabase 数据库预留 Schema
```

## 后续可扩展

- 接入 Supabase 保存历史记录（Schema 已预留）
- 收藏回答
- 每日一句锐评
- 更多古人角色
- SEO 优化
