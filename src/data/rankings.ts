export interface RankingWeight {
  dimension: string;
  weight: number;
  description: string;
}

export const RANKING_WEIGHTS: RankingWeight[] = [
  { dimension: '稳定性', weight: 25, description: '长期在线率、晚高峰可用性与故障恢复记录' },
  { dimension: '线路与网络表现', weight: 20, description: '入口冗余、跨境路由架构（IEPL/IPLC/BGP）与延迟抖动' },
  { dimension: '套餐性价比', weight: 20, description: '真实月均成本、单位流量单价与倍率透明度' },
  { dimension: '信息透明度', weight: 15, description: '官网条款、重置规则、设备限制与退款政策清晰度' },
  { dimension: '客户端体验', weight: 10, description: 'Clash / Shadowrocket / v2rayN / Hiddify 订阅兼容性' },
  { dimension: '售后与政策', weight: 10, description: '工单响应机制、公告透明度与服务变更告知' },
];

export interface RankingCategory {
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  description: string;
  focus: string;
  updatedAt: string;
  methodologyNote: string;
  changelog: { date: string; note: string }[];
}

export const RANKING_CATEGORIES: RankingCategory[] = [
  {
    slug: '2027',
    title: '2027机场推荐榜',
    h1: '2027机场推荐排行榜：年度分层评估与选择指南',
    seoTitle: '2027机场推荐排行榜｜2027机场排名与分层评估清单',
    description:
      '基于稳定性、线路架构、套餐性价比、信息透明度、客户端体验与售后政策六大维度整理的 2027 年度机场排行榜与核查框架。',
    focus: '年度综合分层推荐（专线、中转均衡、学生月付、大流量）',
    updatedAt: '2026-12-27',
    methodologyNote:
      '本榜单严格区分“已核验资料”与“待核实项”。未完成当期一手账单与线路实测的品牌不赋予虚构分值，商业合作不决定客观排序。',
    changelog: [
      { date: '2026-12-27', note: '建立 2027 年度六维加权评分体系与首批分层观察样本档案。' },
    ],
  },
  {
    slug: '2026',
    title: '2026年度总结榜',
    h1: '2026机场推荐年度总结与市场观察',
    seoTitle: '2026机场推荐年度总结｜市场变化、线路趋势与复盘榜单',
    description:
      '复盘 2026 年中文机场市场在专线成本、协议演进（Mihomo/Hysteria2/Reality）、套餐结构与服务透明度方面的关键变化。',
    focus: '2026 年度复盘、市场趋势与长期留存观察',
    updatedAt: '2026-12-27',
    methodologyNote: '结合 2026 年全年公开协议演进、客户端生态变迁与套餐定价规律整理。',
    changelog: [
      { date: '2026-12-27', note: '发布 2026 年度市场复盘框架与历史观察记录。' },
    ],
  },
  {
    slug: 'stability',
    title: '稳定性观察榜',
    h1: '2027稳定机场推荐：长期在线率与稳定性观察榜',
    seoTitle: '2027稳定机场推荐｜靠谱机场与长期稳定性观察榜',
    description:
      '聚焦网络服务长期稳定性、多入口冗余设计、晚高峰丢包控制与运营透明度，帮助办公与开发者筛选靠谱的稳定机场。',
    focus: '晚高峰稳定性、多入口冗余与低抖动表现',
    updatedAt: '2026-12-27',
    methodologyNote: '稳定性权重占总评分 25%，重点核查故障公告透明度与多线容灾能力。',
    changelog: [
      { date: '2026-12-27', note: '上线稳定性观察榜及办公场景核查清单。' },
    ],
  },
  {
    slug: 'value',
    title: '性价比榜',
    h1: '2027性价比机场推荐：价格、流量与线路均衡榜',
    seoTitle: '2027性价比机场推荐｜月均成本与流量均衡排行榜',
    description:
      '围绕真实月均成本、单位 GB 流量价格、倍率透明度与日常可用性，整理适合大多数用户的 2027 性价比机场评估清单。',
    focus: '真实月均成本与日常体验的平衡点',
    updatedAt: '2026-12-27',
    methodologyNote: '结合本站套餐性价比计算器模型，剔除隐藏高倍率带来的虚高流量标称。',
    changelog: [
      { date: '2026-12-27', note: '上线性价比榜与月均成本核算标准。' },
    ],
  },
  {
    slug: 'budget',
    title: '学生预算榜',
    h1: '2027便宜机场与学生预算榜：低门槛月付分析',
    seoTitle: '2027便宜机场推荐｜学生预算与低价月付机场分析榜',
    description:
      '面向学生与轻度预算用户的 2027 低价月付机场观察榜，重点提示低价套餐的超售风险、倍率规则与月付止损策略。',
    focus: '低门槛月付、轻度检索与备用订阅方案',
    updatedAt: '2026-12-27',
    methodologyNote: '预算型榜单强制要求核查是否支持月付，不推荐盲目购买超低价多年付。',
    changelog: [
      { date: '2026-12-27', note: '上线学生预算榜与低价套餐避坑提示。' },
    ],
  },
  {
    slug: 'iepl',
    title: '专线线路榜',
    h1: '2027专线机场推荐：IEPL 与 IPLC 线路观察榜',
    seoTitle: '2027专线机场推荐｜IEPL与IPLC低延迟专线排行榜',
    description:
      '深入解析 IEPL 与 IPLC 跨境内网专线架构，梳理专线类机场在延迟、丢包、倍率与价格区间上的核心核查指标。',
    focus: 'IEPL / IPLC 专线接入、低延迟与高抗拥堵能力',
    updatedAt: '2026-12-27',
    methodologyNote: '区分真正跨境内网专线与普通公网中转，未核验路由证据的条目均标注待核实。',
    changelog: [
      { date: '2026-12-27', note: '上线专线线路榜及 IEPL/IPLC 识别标准。' },
    ],
  },
  {
    slug: 'traffic',
    title: '大流量榜',
    h1: '2027大流量机场推荐：高额度流量与影音场景榜',
    seoTitle: '2027大流量机场推荐｜高流量套餐与流媒体场景排行榜',
    description:
      '针对 4K 流媒体、云端备份与多设备共享场景整理的 2027 大流量机场观察榜，重点对比额度、限速策略与倍率折算。',
    focus: '高月度流量额度、单连接速率与倍率折算',
    updatedAt: '2026-12-27',
    methodologyNote: '综合评估标称流量、倍率系数与公平使用条款（FUP）。',
    changelog: [
      { date: '2026-12-27', note: '上线大流量榜与公平使用条款核查项。' },
    ],
  },
];

export function getRankingBySlug(slug: string): RankingCategory | undefined {
  return RANKING_CATEGORIES.find((r) => r.slug === slug);
}
