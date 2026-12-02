/* Chat 演示站的本地知识库：会话 + 回复规则 + 六张架构图。
 * 纯前端规则匹配，不调用任何后端 API / 大模型 / 数据库。 */
window.CHAT_DATA = {
  agent: {
    name: 'BM CommerceBrain',
    subtitle: '企业级电商经营智能体 · 演示模式',
    notice: '演示站点 · 回复基于本地项目知识库生成，不接入后端服务',
  },
  diagrams: [
    { id: '00', title: '项目群总架构', full: 'assets/img/full/00-overview.svg', thumb: 'assets/img/preview/00-overview.webp', tags: ['总架构','整体','六层','分层','项目群','全景'],
      summary: '经营目标 → 计划 → 编排 → 运行时 → 能力 / 外部系统，六层分层。实线走主流程，虚线走回评与治理；外部写入一律经能力适配层，不进入模型可改写范围。',
      points: ['双向形态：自建掌控运行时全栈 / 嵌入只交付能力与证据', '模型只产候选 ActionPlan，不直接执行', '闭环：目标 → 计划 → 编排 → 能力 → 数据 → 门禁 → 发布'] },
    { id: '01', title: 'AgentCore 智能体运行时', full: 'assets/img/full/01-agentcore.svg', thumb: 'assets/img/preview/01-agentcore.webp', tags: ['运行时','上下文','缓存','成本','AgentCore','工具','步数'],
      summary: '一套运行时，两种形态都能装。上下文按层装配、工具边界决定步数、状态与产物分离，让「能力被调用的那一刻」干净、可算、可追。',
      points: ['单步注入 18k → 9.6k（-47%），命中率不降', '缓存命中 41% → 68%，单任务成本 0.62 → 0.41 元', '步数 9.4 → 6.1，工具异常未处置 6.8% → 2.1%', '断点续跑 100%，Token 按 Agent / 工具 / 模型三层归集'] },
    { id: '02', title: 'FlowEngine 智能任务编排', full: 'assets/img/full/02-flowengine.svg', thumb: 'assets/img/preview/02-flowengine.webp', tags: ['编排','流程','DSL','编译','版本','引擎','FlowEngine','A2A'],
      summary: '一套画布、两套引擎。把 Canvas / Graphon / 原业务流程 / 阿里 DSL 归一到同一版本模型，结构 / 契约 / 依赖三重校验。',
      points: ['54 类校验码；编译 P95 4.2s → 0.8s，无效图 0 进生产', '37 个发布版本 0 回滚；一次通过率 58% → 86%', '双引擎并存，历史 SOP 不重画；迁移 2 人日 → 0.5 人日', 'A2A 服务化：下发 / 流式 / 取消 / 幂等，外部接入 3 → 0.5 人日'] },
    { id: '03', title: 'CommerceBrain 经营决策', full: 'assets/img/full/03-commercebrain.svg', thumb: 'assets/img/preview/03-commercebrain.webp', tags: ['决策','计划','SOP','门禁','人工','CommerceBrain','21天','状态机'],
      summary: '目标 / 计划 / 执行分权，模型只出分析与建议，计划层持目标与阶段约束。SOP 落成状态机，门禁只推阶段不授权动作。',
      points: ['计划 6 态 / 任务 16 态 / 触发器 5 类；跨会话续跑 62% → 100%', '阶段按期率 71% → 93%，越级 0 次', '人工接管是设计：接管率 34% → 12%，建议直接执行 0 次', '一份冻结事实多专家共用，数值冲突 2.3 处/10 份 → 0'] },
    { id: '04', title: 'CapabilityHub 能力市场', full: 'assets/img/full/04-capabilityhub.svg', thumb: 'assets/img/preview/04-capabilityhub.webp', tags: ['能力','技能','市场','MCP','ACP','Connector','授权','CapabilityHub'],
      summary: '嵌入形态下不掌控运行时，能交付的只有「能力」——所以技能必须像软件包一样有版本、有依赖、有授权、可回滚。',
      points: ['八类资产一套模型，新增类型 0 张新表；37 endpoint / 43 operation', '技能四道校验 + 候选冻结；复用率 38% → 64%', '授权前置，粒度到资源版本，越权 0 次', '三种协议一套抽象，新系统接入 2 → 0.5 人日，编排层 0 改动'] },
    { id: '05', title: 'DataOps × EvalOps 数据与评测', full: 'assets/img/full/05-dataops-evalops.svg', thumb: 'assets/img/preview/05-dataops-evalops.webp', tags: ['数据','事实','评测','门禁','证据','DataOps','EvalOps','测试'],
      summary: '嵌入形态下平台侧对话过程拿不到，只能抓「它调我们的那一刻」——每个数字自带来源、口径与证据。',
      points: ['8 组 / 33 度量 / 9 维度，事实覆盖率 100%；模型只引事实 ID', '封存快照 SHA-256；取数 3 → 1，等待 42s → 14s（-67%）', '五类反例 + 三值判定；带错数字报告 0 份外发', '发布门禁 make all；971 测试文件，增量 12 分钟 → 90 秒，事故 0 起'] },
  ],
  sessions: [
    { id: 'Y3FJ7F', title: 'BM 项目群总架构', diagram: '00', first: '帮我梳理一下 BM 项目群的整体架构' },
    { id: 'AC8K21', title: 'AgentCore 运行时演讲稿', diagram: '01', first: 'AgentCore 怎么做到一套运行时两种形态都能装？' },
    { id: 'FE3M90', title: 'FlowEngine 双引擎解析', diagram: '02', first: '多个平台的 DSL 是怎么统一编排的？' },
    { id: 'CB7Q44', title: 'CommerceBrain 决策闭环', diagram: '03', first: 'SOP 怎么变成可执行的长周期计划？' },
    { id: 'CH5X18', title: 'CapabilityHub 能力资产化', diagram: '04', first: '能力怎么资产化才能装进别人的底座？' },
    { id: 'EV9D63', title: '数据可信与发布门禁', diagram: '05', first: '怎么保证每个数字都有证据、上线不出事故？' },
  ],
  quickCards: [
    { icon: '◈', title: '讲整体架构', desc: '六层分层与双形态交付', prompt: '帮我梳理一下 BM 项目群的整体架构' },
    { icon: '◎', title: '拆运行时', desc: '上下文装配与成本控制', prompt: 'AgentCore 怎么做到一套运行时两种形态都能装？' },
    { icon: '⇄', title: '看编排引擎', desc: '多 DSL 归一与双引擎', prompt: '多个平台的 DSL 是怎么统一编排的？' },
    { icon: '◇', title: '数据可信', desc: '事实层与发布门禁', prompt: '怎么保证每个数字都有证据、上线不出事故？' },
  ],
  /* 兜底回答 */
  fallback: {
    summary: '这是 BM 企业级电商智能体平台的交互演示。我基于本地项目知识库回答，可以从六张架构图里选一个方向深入——整体架构、运行时、编排、经营决策、能力市场，或数据与评测。',
    points: ['点击左侧会话可切换不同主题', '输入关键词如「缓存 / 编排 / 门禁 / 授权」会自动匹配对应架构图', '点击架构图可放大、全屏查看高清矢量原图'],
  },
};
