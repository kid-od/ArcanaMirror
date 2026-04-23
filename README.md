# Arcana Mirror

Arcana Mirror 是一个以“象征性反思”而不是“宿命式预言”为核心的塔罗 Web 应用。它把抽牌做成一段缓慢、克制、有仪式感的交互，把解读做成温和、可阅读、可回看的心理支持型内容。

这个项目当前已经覆盖 MVP 的核心体验，并且在抽卡阶段加入了摄像头手势增强模式：

- 首页、单张牌、三张牌、结果页、卡牌库、关于页
- 中英文双语切换
- 手势抽卡弹层：摄像头识别手部，支持移动卷轴与捏合点击
- 触控 / 鼠标 fallback：摄像头不可用时自动回退到原有卷轴流程
- 前后端分离的 REST API
- PostgreSQL + Prisma 持久化阅读结果

当前网页视觉采用一条混合方向：

- 首页保留 Apple 式产品清晰度与大留白，但色彩更接近塔罗的深紫、烟金与羊皮纸暖调
- 抽牌、结果、卡牌库更偏安静克制的玻璃层级界面
- 大标题使用更舒展的衬线 display 排版，避免超粗无衬线造成字符粘连
- 保留 Arcana Mirror 原本的神秘感，但减少厚重、廉价或过度玄学化的装饰

## 网页功能导览

## 当前体验

- 首页负责建立产品气质，并引导进入单张牌或三张牌阅读。
- 抽卡页先让用户输入问题，再点击“开始仪式”进入抽卡流程。
- 默认会打开一个仪式抽卡弹层：
  - 桌面端以居中 modal 呈现
  - 移动端以更贴近全屏 sheet 的方式呈现
- 手势模式下，食指指尖用于移动悬浮指针，拇指和食指捏合用于“点击”。
- 单张牌流程中，捏合一次选牌，牌面翻开后再捏合一次进入完整阅读。
- 三张牌流程中，捏合一次只选出一张牌；三张都翻开之后，才允许再次捏合进入完整阅读。
- 如果摄像头不支持、权限被拒、初始化失败或长时间丢手，流程会自动回退到原有的拖拽 / 滚轮 / 点击卷轴，不阻断阅读。

## 产品原则

- 神秘，但不廉价
- 灵性，但不迷信
- 反思导向，而不是决定论
- 优雅、克制、可读
- 情绪上温和，不制造恐惧

解读文案应尽量使用这种表达方式：

- “这张牌提示……”
- “你可能正处于一个……的阶段”
- “这组牌邀请你去反思……”
- “一个有帮助的下一步也许是……”

避免使用绝对化、操控性或恐吓式语言。

- 输入你自己的问题
- 使用预设问题提示
- 进入一段更轻量的仪式流程
- 抽出一张牌，得到更聚焦的阅读

这类阅读更适合：

- 情绪 check-in
- 某个决定前的短暂停顿
- 想看清“此刻最需要被看见的是什么”

### 3. 三张牌阵阅读

适合需要上下文、变化过程和时间感的问题。

这个页面支持：

- 围绕过去 / 现在 / 未来进行抽牌
- 看见一个问题是如何形成、如何停留在当下、以及下一步可能如何展开
- 阅读整组牌之间的关系，而不只是单张牌的独立含义

这类阅读更适合：

- 一段关系的变化
- 工作或学习中的阶段性问题
- 某个重复出现的模式
- 想理解“我现在正处在哪个过程里”

### 4. 仪式流程页面

这是网站体验里最重要的一段。

用户会从“提问”逐步进入：

1. 让问题成形
2. 进入仪式感更强的抽牌区域
3. 洗牌 / 选择 / 封牌
4. 在当前页面继续向下进入揭示阶段

这部分不是单纯点击按钮出结果，而是希望把“抽牌”做成一个有节奏的过程。
当前抽牌区支持横向滚动、滑动或拖拽牌带；纵向滚动仍会继续移动页面，避免仪式交互阻塞正常浏览。

### 5. 揭示阶段

揭示阶段不是完整结果页，而是“第一次看见这组牌”。

在这里会优先呈现：

- 牌面本身
- 正位 / 逆位
- 关键词
- 非常简洁的第一印象
- 一句反思提示

这一步的目的，是先让用户和卡牌相遇，而不是立刻把所有解释一次性讲完。

### 6. 完整阅读结果页

结果页是更深一层的阅读。

当前结果页的设计重点是“从精炼到复杂”的阅读顺序：

- 先看牌
- 再看这张牌为什么落在这里
- 再看这张牌正在说什么
- 最后进入更完整的整合阅读与反思提示

单张牌阅读和三张牌阵阅读在这里会有不同层次：

- 单张牌更强调聚焦、语境与展开
- 三张牌更强调位置关系、整体模式、张力与过渡

### 7. 卡牌库

卡牌库用于帮助用户在抽牌前后安静地理解牌义。

这里支持：

- 浏览全部卡牌
- 按大阿尔卡那或花色筛选
- 查看卡牌详情
- 在中英文之间切换内容

卡牌详情页会提供：

- 卡牌名
- 关键词
- 正位 / 逆位基础含义
- 情绪、关系、事业等维度的延伸理解

### 8. 关于页面

关于页会说明：

- 这个产品如何理解塔罗
- 为什么这里强调“象征性反思”，而不是“固定命运”
- 如何看待正位与逆位
- 使用产品时应保持怎样的心理预期

### 9. 中英文切换

网站支持中文与英文双语切换。

切换后会同步影响：

- 导航与页面文案
- 抽牌流程说明
- 卡牌名称与卡牌描述
- 阅读结果中的解读文本

## 推荐使用方式

如果你是第一次使用这个网站，可以按下面的顺序体验：

1. 在首页先选择适合自己的阅读方式
2. 输入一个足够诚实、足够具体的问题
3. 在仪式流程里慢一点，不着急进入结果
4. 先看揭示阶段给出的第一印象
5. 再打开完整阅读页，进入更深的解读
6. 如果某张牌一直留在心里，再回到卡牌库查看更完整的背景含义

## 这个网站更适合什么样的问题

比较适合：

- “我现在真正需要理解什么？”
- “这段关系此刻更深的课题是什么？”
- “我在工作或学习上最值得留意的是什么？”
- “我正被邀请去理解自己哪一部分？”

不适合期待它直接回答：

- 固定的命运结论
- 恐惧式预言
- 医疗、法律、财务等专业判断

## 主要页面

- `/`：首页
- `/draw/single`：单张牌阅读
- `/draw/three`：三张牌阵阅读
- `/reading/[id]`：阅读结果页
- `/cards`：卡牌库
- `/cards/[slug]`：卡牌详情页
- `/about`：关于与使用说明
- `/login`：登录页
- `/register`：注册页
- `/me`：当前用户页

账号相关页面目前是基础能力，核心产品体验仍然围绕匿名可用的塔罗阅读展开。

## 技术架构

- 首页
- 单张牌阅读
- 三张牌阵阅读
- 结果页
- 卡牌库
- 中英文切换
- 仪式化抽牌流程
- 塔罗感配色、玻璃层级、仪式化滚动与衬线标题系统

后续可以继续扩展：

- 登录 / 注册
- 阅读历史
- 每日抽牌
- 收藏与分享

- `apps/web`：Next.js 16 + React 19 + Tailwind CSS 4
- `apps/api`：NestJS + Prisma
- `PostgreSQL`：主数据库
- `@mediapipe/tasks-vision`：手势识别
- `motion`：过渡、翻牌和卷轴动效

前端负责：

- 页面与仪式交互
- 手势抽卡弹层与 fallback 流程
- 卡牌库与结果页渲染
- 国际化文案切换

后端负责：

- 卡牌目录与本地化数据
- 单张牌 / 三张牌阅读生成
- 阅读持久化
- 鉴权基础能力

## 仓库结构

```text
.
├── apps/
│   ├── api/   # NestJS API
│   └── web/   # Next.js Web App
├── docker-compose.yml
├── README.md
├── SPEC.md
└── AGENTS.md
```

和抽卡流程直接相关的核心文件：

- `apps/web/src/features/reading/draw-flow.tsx`
- `apps/web/src/features/reading/ritual-gesture-modal.tsx`
- `apps/web/src/features/reading/ritual-scroll-stage.tsx`
- `apps/web/src/features/reading/hand-gesture.worker.ts`
- `apps/web/src/lib/tarot-api.ts`
- `apps/api/src/readings/readings.controller.ts`
- `apps/api/src/readings/readings.service.ts`

## 本地开发

### 环境要求

- Node.js `22.x`
- pnpm `10.x`
- Docker

### 安装依赖

```bash
pnpm install
```

### 启动数据库

```bash
docker compose up -d
```

默认 PostgreSQL 配置：

- host: `localhost`
- port: `5433`
- database: `myapp`
- user: `postgres`
- password: `postgres`

为了避免本机已有 PostgreSQL 或其他项目占用 `5432`，仓库默认把容器映射到宿主机 `5433`。
如果你想改成别的端口，可以在仓库根目录创建 `.env` 并设置 `POSTGRES_PORT=<你的端口>`。

### 配置环境变量

前端：

复制 `apps/web/.env.example` 为 `apps/web/.env.local`

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

后端：

复制 `apps/api/.env.example` 为 `apps/api/.env`

```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5433/myapp?schema=public
CORS_ORIGIN=http://localhost:3000
JWT_ACCESS_SECRET=replace-with-a-long-random-secret
```

### 执行数据库迁移

```bash
pnpm prisma:migrate:deploy:api
```

### 启动前后端

```bash
pnpm dev:web
pnpm dev:api
```

默认地址：

- Web: `http://localhost:3000`
- API: `http://localhost:3001`
- API Docs: `http://localhost:3001/docs`

## 常用命令

```bash
pnpm dev:web
pnpm dev:api

pnpm build:web
pnpm build:api

pnpm start:web
pnpm start:api

pnpm prisma:generate:api
pnpm prisma:migrate:deploy:api

pnpm --filter web lint
pnpm --filter api test -- --runInBand src/readings/readings.service.spec.ts
```

## 当前接口概览

- `GET /cards`：获取卡牌列表
- `GET /cards/:slug`：获取单张卡牌详情
- `POST /readings/single`：创建单张牌阅读
- `POST /readings/three`：创建三张牌阅读
- `GET /readings/:id`：获取阅读结果
- `POST /auth/register`：注册
- `POST /auth/login`：登录
- `GET /auth/me`：获取当前用户

阅读接口支持 `locale` 查询参数，并支持可选的 `selectedCardIds` 请求字段。当前手势抽卡和 fallback 卷轴都会把前端实际选中的牌传给后端，确保“看到哪张、翻开的就是哪张”。

## 文档

- [SPEC.md](./SPEC.md)：当前产品与交互基线说明
- [AGENTS.md](./AGENTS.md)：协作约束、产品方向与实现边界
