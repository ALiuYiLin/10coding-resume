---
name: resume-verify
description: "在提交或交付前验证 10coding Resume 的 pnpm workspace（web + components + docs）时使用：类型检查、构建顺序、dist 导出与样式断言、预览截图与清理。"
whenToUse: "改完组件/文档/web、准备 commit 或交付前。"
---

# 仓库验证

## 验证矩阵

```bash
pnpm type-check                 # web（vue-tsc --build）+ components（vue-tsc --noEmit）
pnpm build                      # components → docs → web（pnpm -r 按拓扑排序）
node .dsh/skills/resume-verify/scripts/check-dist.mjs
node .dsh/skills/resume-todo/scripts/check-todo.mjs
```

`check-dist.mjs` 断言：产物齐全、ESM 导出 17 个成员、`style.css` 含关键令牌与工具类、`.d.ts` 不含 `@/` 别名。

## 只改了其中一块时

| 改动 | 最小验证 |
| --- | --- |
| components | `pnpm --filter @10coding-resume/components type-check` + `build` + check-dist |
| docs | `pnpm docs:build`（会读 dist，先构建组件库） |
| web | `pnpm --filter @10coding-resume/web type-check` + `build` |
| 多处 | 全量 `pnpm type-check && pnpm build` |

## 预览与截图

- web dev：5173；docs dev：5175；docs preview：4173。
- 无头 Chrome 可用 `--headless=new --screenshot=<path> --window-size=1280,900`，临时 profile 放 `$env:TEMP`，结束后删除。
- 组件是否“被 reset 掉”只能靠截图/计算样式确认，`build` 通过不代表视觉正确。

## 收尾

- [ ] 停掉所有后台 job（dev / preview / screenshot）
- [ ] 杀掉测试用 headless Chrome 进程（按 `--user-data-dir` 匹配，别误杀用户浏览器）
- [ ] `git status` 干净：无 `dist/`、无 `.vitepress/cache/`、无临时截图
- [ ] TODO.md 与实际状态一致：完成的任务已删除；清空时文件已删除
- [ ] 不把 `packages/components/dist` 或 `docs/.vitepress/dist` 加进提交

## 已知边界

- TypeScript 固定 `~5.9.3`：`vue-tsc@3` 依赖 `typescript/lib/tsc`，TS 7 会直接报错，验证时不要升级。
- 依赖构建脚本：`pnpm-workspace.yaml` 的 `allowBuilds.esbuild: true`，不要删。
