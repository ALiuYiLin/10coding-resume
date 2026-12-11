# 组件改动检查清单

## 代码

- [ ] 组件在 `src/components/ui/` 或 `src/components/` 下，目录名 kebab-case
- [ ] `<script setup lang="ts">`，props 有类型，`class?: HTMLAttributes['class']`
- [ ] 变体在 `variants.ts`，`defaultVariants` 明确
- [ ] 类名经 `cn()`，冲突类可被使用方覆盖
- [ ] 无硬编码 hex（插图类令牌除外，且已进 `tokens.css`）
- [ ] 无 `@/` 导入：

```bash
rg "from '@/" packages/components/src || echo "OK: 无别名导入"
```

- [ ] 组件 `index.ts` 与 `src/index.ts` 均已导出
- [ ] 单文件 ≤ 300 行（模板 + script + scoped 样式），超出拆子组件或 variants

## 构建

```bash
pnpm --filter @10coding-resume/components type-check
pnpm --filter @10coding-resume/components build
node .dsh/skills/resume-verify/scripts/check-dist.mjs
```

- [ ] `dist/index.mjs` 导出中包含新组件
- [ ] `dist/style.css` 含新用到的工具类（例如 `rg "\.rounded-card" packages/components/dist/style.css`）
- [ ] `dist/types/**/*.d.ts` 中无 `@/`

## 文档

- [ ] `docs/components/<name>.md` 已补：示例、用法代码、Props/Slots/Events
- [ ] `.vitepress/config.ts` 侧边栏已注册
- [ ] `pnpm docs:build` 通过

## 边界情况

- [ ] 组件在 `.vp-doc` 内测试过（文档站示例即测试）
- [ ] 空数据 / 超长文本 / 禁用态
- [ ] 支持 `class` 覆盖（宽度、外边距）
