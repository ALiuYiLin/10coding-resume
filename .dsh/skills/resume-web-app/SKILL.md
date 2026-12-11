---
name: resume-web-app
description: "在 web/ 中新增页面、布局、路由、store、API 调用或调整 src 目录结构时使用：分层职责、feature 拆分阈值、api/client 与 guard 约定、命名与反模式。"
whenToUse: "新增或迁移 web 页面/模块、加路由与鉴权、接后端接口、拿不准代码该放哪个目录时。"
---

# web 应用结构与页面开发

## 先读

- `AGENTS.md`
- `web/src` 当前树、`web/src/router/index.ts`、`web/src/api/client.ts`
- 同类现有实现：`views/AboutView.vue`、`stores/session.ts`、`layouts/DefaultLayout.vue`

## 目录职责

| 目录 | 放什么 | 不放什么 |
| --- | --- | --- |
| `views/` | 路由页面：取参、加载数据、组合组件 | 可复用逻辑、接口细节 |
| `components/` | 应用级组合件（AppShell、空态、业务无关槽位） | 设计系统原子（从 `@10coding-resume/components` 导入） |
| `layouts/` | 布局壳：顶栏、侧栏、页脚、`RouterView` | 具体页面内容 |
| `composables/` | 依赖 Vue 响应式的复用逻辑 `useXxx.ts` | 纯函数（放 `utils/`） |
| `stores/` | 跨页面共享状态（session、app） | 组件局部状态、请求实现 |
| `api/` | `client.ts` + 按域拆的请求函数 | 组件里的裸 `fetch` |
| `types/` | DTO、领域模型、全局类型 | 组件 props 类型（就近定义） |
| `utils/` | 纯函数，无 Vue 依赖、无副作用 | 有业务语义的逻辑 |

## 文件规模

任何 `.vue` 文件不超过 **300 行**（模板、script、scoped 样式都算）：

- 页面超限：把可独立命名的区块拆到 `components/<page>/`（如 `ContinueCard.vue`、`EditorPaper.vue`），页面只保留状态与组合。
- 复杂区块再拆：面板、卡片、选项组各自成文件，样式跟组件走。
- 拆分后保持 props 向下、事件向上的单向数据流，不要用 `provide/inject` 逃避拆分。
- `check-web-structure.mjs` 会校验行数，超限直接失败。

## 放哪里：决策顺序

1. 是路由页面吗 → `views/`
2. 是页面外框/布局 → `layouts/`
3. 跨页面复用且带响应式/副作用 → `composables/`
4. 跨页面共享状态 → `stores/`
5. 需要请求后端 → `api/<domain>.ts`，经 `http`/`request`
6. 纯计算/格式化 → `utils/`
7. 都不属于 → 放当前页面同目录的局部组件，不要提前抽全局

## 路由约定

- 页面一律懒加载：`component: () => import('@/views/XxxView.vue')`
- 每条路由必须写 `meta.title`（`guards.ts` 用它同步 `document.title`）
- 需要登录的页面写 `meta.requiresAuth: true`，不要在各页面里手写判断
- 新布局在 `App.vue` 里切换，路由不直接引布局

## API 约定

- 只通过 `http.get/post/patch/delete`；`client.ts` 负责 baseURL、query、超时、`ApiError`
- 错误统一 `ApiError`，页面用 `useAsync` 或 `try/catch` 处理，不解析 `response`
- DTO 放 `types/api.ts`，请求函数返回具体类型
- 加载态用 `useAsync`（data / error / pending / execute），不要每个页面重复写

## Store 约定

- 只放跨页面共享状态；`session` 管 token/user，`app` 管主题/导航
- store 里不做路由跳转，交给调用方
- 组件局部状态用 `ref`，不要为统一而全塞 Pinia

## 何时切 features

满足任一条件再切，不要提前：页面 > 8 个；同一业务（简历/模板/投递）出现 3 个以上页面且共享状态；≥2 人并行改同一域。

切分后依赖单向：`pages → features → entities → shared`，feature 之间不互相 import。

## 反模式

- `views` 互相 import（应抽组件或走路由）
- 组件里直接 `fetch(...)` 或拼 URL
- `utils/` 变成杂物间（有 Vue 依赖的挪 `composables/`）
- 所有状态塞 Pinia、store 里写跳转
- 路由文件堆到几百行（按域拆 `routes/` 或放进 feature）

## 验证

```bash
pnpm --filter @10coding-resume/web type-check
pnpm --filter @10coding-resume/web build
node .dsh/skills/resume-web-app/scripts/check-web-structure.mjs
```

- 预览 `pnpm --filter @10coding-resume/web preview`，确认新页面渲染、标题同步、404 兜底
- 结构检查脚本会验：views 不互引、components 不依赖 views/router、只有 `api/client.ts` 直接 fetch、每条路由有 `meta.title`、`utils` 纯函数、`.vue` 单文件 ≤ 300 行

## 交付

- 中文 conventional commit：`feat(web): ...` / `fix(web): ...`
- 新目录只在有真实代码时创建，不放空目录或占位文件

目录树与阈值细节：`references/structure-map.md`。
