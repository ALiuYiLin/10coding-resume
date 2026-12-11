export type ResumeStatus = 'applied' | 'draft' | 'archived'

export type ScoreTone = 'accent' | 'muted' | 'warning'

export interface ResumeMock {
  id: string
  title: string
  score: string
  note: string
  progress: number
  scoreTone: ScoreTone
  status: ResumeStatus
}

export const resumes: ResumeMock[] = [
  {
    id: 'resume-chen',
    title: '陈墨 · 高级前端工程师',
    score: 'ATS 92',
    note: '6 个区块 · 2 天前',
    progress: 72,
    scoreTone: 'accent',
    status: 'applied',
  },
  {
    id: 'resume-pm',
    title: '林知夏 · 产品经理',
    score: 'ATS 78',
    note: '5 个区块 · 5 天前',
    progress: 63,
    scoreTone: 'muted',
    status: 'draft',
  },
  {
    id: 'resume-en',
    title: 'Mo Chen · Senior FE',
    score: 'ATS 64',
    note: '4 个区块 · 1 周前',
    progress: 50,
    scoreTone: 'warning',
    status: 'archived',
  },
  {
    id: 'resume-ops',
    title: '陈墨 · 增长运营版',
    score: 'ATS 71',
    note: '5 个区块 · 2 周前',
    progress: 58,
    scoreTone: 'muted',
    status: 'applied',
  },
]

export type TemplateLayout = 'single' | 'two-col' | 'dense'

export interface TemplateMock {
  id: string
  name: string
  meta: string
  description: string
  uses: number
  passRate?: number
  pages?: number
  tag: string
  layout: TemplateLayout
  accent: string
}

export const currentTemplate: TemplateMock = {
  id: 'swiss',
  name: '瑞士单栏',
  meta: 'SWISS SINGLE COLUMN · 简册 STUDIO',
  description:
    '两栏个人信息、单栏正文。标题层级与关键词密度按 300+ 个技术岗位 JD 校准，机器解析与人工阅读都顺畅。',
  uses: 12480,
  passRate: 92,
  pages: 1,
  tag: '技术岗 · 单栏',
  layout: 'single',
  accent: '#16191b',
}

export const moreTemplates: TemplateMock[] = [
  {
    id: 'navy',
    name: '深蓝双栏',
    meta: 'NAVY TWO COLUMN',
    description: '左侧信息栏 + 右侧经历，适合技术岗与管理岗。',
    uses: 9214,
    tag: '技术岗 · 双栏',
    layout: 'two-col',
    accent: '#1f3a5f',
  },
  {
    id: 'brick',
    name: '砖红页眉',
    meta: 'BRICK HEADER',
    description: '页眉强调个人品牌，项目多时依然清晰。',
    uses: 7806,
    tag: '设计向 · 项目多',
    layout: 'two-col',
    accent: '#a6472f',
  },
  {
    id: 'academic',
    name: '极简学术',
    meta: 'MINIMAL ACADEMIC',
    description: '论文与研究方向优先，适合学术/研究岗位。',
    uses: 5120,
    tag: '学术 · 论文',
    layout: 'single',
    accent: '#4a5568',
  },
  {
    id: 'dense',
    name: '密集单栏',
    meta: 'DENSE SINGLE COLUMN',
    description: '信息密度高，一页放下更多经历与课程。',
    uses: 4038,
    tag: '应届 · 信息多',
    layout: 'dense',
    accent: '#14584a',
  },
]

export type ApplicationColumnKey = 'applied' | 'talking' | 'interview' | 'offer'

export interface ApplicationCard {
  id: string
  company: string
  initial: string
  role: string
  source: string
  ats: string
  time: string
  status?: string
  schedule?: { title: string; subtitle: string }
  offer?: { salary: string; deadline: string }
  highlight?: boolean
}

export interface ApplicationColumn {
  key: ApplicationColumnKey
  label: string
  count: number
  items: ApplicationCard[]
}

export const applicationColumns: ApplicationColumn[] = [
  {
    key: 'applied',
    label: '已投递',
    count: 6,
    items: [
      {
        id: 'app-xhs',
        company: '小红书',
        initial: '小',
        role: '高级前端工程师',
        source: 'Boss直聘',
        ats: 'ATS 92',
        time: '2 天前',
      },
      {
        id: 'app-pdd',
        company: '拼多多',
        initial: '拼',
        role: '前端工程师 · 增长',
        source: '内推 · 王琳',
        ats: 'ATS 86',
        time: '3 天前',
        status: '待回复',
      },
      {
        id: 'app-mihoyo',
        company: '米哈游',
        initial: '米',
        role: 'Web 前端开发',
        source: '官网投递',
        ats: 'ATS 78',
        time: '5 天前',
      },
      {
        id: 'app-didi',
        company: '滴滴',
        initial: '滴',
        role: '资深前端工程师',
        source: 'Boss直聘',
        ats: 'ATS 74',
        time: '7 天前',
        status: '7 天未回复',
      },
    ],
  },
  {
    key: 'talking',
    label: '沟通中',
    count: 4,
    items: [
      {
        id: 'app-bytedance',
        company: '字节跳动',
        initial: '字',
        role: '高级前端工程师',
        source: '内推 · 张一',
        ats: 'ATS 90',
        time: '昨天 18:20',
      },
      {
        id: 'app-meituan',
        company: '美团',
        initial: '美',
        role: '前端工程师',
        source: '猎头推荐',
        ats: 'ATS 84',
        time: '昨天 11:05',
      },
      {
        id: 'app-ant',
        company: '蚂蚁集团',
        initial: '蚂',
        role: '前端 · 体验技术',
        source: '官网投递',
        ats: 'ATS 81',
        time: '3 天前',
      },
    ],
  },
  {
    key: 'interview',
    label: '面试',
    count: 2,
    items: [
      {
        id: 'app-tencent',
        company: '腾讯',
        initial: '腾',
        role: '高级前端工程师',
        source: '内推 · 李森',
        ats: 'ATS 95',
        time: '昨天 09:12',
        schedule: { title: '明天 14:00 · 二面', subtitle: '线上 · 腾讯会议 45 分钟' },
        highlight: true,
      },
      {
        id: 'app-netease',
        company: '网易',
        initial: '网',
        role: '前端技术专家',
        source: 'Boss直聘',
        ats: 'ATS 88',
        time: '2 天前 15:40',
        schedule: { title: '周四 10:30 · 一面', subtitle: '杭州 · 网易大厦 B 座' },
        highlight: true,
      },
    ],
  },
  {
    key: 'offer',
    label: 'Offer',
    count: 1,
    items: [
      {
        id: 'app-kuaishou',
        company: '快手',
        initial: '快',
        role: '前端工程师',
        source: '猎头推荐',
        ats: 'ATS 89',
        time: '昨天 20:05',
        status: '需回复',
        offer: { salary: '年薪 42w · 15 薪', deadline: '回复截止 3 月 28 日' },
        highlight: true,
      },
    ],
  },
]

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
      start: '2022.03',
      end: '至今',
      description:
        '主导增长中台前端架构升级，活动页搭建耗时由 3 天降至 4 小时，覆盖 120+ 营销页。\n建设统一投放组件库（48 个组件），接入 6 条业务线。',
    },
    {
      id: 'exp-meituan',
      company: '美团',
      role: '前端工程师',
      period: '2019.07 — 2022.02',
      start: '2019.07',
      end: '2022.02',
      description:
        '重构外卖商家后台 12 个核心模块，代码量减少 40%，线上缺陷率下降 28%。\n搭建可视化数据看板，支持 30+ 指标自由组合，团队日活使用率 76%。',
    },
    {
      id: 'exp-alibaba',
      company: '阿里巴巴',
      role: '前端开发实习生',
      period: '2018.06 — 2019.06',
      start: '2018.06',
      end: '2019.06',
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

export const dashboardResumes = resumes.slice(0, 3)
