export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  start: string
  end: string
  description: string
}

export interface ProjectItem {
  name: string
  role: string
  year: string
  description: string
}

export interface EducationItem {
  school: string
  degree: string
  period: string
}

export interface AwardItem {
  title: string
  source: string
  year: string
  description: string
}

export interface CustomSection {
  id: string
  title: string
  content: string
}

export interface EditorResume {
  name: string
  headline: string
  contact: string
  targetRole: string
  targetCompanies: string
  summary: string
  customSections: CustomSection[]
  experiences: ExperienceItem[]
  projects: ProjectItem[]
  education: EducationItem[]
  skills: string
  languages: string
  awards: AwardItem[]
}

export const editorResume: EditorResume = {
  name: '陈墨',
  headline: '高级前端工程师 · 6 年经验',
  contact: '上海 · 138 0013 8000 · chenmo@mail.com · github.com/chenmo',
  targetRole: '高级前端工程师',
  targetCompanies: '字节跳动、小红书',
  customSections: [],
  summary:
    '6 年前端经验，专注 B 端与增长中台建设。主导 3 次架构升级，将核心页面 LCP 从 3.2s 优化至 0.9s，支撑日均 2600 万 PV。熟悉跨端渲染、数据可视化与低代码搭建，习惯用量化结果衡量技术价值。',
  experiences: [
    {
      id: 'exp-bytedance',
      company: '字节跳动',
      role: '高级前端工程师',
      period: '2022.03 — 至今',
      start: '2022-03',
      end: '至今',
      description:
        '主导增长中台前端架构升级，活动页搭建耗时由 3 天降至 4 小时，覆盖 120+ 营销页。\n建设统一投放组件库（48 个组件），接入 6 条业务线。',
    },
    {
      id: 'exp-meituan',
      company: '美团',
      role: '前端工程师',
      period: '2019.07 — 2022.02',
      start: '2019-07',
      end: '2022-02',
      description:
        '重构外卖商家后台 12 个核心模块，代码量减少 40%，线上缺陷率下降 28%。\n搭建可视化数据看板，支持 30+ 指标自由组合，团队日活使用率 76%。',
    },
    {
      id: 'exp-alibaba',
      company: '阿里巴巴',
      role: '前端开发实习生',
      period: '2018.06 — 2019.06',
      start: '2018-06',
      end: '2019-06',
      description: '参与千牛工作台组件开发，独立完成 8 个业务组件与配套单元测试。',
    },
  ],
  projects: [
    {
      name: '增长中台可视化搭建平台',
      role: '技术负责人',
      year: '2023',
      description: '面向运营的低代码活动页平台，拖拽生成页面；模板复用率 68%，人力投入减少 50%。',
    },
    {
      name: '营销数据看板',
      role: '核心开发',
      year: '2022',
      description: '封装 18 类图表组件，支持 200 万行数据分片渲染，交互帧率稳定在 55fps。',
    },
  ],
  education: [
    { school: '浙江大学', degree: '计算机科学与技术 · 硕士', period: '2016 — 2019' },
    { school: '华中科技大学', degree: '软件工程 · 本科', period: '2012 — 2016' },
  ],
  skills:
    'TypeScript · React · Vue 3 · Node.js · 性能优化 · 数据可视化 · Webpack / Vite · 低代码搭建',
  languages: '英语 CET-6（可作为工作语言）· 普通话（母语）',
  awards: [
    {
      title: '年度技术突破奖',
      source: '字节跳动 · 团队奖',
      year: '2023',
      description: '主导的增长中台项目获年度技术突破奖，服务 6 条业务线。',
    },
    {
      title: '优秀毕业生',
      source: '浙江大学 · 计算机学院',
      year: '2019',
      description: '计算机学院优秀毕业生，毕业设计获评优秀。',
    },
  ],
}
