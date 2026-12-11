<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref } from 'vue'

import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Plus,
  Redo2,
  Sparkles,
  Trash2,
  Undo2,
} from '@lucide/vue'
import { Button, Field, Input, Textarea } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import ExportDialog from '@/components/ExportDialog.vue'
import { editorResume } from '@/data/mock'

const router = useRouter()

const resume = reactive(structuredClone(editorResume))
const experience = resume.experiences[0]!

const view = ref<'edit' | 'preview' | 'suggest'>('edit')
const activeBlock = ref('工作经历')
const dialogOpen = ref(false)
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

const viewTabs = [
  { key: 'edit', label: '编辑' },
  { key: 'preview', label: '预览' },
  { key: 'suggest', label: '建议' },
] as const

const blocks = [
  { name: '基本信息' },
  { name: '求职意向' },
  { name: '教育经历', count: '2' },
  { name: '工作经历', count: '3' },
  { name: '项目经历', count: '2' },
  { name: '技能标签', count: '12' },
  { name: '语言与证书', count: '2' },
]

const versions = [
  { name: 'v3 · 当前版本', time: '刚刚', active: true },
  { name: 'v2 · 导出前', time: '昨天 18:24', active: false },
  { name: 'v1 · 初稿', time: '3 天前', active: false },
]

const layoutThumbs = ['single', 'two-col', 'dense'] as const

const suggestion =
  '主导增长中台架构升级，活动页搭建耗时由 3 天降至 4 小时，覆盖 120+ 营销页。'

const showLeft = computed(() => view.value !== 'preview')
const showRight = computed(() => view.value !== 'preview')

function applySuggestion(): void {
  const rest = experience.description.split('\n').slice(1).join('\n')
  experience.description = rest ? `${suggestion}\n${rest}` : suggestion
}

function onExport(payload: { format: string; filename: string }): void {
  dialogOpen.value = false
  const extension = payload.format === '纯文本' ? 'txt' : payload.format.toLowerCase()
  toast.value = `已生成 ${payload.filename}.${extension}`
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 2600)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <div class="editor">
    <header class="topbar">
      <div class="topbar-left">
        <button type="button" class="icon-btn" aria-label="返回工作台" @click="router.push('/')">
          <ArrowLeft :size="15" />
        </button>
        <div class="doc-info">
          <div class="doc-name">陈墨 · 高级前端工程师</div>
          <div class="doc-status">已保存 · 2 分钟前</div>
        </div>
      </div>

      <div class="view-tabs" role="tablist" aria-label="编辑器视图">
        <button
          v-for="tab in viewTabs"
          :key="tab.key"
          type="button"
          role="tab"
          class="view-tab"
          :class="{ 'view-tab--active': view === tab.key }"
          :aria-selected="view === tab.key"
          @click="view = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="topbar-right">
        <button type="button" class="icon-btn" aria-label="撤销">
          <Undo2 :size="14" />
        </button>
        <button type="button" class="icon-btn" aria-label="重做">
          <Redo2 :size="14" />
        </button>
        <span class="divider-v" />
        <Button variant="secondary" size="sm">分享</Button>
        <Button variant="secondary" size="sm">预览</Button>
        <Button size="sm" @click="dialogOpen = true">
          <Download />
          导出 PDF
        </Button>
      </div>
    </header>

    <div class="editor-body">
      <aside v-if="showLeft" class="left-panel">
        <div class="panel-head">
          <strong>简历区块</strong>
          <button type="button" class="icon-btn" aria-label="添加区块">
            <Plus :size="13" />
          </button>
        </div>

        <div class="block-list">
          <button
            v-for="block in blocks"
            :key="block.name"
            type="button"
            class="block-row"
            :class="{ 'block-row--active': activeBlock === block.name }"
            @click="activeBlock = block.name"
          >
            <span>{{ block.name }}</span>
            <span v-if="block.count" class="mono">{{ block.count }}</span>
          </button>
        </div>

        <span class="divider-h" />

        <section class="design">
          <p class="group-label">设计</p>
          <div class="layout-thumbs">
            <button
              v-for="thumb in layoutThumbs"
              :key="thumb"
              type="button"
              class="layout-thumb"
              :class="{ 'layout-thumb--active': thumb === 'two-col' }"
              :aria-label="`版式 ${thumb}`"
            >
              <span v-for="line in 5" :key="line" class="thumb-line" />
            </button>
          </div>

          <div class="setting-row">
            <span>字体</span>
            <strong>Inter / 思源黑体</strong>
          </div>
          <div class="setting-row">
            <span>版式</span>
            <strong>双栏 · 紧凑</strong>
          </div>
          <div class="setting-row">
            <span>主色</span>
            <span class="swatches">
              <i class="swatch swatch--ink" />
              <i class="swatch swatch--accent" />
              <i class="swatch swatch--warn" />
            </span>
          </div>
        </section>

        <div class="estimate">
          <div class="row-between">
            <span class="estimate-label">页数预估</span>
            <span class="estimate-value">1 页</span>
          </div>
          <p>距离溢出第 2 页还有 62pt 空间</p>
        </div>

        <div class="sidebar-spacer" />

        <section class="versions">
          <p class="group-label">版本</p>
          <div v-for="version in versions" :key="version.name" class="version-row">
            <span :class="{ 'version-current': version.active }">{{ version.name }}</span>
            <span class="mono">{{ version.time }}</span>
          </div>
        </section>
      </aside>

      <section class="canvas">
        <div class="canvas-toolbar">
          <span class="mono">A4 · 210 × 297 MM · 1 页</span>
          <div class="zoom">
            <button type="button" class="icon-btn" aria-label="缩小">−</button>
            <span class="mono">70%</span>
            <button type="button" class="icon-btn" aria-label="放大">＋</button>
            <span class="zoom-fit">适合窗口</span>
          </div>
        </div>

        <div class="paper">
          <header class="resume-head">
            <h1>{{ resume.name }}</h1>
            <p class="headline">{{ resume.headline }}</p>
            <p class="contact">{{ resume.contact }}</p>
          </header>
          <span class="head-rule" />
          <p class="summary">{{ resume.summary }}</p>

          <section class="paper-section">
            <h2>工作经历</h2>
            <article v-for="item in resume.experiences" :key="item.id" class="entry">
              <div class="entry-head">
                <strong>{{ item.company }}</strong>
                <span class="period">{{ item.period }}</span>
              </div>
              <p class="role">{{ item.role }}</p>
              <p v-for="(line, index) in item.description.split('\n')" :key="index" class="bullet">
                · {{ line }}
              </p>
            </article>
          </section>

          <section class="paper-section">
            <h2>项目经历</h2>
            <article v-for="item in resume.projects" :key="item.name" class="entry">
              <div class="entry-head">
                <strong>{{ item.name }}</strong>
                <span class="period">{{ item.year }}</span>
              </div>
              <p class="role">{{ item.role }}</p>
              <p class="bullet">· {{ item.description }}</p>
            </article>
          </section>

          <section class="paper-section">
            <h2>教育经历</h2>
            <article v-for="item in resume.education" :key="item.school" class="entry">
              <div class="entry-head">
                <strong>{{ item.school }}</strong>
                <span class="period">{{ item.period }}</span>
              </div>
              <p class="role">{{ item.degree }}</p>
            </article>
          </section>

          <section class="paper-section">
            <h2>技能与语言</h2>
            <p class="body-line">{{ resume.skills }}</p>
            <p class="body-line">{{ resume.languages }}</p>
          </section>

          <section class="paper-section">
            <h2>荣誉与奖项</h2>
            <article v-for="item in resume.awards" :key="item.title" class="entry">
              <div class="entry-head">
                <strong>{{ item.title }}</strong>
                <span class="period">{{ item.year }}</span>
              </div>
              <p class="role">{{ item.source }}</p>
              <p class="bullet">· {{ item.description }}</p>
            </article>
          </section>
        </div>
      </section>

      <aside v-if="showRight" class="right-panel">
        <div class="panel-head">
          <div>
            <h3>工作经历</h3>
            <span class="mono">第 1 条 / 共 3 条</span>
          </div>
          <div class="panel-actions">
            <button type="button" class="icon-btn" aria-label="上移">
              <ChevronUp :size="13" />
            </button>
            <button type="button" class="icon-btn" aria-label="下移">
              <ChevronDown :size="13" />
            </button>
            <button type="button" class="icon-btn" aria-label="删除">
              <Trash2 :size="13" />
            </button>
          </div>
        </div>

        <Field label="公司" for="exp-company">
          <Input id="exp-company" v-model="experience.company" />
        </Field>

        <Field label="职位" for="exp-role">
          <Input id="exp-role" v-model="experience.role" />
        </Field>

        <div class="date-row">
          <Field label="开始时间" for="exp-start">
            <Input id="exp-start" v-model="experience.start" />
          </Field>
          <Field label="结束时间" for="exp-end">
            <Input id="exp-end" v-model="experience.end" />
          </Field>
        </div>

        <Field label="工作描述 · 支持 Markdown" for="exp-desc">
          <Textarea id="exp-desc" v-model="experience.description" />
        </Field>

        <section class="ai-card">
          <div class="row-between">
            <strong class="card-title">
              <Sparkles :size="13" />
              AI 改写建议
            </strong>
            <span class="ai-score">+6 分</span>
          </div>
          <p class="ai-copy">把「负责增长业务」换成带结果动词与指标的句子，更贴合岗位描述。</p>
          <div class="ai-result">{{ suggestion }}</div>
          <div class="ai-actions">
            <Button size="sm" @click="applySuggestion">应用改写</Button>
            <Button size="sm" variant="secondary">换一条</Button>
          </div>
        </section>

        <section class="ats-card">
          <div class="row-between">
            <strong class="card-title">ATS 关键词覆盖</strong>
            <span class="mono">18 / 21</span>
          </div>
          <div class="ats-track">
            <div class="ats-bar" />
          </div>
          <div class="keywords">
            <span class="kw kw--on">TypeScript</span>
            <span class="kw kw--on">性能优化</span>
            <span class="kw kw--warn">低代码</span>
            <span class="kw kw--warn">灰度发布</span>
          </div>
          <p class="ats-note">还缺 2 个高频词，建议在「项目经历」中补充。</p>
        </section>

        <section class="other-entries">
          <div class="row-between other-head">
            <span class="mono">同区块其他条目</span>
            <span class="mono">2</span>
          </div>
          <button
            v-for="item in resume.experiences.slice(1)"
            :key="item.id"
            type="button"
            class="other-row"
          >
            <div>
              <strong>{{ item.company }}</strong>
              <span>{{ item.role }}</span>
            </div>
            <span class="mono">{{ item.period }}</span>
          </button>
          <button type="button" class="add-entry">
            <Plus :size="12" />
            添加一条工作经历
          </button>
        </section>

        <div class="sidebar-spacer" />

        <footer class="right-foot">
          <button type="button" class="delete-btn">
            <Trash2 :size="13" />
            删除这条经历
          </button>
          <span class="mono">⌘S 已保存</span>
        </footer>
      </aside>
    </div>

    <ExportDialog
      :open="dialogOpen"
      @close="dialogOpen = false"
      @export="onExport"
    />

    <Transition name="toast">
      <div v-if="toast" class="toast">
        <Check :size="14" />
        {{ toast }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.editor {
  display: flex;
  height: 100vh;
  flex-direction: column;
  overflow: hidden;
  background: var(--color-bg);
}

.topbar {
  display: flex;
  height: 56px;
  flex: none;
  gap: 12px;
  align-items: center;
  padding: 0 14px;
  border-bottom: 1px solid var(--color-line);
  background: var(--color-panel);
}

.topbar-left {
  display: flex;
  flex: 1;
  gap: 10px;
  align-items: center;
}

.doc-info {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.doc-name {
  font-size: 12.5px;
  font-weight: 600;
}

.doc-status {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 8.5px;
}

.view-tabs {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 8px;
  background: var(--color-panel-soft);
}

.view-tab {
  padding: 4px 13px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 11.5px;
  cursor: pointer;
}

.view-tab--active {
  border: 1px solid var(--color-line);
  background: var(--color-panel);
  color: var(--color-ink);
  font-weight: 600;
}

.topbar-right {
  display: flex;
  flex: 1;
  gap: 6px;
  align-items: center;
  justify-content: flex-end;
}

.editor-body {
  display: flex;
  flex: 1;
  min-height: 0;
}

.left-panel {
  display: flex;
  width: 264px;
  flex: none;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding: 16px 14px;
  border-right: 1px solid var(--color-line);
  background: var(--color-panel);
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.panel-head strong {
  font-size: 11.5px;
  font-weight: 600;
}

.block-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.block-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--color-ink);
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

.block-row:hover {
  background: var(--color-panel-soft);
}

.block-row--active {
  background: var(--color-panel-soft);
  font-weight: 600;
}

.block-row .mono {
  font-size: 9.5px;
}

.divider-h {
  height: 1px;
  background: var(--color-line);
}

.group-label {
  margin: 0;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9.5px;
}

.design {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.layout-thumbs {
  display: flex;
  gap: 8px;
}

.layout-thumb {
  display: flex;
  width: 42px;
  height: 58px;
  flex-direction: column;
  gap: 3px;
  padding: 7px;
  border: 1px solid var(--color-line);
  border-radius: 5px;
  background: var(--color-panel);
  cursor: pointer;
}

.layout-thumb--active {
  border-color: var(--color-accent);
}

.thumb-line {
  height: 2px;
  border-radius: 1px;
  background: #dfe4e4;
}

.layout-thumb--active .thumb-line:first-child {
  background: var(--color-ink);
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-ink-2);
  font-size: 11.5px;
}

.setting-row strong {
  color: var(--color-ink);
  font-size: 11.5px;
  font-weight: 500;
}

.swatches {
  display: flex;
  gap: 5px;
}

.swatch {
  width: 12px;
  height: 12px;
  border: 1px solid rgb(20 23 26 / 10%);
  border-radius: 50%;
}

.swatch--ink {
  background: var(--color-ink);
}

.swatch--accent {
  background: var(--color-accent);
}

.swatch--warn {
  background: var(--color-warn);
}

.estimate {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px;
  border-radius: 8px;
  background: var(--color-panel-soft);
}

.estimate-label {
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.estimate-value {
  color: var(--color-accent);
  font-size: 10px;
  font-weight: 500;
}

.estimate p {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 9.5px;
}

.sidebar-spacer {
  flex: 1;
}

.versions {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.version-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.version-current {
  color: var(--color-ink);
}

.version-row .mono {
  font-size: 8.5px;
}

.canvas {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  overflow: auto;
  padding: 16px 24px 32px;
}

.canvas-toolbar {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
}

.canvas-toolbar .mono {
  font-size: 8.5px;
}

.zoom {
  display: flex;
  gap: 8px;
  align-items: center;
}

.zoom .mono {
  font-size: 9px;
}

.zoom-fit {
  color: var(--color-ink-3);
  font-size: 10px;
}

.paper {
  display: flex;
  width: 560px;
  height: 792px;
  flex: none;
  flex-direction: column;
  gap: 16px;
  padding: 40px 42px;
  background: var(--color-panel);
  box-shadow: var(--shadow-paper);
}

.resume-head h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 27px;
  font-weight: 700;
  line-height: 1.1;
}

.headline {
  margin: 3px 0 0;
  color: var(--color-ink-2);
  font-size: 10.25px;
}

.contact {
  margin: 2px 0 0;
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.head-rule {
  height: 1.5px;
  background: var(--color-ink);
}

.summary {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9.5px;
  line-height: 1.65;
}

.paper-section {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.paper-section h2 {
  margin: 0;
  color: var(--color-accent);
  font-size: 9.75px;
  font-weight: 700;
}

.entry {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.entry-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.entry-head strong {
  font-size: 10.25px;
  font-weight: 600;
}

.period {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 8.5px;
  white-space: nowrap;
}

.role {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9.75px;
}

.bullet,
.body-line {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9.5px;
  line-height: 1.55;
}

.right-panel {
  display: flex;
  width: 340px;
  flex: none;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  padding: 16px;
  border-left: 1px solid var(--color-line);
  background: var(--color-panel);
}

.right-panel h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
}

.panel-head .mono {
  font-size: 8.5px;
}

.panel-actions {
  display: flex;
  gap: 2px;
}

.date-row {
  display: flex;
  gap: 8px;
}

.date-row > * {
  flex: 1;
}

.ai-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  background: var(--color-panel-soft);
}

.card-title {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 11.5px;
  font-weight: 600;
}

.ai-score {
  color: var(--color-accent);
  font-size: 9.5px;
}

.ai-copy {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 10.5px;
}

.ai-result {
  padding: 9px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-panel);
  font-size: 10px;
  line-height: 1.5;
}

.ai-actions {
  display: flex;
  gap: 6px;
}

.ats-card {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 12px;
  border: 1px solid var(--color-line);
  border-radius: 10px;
}

.ats-track {
  height: 5px;
  overflow: hidden;
  border-radius: 3px;
  background: #edefef;
}

.ats-bar {
  width: 86%;
  height: 100%;
  border-radius: 3px;
  background: var(--color-accent);
}

.keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.kw {
  padding: 3px 7px;
  border-radius: 4px;
  font-size: 9px;
}

.kw--on {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.kw--warn {
  background: var(--color-warn-soft);
  color: var(--color-warn);
}

.ats-note {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 10px;
}

.other-entries {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.other-head {
  padding-bottom: 6px;
}

.other-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 9px;
  border: 0;
  border-radius: 7px;
  background: var(--color-panel-soft);
  text-align: left;
  cursor: pointer;
}

.other-row div {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.other-row strong {
  font-size: 11px;
  font-weight: 600;
}

.other-row span {
  color: var(--color-ink-3);
  font-size: 9.5px;
}

.other-row .mono {
  font-size: 8.5px;
}

.add-entry {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  padding: 8px 9px;
  border: 1px solid var(--color-line);
  border-radius: 7px;
  background: transparent;
  color: var(--color-ink-3);
  font-size: 10.5px;
  cursor: pointer;
}

.right-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.delete-btn {
  display: flex;
  gap: 5px;
  align-items: center;
  border: 0;
  background: none;
  color: var(--color-danger);
  font-size: 10.5px;
  cursor: pointer;
}

.right-foot .mono {
  font-size: 9px;
}

.toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 10px 16px;
  border-radius: 10px;
  background: var(--color-ink);
  color: var(--color-panel);
  font-size: 12px;
  transform: translateX(-50%);
  box-shadow: 0 12px 32px rgb(20 23 26 / 25%);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}

@media (max-width: 1200px) {
  .left-panel {
    display: none;
  }
}

@media (max-width: 900px) {
  .right-panel {
    display: none;
  }

  .paper {
    width: 100%;
    max-width: 560px;
    height: auto;
  }
}
</style>
