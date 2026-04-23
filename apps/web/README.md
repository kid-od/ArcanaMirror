# Arcana Mirror Web

`apps/web` 是 Arcana Mirror 的 Next.js 前端，负责承载首页、抽牌流程、揭示阶段、完整阅读页、卡牌库与关于页面。

## 当前前端方向

- App Router + TypeScript + Tailwind CSS
- Apple-inspired 的叙事清晰度与产品层级
- 更符合塔罗气质的深紫、烟金、羊皮纸与月夜色彩
- 中度提亮的玻璃质感界面，配合柔和边框、阴影与背景氛围层
- 衬线 display 标题系统，避免超粗无衬线在大字号下产生字符粘连
- 保留塔罗产品需要的安静、仪式感与情绪温度

这套前端不是做成通用 SaaS，也不是做成夸张的暗黑玄学站点。目标是“清晰、克制、柔和、可信”。

## 主要结构

```text
app/
  page.tsx
  draw/
  reading/
  cards/
  about/

src/components/
  site-header.tsx
  site-footer.tsx
  site-frame.tsx
  section-heading.tsx
  state-panel.tsx
  tarot-card-visual.tsx

src/features/
  reading/
  cards/

src/i18n/
src/lib/
```

## 视觉实现约定

- 全局主题变量放在 `app/globals.css`
- 共享玻璃表面、按钮、输入框、chip 风格优先复用全局 class
- 首页允许更强的叙事排版，但大标题应使用 `hero-title`
- 页面级标题优先使用 `page-title`，区块级大标题优先使用 `section-title`
- 抽牌、结果、卡牌库、关于页优先保持产品界面的秩序感
- 金色和紫色只做氛围与重点，不应变成廉价装饰
- 神秘感更多来自节奏、动效、文案与卡牌本身，而不是密集装饰
- 抽牌牌带允许横向滚动、滑动或拖拽；纵向滚动应继续移动页面，避免阻塞阅读流

## 文案语气

- 保持神秘但不宿命，象征但不恐吓
- 使用“邀请你理解”“可能正在浮现”“适合反思”这类支持性表达
- 避免“必然发生”“命运固定”“必须立刻行动”等绝对化语言
- 中文和英文文案统一维护在 `src/i18n/messages.ts`

## 本地开发

在仓库根目录执行：

```bash
pnpm install
pnpm dev:web
```

当前 `web` 的 dev 脚本固定使用 `webpack`，用于规避该仓库在 Next 16 默认 Turbopack dev 模式下出现的间歇性 panic。

默认访问：

```text
http://localhost:3000
```

如果需要连接本地后端，请确认 `apps/web/.env.local` 已配置：

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

## 校验

常用命令：

```bash
pnpm --filter web lint
pnpm --filter web build
```
