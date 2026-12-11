---
name: resume-web-app
description: "在 web/ 中新增页面、布局、组件、样式、路由、store、API 调用或调整 src 目录结构时使用：分层职责、组件与样式边界、feature 拆分阈值、api/client 与 guard 约定、命名与反模式。"
whenToUse: "新增或迁移 web 页面/组件、写页面样式、加路由与鉴权、接后端接口、拿不准代码或视觉该放组件库还是 web 时。"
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
| `components/` | 应用级组合件（AppShell、空态、业务无关槽位）；基础视觉从 `@10coding-resume/components` 导入 | 设计系统原子、用 scoped CSS 重造按钮/chip/表单视觉 |
| `layouts/` | 布局壳：顶栏、侧栏、页脚、`RouterView` | 具体页面内容 |
| `composables/` | 依赖 Vue 响应式的复用逻辑 `useXxx.ts` | 纯函数（放 `utils/`） |
| `stores/` | 跨页面共享状态（session、app） | 组件局部状态、请求实现 |
| `api/` | `client.ts` + 按域拆的请求函数 | 组件里的裸 `fetch` |
| `types/` | DTO、领域模型、全局类型 | 组件 props 类型（就近定义） |
| `utils/` | 纯函数，无 Vue 依赖、无副作用 | 有业务语义的逻辑 |

## 组件与样式边界（硬规则）

`packages/components` 是设计系统；`web/` 只负责页面布局与业务组合。判断标准：

| 内容 | 放哪 |
| --- | --- |
| Button、Input、Chip、FieldError、EmptyState、Dialog 等视觉原子 | `packages/components` |
| 页面骨架、栅格、flex/gap、响应式断点、层级 | `web/` 局部 scoped CSS |
| add/remove/move/drag/校验等业务逻辑 | `web/composables/` 或页面 |
| 页面级组合（如 EntryActions、EntrySwitcher） | `web/components/<page>/`，内部只组合库原子 |

硬规则：

- Web 里允许的 CSS 只有布局与业务组合：`display`、`grid`、`flex`、`gap`、`padding`、`position`、`z-index`、响应式断点；**不得**为基础控件写 `color`、`background`、`border`、`border-radius`、`font-size`、`hover/focus`。
- 不得用原生 `<button class="xxx">` + scoped CSS 绕过库。包括 icon-only 的上移/下移/删除/关闭，应使用 `Button size="icon"` 或库的 IconButton；库没有合适 variant 时先扩展库，不在页面重造。
- 同一基础视觉不能在多个文件复制。例：四个 Inspector 表单各自的 `.delete-btn`、`.switch-chip`、`.switch-add`、`.field-error`，应抽成库组件或共享组合件，而不是复制四份。
- 新增或修改库组件按 `resume-add-component`：补 variant/tokens/docs/demo，构建验证后再在 web 引用。
- 业务逻辑不进 `packages/components`：组件库不知道简历的 `add/remove/markDirty`；这些放 web composable，通过 props/emit 组合。
- 颜色、字号、圆角只来自库 token；页面不写 hex，也不要用 `--color-*` 重新定义基础控件外观。

自检：

- [ ] 新增的原生 `<button>` 是否都能换成库 Button？
- [ ] scoped style 是否给基础控件定义了视觉（color/background/border/radius/font）？
- [ ] 同一视觉是否在 ≥2 个文件出现？
- [ ] 新视觉是否先入库并补了 docs/demo？

例外：页面级布局容器、画布、图表、第三方编辑器容器可以写局部 CSS，但不得重定义按钮/表单控件的外观。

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
- 页面里写 `.delete-btn`、`.switch-chip` 等基础控件样式，或用 token 变量重画 Button
- 为省事复制多个表单的增删改逻辑，而不是抽 `useEntryEditor` 之类的 composable

## 验证

```bash
pnpm --filter @10coding-resume/web type-check
pnpm --filter @10coding-resume/web build
node .dsh/skills/resume-web-app/scripts/check-web-structure.mjs
```

- 预览 `pnpm --filter @10coding-resume/web preview`，确认新页面渲染、标题同步、404 兜底
- 结构检查脚本会验：views 不互引、components 不依赖 views/router、只有 `api/client.ts` 直接 fetch、每条路由有 `meta.title`、`utils` 纯函数、`.vue` 单文件 ≤ 300 行
- 结构检查通过后人工复查：`web/src/**/*.vue` 里的原生 `<button>` 是否只出现在库无法覆盖的容器；scoped CSS 是否仍在给基础控件写视觉

## 交付

- 中文 conventional commit：`feat(web): ...` / `fix(web): ...`
- 新目录只在有真实代码时创建，不放空目录或占位文件

目录树与阈值细节：`references/structure-map.md`。
