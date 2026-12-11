# web/src 结构地图

## 当前结构

```
web/src/
├── main.ts                 # createApp → pinia → router → 全局样式
├── App.vue                 # 只渲染布局壳
├── layouts/
│   └── DefaultLayout.vue   # 顶栏 + RouterView + 页脚 + 主题初始化
├── components/             # 应用级组合件
├── router/
│   ├── index.ts            # 路由表 + RouteMeta 声明
│   └── guards.ts           # 登录拦截 + 标题同步
├── stores/                 # pinia 实例 + 按域 store
├── api/
│   ├── client.ts           # fetch 封装（唯一允许直接 fetch 的文件）
│   └── resumes.ts          # 简历接口
├── types/api.ts            # DTO
├── composables/            # useXxx
├── utils/                  # 纯函数
├── styles/main.css
└── views/                  # 页面
```

## 依赖方向

```
main.ts
  └── App.vue → layouts → components
        └── views → composables / stores / api → types
              └── utils（被任意层使用，本身不依赖上层）
```

`components/` 不得依赖 `views/`、`router/`；`views/` 之间不得互相 import。

## 目录扩展阈值

| 信号 | 动作 |
| --- | --- |
| 单一域出现 3 个页面 | 建 `features/<domain>/`，页面只做组合 |
| 页面 > 8 或 2 人并行 | 全量切 features + `entities/` |
| 组件 > 15 个应用级 | 按用途分子目录（`components/feedback`、`components/form`） |
| 单个 `.vue` > 300 行 | 拆到 `components/<page>/` 子组件，样式随组件走（硬上限，检查脚本会拦） |
| `api/` 文件 > 5 | 保留按域拆分，不建 index 汇总 |
| 路由条目 > 10 | `router/routes/` 按域拆分，`index.ts` 只做组装 |

## 命名速查

| 类型 | 规范 | 示例 |
| --- | --- | --- |
| 页面 | `XxxView.vue` | `ResumeEditorView.vue` |
| 布局 | `XxxLayout.vue` | `DefaultLayout.vue` |
| 组件 | PascalCase | `AppShell.vue`、`EmptyState.vue` |
| composable | `useXxx.ts` | `useAsync.ts` |
| store | `useXxxStore` | `useSessionStore` |
| API 域 | `<domain>.ts`，导出 `<domain>Api` | `resumes.ts` → `resumeApi` |
| 纯函数 | 动词开头 | `formatDate`、`truncate` |
