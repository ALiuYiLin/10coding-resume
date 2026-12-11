---
name: resume-web-app
description: "在 web/ 中新增页面、布局、组件、样式、路由、store、API 调用或调整 src 目录结构时使用：页面组合与 store 驱动、组件与样式边界、命令式弹窗、分层职责、feature 拆分阈值、api/client 与 guard 约定、命名与反模式。"
whenToUse: "新增或迁移 web 页面/组件、写页面样式、设计筛选/列表/操作组件、处理跨组件状态与 props、加路由与鉴权、接后端接口、做确认弹窗、拿不准代码或视觉该放组件库还是 web 时。"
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
| `stores/` | 领域状态：列表、筛选、选中、CRUD、加载态；可跨页面，也可服务单页面的领域组合 | 组件局部 hover/动画/未提交输入、请求实现细节 |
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

## 页面组合与状态归属（硬规则）

参考 `react-curd-demo/src/pages/product`：

- `Product` 页面只做生命周期与组合：`load/reset` + `<Filter/> <Action/> <Table/>`
- `Filter` 直接读 store 的 `filter`，调 `setFilter/resetFilter/load`，不接收 props
- `Table` 直接读 store 的 `list.data/state`
- `RowAction` 仍接收 `row` prop，因为它是单行组件
- `ProductForm` 通过 `useDialog` 命令式打开，不靠父组件传 open 状态

### 内容放哪

| 内容 | 位置 | 说明 |
| --- | --- | --- |
| 列表数据、筛选条件、选中项、加载/保存状态 | 领域 store | 跨组件共享，页面切换要恢复/重置 |
| 增删改、筛选、选择、排序、加载 | store action | 状态变更入口唯一 |
| 派生列表、统计、当前项 | store getter | 避免每个组件重复 computed |
| 单行/单卡片数据 | 组件 props | 一行一个实体，props 比全局查找清楚 |
| hover、动画、局部展开、临时输入 | 组件本地 | 不属于领域状态，不进 store |
| Dialog 开闭与确认结果 | `useDialog` / `useConfirm` | 命令式，不需要 props 链 |

### Store 约定

- **一域一 store**：`resumes`、`templates`、`applications`、`editor-ui`，不要做巨大的 `useAppStore`。
- state 只存领域状态：`list / filter / status / selectedId / loadState`。
- getter 负责派生：`filteredResumes / stats / currentTemplate / isEmpty`。
- 所有写操作走 action：`setQuery / setStatus / select / add / remove / reset`；组件不直接改 `store.list`。
- 页面组件只保留 `load()` / `reset()` 和布局，不复制筛选、过滤、统计逻辑。
- 路由级筛选状态在 `onBeforeUnmount` 调 `store.reset()`，避免筛选条件串页；跨页持久状态（如简历草稿）不要 reset。
- 异步 action 统一维护 `loading / error`；不要每个页面自己写 `try/catch` 再拼一套状态。

#### 示例：resumes store

```ts
export const useResumesStore = defineStore('resumes', () => {
  const list = ref<ResumeMock[]>([])
  const query = ref('')
  const status = ref<'all' | 'applied' | 'draft' | 'archived'>('all')
  const loadState = ref<'idle' | 'loading' | 'error'>('idle')

  const filteredResumes = computed(() =>
    list.value.filter((resume) => {
      const matchesQuery = resume.title.includes(query.value.trim())
      const matchesStatus = status.value === 'all' || resume.status === status.value
      return matchesQuery && matchesStatus
    }),
  )

  function setQuery(value: string) {
    query.value = value
  }

  function setStatus(value: typeof status.value) {
    status.value = value
  }

  async function load() {
    loadState.value = 'loading'
    try {
      // 接后端后替换为 api 调用
      loadState.value = 'idle'
    } catch {
      loadState.value = 'error'
    }
  }

  function reset() {
    query.value = ''
    status.value = 'all'
  }

  return { list, query, status, loadState, filteredResumes, setQuery, setStatus, load, reset }
})
```

#### 示例：页面只做组合

```vue
<template>
  <div class="page">
    <DashboardHeader />
    <ContinueCard :resume-id="featuredId" />
    <ResumeFilter />
    <ResumeGrid />
  </div>
</template>
```

```vue
<!-- ResumeFilter.vue -->
<script setup lang="ts">
const store = useResumesStore()
</script>

<template>
  <Input
    :model-value="store.query"
    placeholder="搜索简历"
    @update:model-value="store.setQuery"
  />
</template>
```

```vue
<!-- ResumeGrid.vue -->
<script setup lang="ts">
const store = useResumesStore()
</script>

<template>
  <ResumeCard
    v-for="resume in store.filteredResumes"
    :key="resume.id"
    :resume="resume"
  />
</template>
```

### 哪些 props 必须保留

不要为了“无 props”把可复用展示组件绑死到全局 store：

| 组件 | 保留 props 的原因 |
| --- | --- |
| `ResumeCard` | 单条展示，可复用于首页、列表、其他页面 |
| `TemplateGridCard` | 单条模板展示 |
| `ApplicationCard` | 单行实体 |
| `EditorPaper` | 编辑器/分享页/预览复用，props 更安全 |
| `Button`、`DialogShell`、`Chip` | 组件库基础视觉 |

判断标准：

> 这个组件离开当前页面还能不能复用？能，就 props；不能且需要兄弟组件共享，就 store。

## 命令式 Dialog（useDialog / useConfirm）

`packages/components` 只提供视觉壳 `DialogShell`；命令式基础设施放在 `web/`，不放进组件库。

### 文件

| 文件 | 作用 |
| --- | --- |
| `web/src/composables/useDialog.ts` | Promise 化 `open/close`、请求队列、`DialogHost` 状态 |
| `web/src/composables/useConfirm.ts` | 基于 `useDialog(ConfirmDialog)` 的 `confirm()` |
| `web/src/components/dialog/DialogHost.vue` | 全局挂载，渲染当前弹窗 |
| `web/src/components/dialog/ConfirmDialog.vue` | 确认内容，复用 `DialogShell` |
| `web/src/App.vue` | 根节点挂载一次 `<DialogHost />` |

### 通用 API

```ts
const { open, close } = useDialog(SomeForm, {
  dialogProps: { title: '编辑版本', width: 520 },
})

const [ok, data] = await open({ id: version.id })
```

- 返回 `Promise<[true, data] | [false]>`
- 组件通过 `dialog-ok` / `dialog-cancel` 通知结果
- `open()` 可在 setup 外调用；请求排队，不互相覆盖
- `DialogHost` 用 `:key` 强制每次请求重新挂载，保证焦点重置

### 确认语法糖

```ts
const ok = await confirm({
  title: '删除这个版本快照？',
  description: '删除后不可恢复。',
  confirmText: '删除',
  cancelText: '取消',
  tone: 'danger',
})
```

### 行为约定

- 禁止 `window.confirm`；所有可拦截的确认走 `confirm()`
- `Esc`、点遮罩、点取消、点关闭都 resolve `false`
- 默认焦点放「取消」；`tone: 'danger'` 时确认按钮用 `Button variant="destructive"`
- `beforeunload` 例外：浏览器关闭/刷新无法用自定义弹窗，继续保留原生提示
- 命令式弹窗只负责“确认/取消/返回数据”，业务动作由调用方在 `await` 后执行

### 使用位置

- 删除版本、删除条目、删除区块
- 未保存时路由离开守卫
- 未来的通用表单：`useDialog(ProductForm)` 这类场景，组件只包含字段与底部按钮

## 文件规模

任何 `.vue` 文件不超过 **300 行**（模板、script、scoped 样式都算）：

- 页面超限：把可独立命名的区块拆到 `components/<page>/`（如 `ContinueCard.vue`、`EditorPaper.vue`），页面只保留状态与组合。
- 复杂区块再拆：面板、卡片、选项组各自成文件，样式跟组件走。
- 无状态展示组件保持 props 向下、事件向上；页面级兄弟组件共享的筛选/列表/操作状态放 store，不要为了“单向数据流”把状态提升到页面再层层下发。
- `check-web-structure.mjs` 会校验行数，超限直接失败。

## 放哪里：决策顺序

1. 是路由页面吗 → `views/`
2. 是页面外框/布局 → `layouts/`
3. 跨页面复用且带响应式/副作用 → `composables/`
4. 页面/领域的列表、筛选、选中、CRUD 状态 → `stores/`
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
- 页面自己维护 `query/filter/selected` 再层层传 props，两个页面各写一份相同的 `filtered/computed`
- 组件直接改 store 数组，或把单行数据塞进 store 再用 id 反查
- `KanbanColumn` 接收整个 `column` 再 `emit('add', column)`，最后由页面改数组
- 所有状态塞一个巨型 store，或把 hover/动画/临时输入也塞进 Pinia
- Dialog 开闭状态放在每个页面，再 props 传给弹窗；或每个页面各挂一份 `DialogHost`
- 使用 `window.confirm` / `alert` 做确认

## 验证

```bash
pnpm --filter @10coding-resume/web type-check
pnpm --filter @10coding-resume/web test
pnpm --filter @10coding-resume/web build
node .dsh/skills/resume-web-app/scripts/check-web-structure.mjs
```

- 预览 `pnpm --filter @10coding-resume/web preview`，确认新页面渲染、标题同步、404 兜底
- 结构检查脚本会验：views 不互引、components 不依赖 views/router、只有 `api/client.ts` 直接 fetch、每条路由有 `meta.title`、`utils` 纯函数、`.vue` 单文件 ≤ 300 行
- 结构检查通过后人工复查：`web/src/**/*.vue` 里的原生 `<button>` 是否只出现在库无法覆盖的容器；scoped CSS 是否仍在给基础控件写视觉
- 页面/store 复查：
  - [ ] 页面是否只做 `load/reset` 与组件组合，filter/query/selected 是否只在 store？
  - [ ] 列表/筛选/操作组件是否直接读 store，单行/单卡片是否仍用 props？
  - [ ] 组件是否只通过 action 改 store，路由级 store 是否在离开时 reset？
  - [ ] `grep window.confirm web/src` 是否为零？`<DialogHost />` 是否只在 `App.vue` 挂一次？

## 交付

- 中文 conventional commit：`feat(web): ...` / `fix(web): ...`
- 新目录只在有真实代码时创建，不放空目录或占位文件

目录树与阈值细节：`references/structure-map.md`。
