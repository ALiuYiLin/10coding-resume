# @10coding-resume/editor

10coding Resume 编辑器模块。包含编辑器 UI、Pinia store、编辑器 composable、导出与编辑辅助逻辑。

## 入口

```ts
import { EditorApp } from '@10coding-resume/editor'
import '@10coding-resume/editor/style.css'
```

宿主需要注册 Pinia，并挂载命令式弹窗与 Toast 宿主：

```vue
<EditorApp
  resume-id="resume-chen"
  initial-view="edit"
  @back="router.push('/')"
  @templates="router.push('/templates')"
/>
<DialogHost />
<ToastHost />
```

## 导出

- `EditorApp`：完整编辑器
- `EditorPaper`：纸张画布
- `DialogHost` / `ToastHost`：全局交互宿主
- `ShareDialogContent`：分享弹窗内容
- `useResumeStore` / `useEditorUiStore` / `useExportStore` / `useToastStore`
- `useDialog` / `confirm`
- `buildPlainText`

## 边界

编辑器包不依赖 Vue Router。返回工作台、打开模板库由宿主通过 `back` / `templates` 事件处理。

路由离开确认保留在 web 宿主中，因为它依赖 `onBeforeRouteLeave`。

## Playground

调试入口：

```bash
pnpm --filter @10coding-resume/playground-editor dev
```

默认地址：`http://localhost:5177`
