---
name: resume-pen-extract
description: "从 ui/pencil/10coding-resume.pen 提取设计变量或组件规格到组件库令牌与实现时使用：解析 .pen JSON 的 variables、variants、字号/圆角/间距，并处理与 ui/README.md 的冲突。"
whenToUse: "需要新增令牌、核对尺寸/字号/圆角、从设计稿补一个组件，或怀疑实现与设计稿不一致时。"
---

# 从设计稿提取

## 事实

- 设计稿是 JSON（`version: "2.25"`），约 580KB：顶层 `variables` + `children`。
- 基础组件是 `type: "variants"` 节点，子帧命名 `<组件>/<状态>`（如 `按钮/primary`、`徽章/warn`）。
- 颜色引用变量：`fill: "$accent"`；规格字段是 `fontSize`、`fontWeight`、`padding`、`cornerRadius`、`gap`。
- 图标节点 `library: "lucide"`，组件库由调用方传入图标组件，不内置图标依赖。
- **以 `.pen` 为准**。`ui/README.md` 里的 accent 是旧值 `#0E7C66`，`.pen` 是 `#14584A`；发现不一致时报告，不要静默选择。

## 流程

1. 用临时 Node 脚本遍历设计稿（不写入仓库），先打印 `variables`，再按 `name` 过滤到目标组件。
2. 把 `$foo` 映射为 `--resume-foo`；缺的令牌补进 `packages/components/src/styles/tokens.css`。
3. 在 `packages/components/src/styles/theme.css` 增加语义别名（如 `--color-accent-foreground`），组件里只写语义类。
4. 组件实现对照规格：字号 12.5 / 12 / 11.5 / 10.5，圆角 4 / 8 / 12，间距 9×14、3×7 等。
5. 用无头 Chrome 读计算样式验收，不只靠肉眼。

## 不要做

- 不把整份 `.pen` 打印到上下文；分段遍历、只输出目标子树。
- 不把设计稿原名（`$panel-soft`）带进组件类名。
- 不为了“凑齐”而发明设计稿里没有的颜色/圆角。

## 参考

- `references/pen-json.md`：结构说明与遍历脚本片段。
