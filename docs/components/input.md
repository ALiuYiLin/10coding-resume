# Input 输入框

单行输入与多行文本。受控组件，使用 `v-model` 绑定字符串。

<script setup lang="ts">
import { ref } from 'vue'
import { Input, Label, Textarea } from '@10coding-resume/components'

const name = ref('陈墨')
const company = ref('')
const summary = ref('主导增长中台前端架构升级，将活动页搭建耗时从 3 天缩短至 4 小时。')
</script>

## 单行输入

<div class="demo demo--stack" style="max-width: 320px">
  <Label for="name">姓名</Label>
  <Input id="name" v-model="name" placeholder="请输入姓名" />
</div>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Input } from '@10coding-resume/components'

const name = ref('陈墨')
</script>

<template>
  <Input v-model="name" placeholder="请输入姓名" />
</template>
```

## 多行文本

<div class="demo demo--stack" style="max-width: 320px">
  <Label for="summary">工作描述</Label>
  <Textarea id="summary" v-model="summary" />
</div>

`Textarea` 默认最小高度 88px，字号 12px，行高更宽松。

## 占位与禁用

<div class="demo demo--stack" style="max-width: 320px">
  <Input v-model="company" placeholder="公司 · 团队" />
  <Input model-value="不可编辑" disabled />
</div>

## API

### Input

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` / `v-model` | `string` | `''` | 输入值 |
| `class` | `string` | — | 追加 class |

其余属性（`placeholder`、`type`、`id`、`disabled` 等）透传到原生 `<input>`。

### Textarea

与 `Input` 相同的 `v-model` 与 `class`，其余属性透传到原生 `<textarea>`。

### Label

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `for` | `string` | — | 关联控件的 id |
| `class` | `string` | — | 追加 class |

`Label` 基于 reka-ui 的 `Label`，点击标签会聚焦对应控件。
