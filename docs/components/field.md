# Field 字段

设计稿「字段」的落地：标签 + 控件 + 可选提示，间距与字号按设计稿取值。适合表单里的每一行。

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Input, Textarea } from '@10coding-resume/components'

const company = ref('字节跳动 · 增长团队')
const description = ref('主导增长中台前端架构升级，将活动页搭建耗时从 3 天缩短至 4 小时。')
</script>

## 单行

<div class="demo demo--stack" style="max-width: 320px">
  <Field label="公司" for="field-company">
    <Input id="field-company" v-model="company" placeholder="公司 · 团队" />
  </Field>
</div>

```vue
<Field label="公司" for="field-company">
  <Input id="field-company" v-model="company" placeholder="公司 · 团队" />
</Field>
```

## 多行与提示

<div class="demo demo--stack" style="max-width: 320px">
  <Field label="工作描述" for="field-desc" hint="建议 60 字以内，突出量化结果。">
    <Textarea id="field-desc" v-model="description" />
  </Field>
</div>

`hint` 渲染在控件下方，字号 10.5，颜色 `ink-3`。

## 错误

<div class="demo demo--stack" style="max-width: 320px">
  <Field label="项目名称" for="field-error" error="请填写项目名称">
    <Input id="field-error" model-value="" />
  </Field>
</div>

```vue
<Field label="项目名称" for="field-error" error="请填写项目名称">
  <Input id="field-error" model-value="" />
</Field>
```

`error` 渲染在 hint 下方，使用 `danger` 色；非 Field 场景可单独使用 `FieldError`。

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | — | 字段名（必填） |
| `for` | `string` | — | 关联控件的 id，透传给 `Label` |
| `hint` | `string` | — | 控件下方的帮助文字 |
| `error` | `string` | — | 校验错误文案 |
| `class` | `string` | — | 追加 class |

### 插槽

| 名称 | 说明 |
| --- | --- |
| `default` | 控件，通常是 `Input` / `Textarea` / 自定义选择器 |
