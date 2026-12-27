export type VerificationStatus = 'VERIFIED' | 'PARTIAL' | 'PENDING_VERIFICATION';

export interface BrandPlan {
  planName: string;
  price: string;
  billingCycle: string;
  monthlyTraffic: string;
  resetRule: string;
  highlight?: boolean;
}

export interface BrandProfile {
  rank: number;
  slug: string;
  name: string;
  positioning: string;
  intro: string;
  officialSite: string;
  registerUrl: string;
  affiliateUrl: string;
  promoCode: string;
  isSponsored: boolean;
  commercialDisclosure: string;
  recommendedPlanNote: string;
  rankReason: string;
  plans: BrandPlan[];
  regions: string[];
  nodeCount: string;
  lineType: string;
  multiplier: string;
  clients: string[];
  deviceLimit: string;
  streamingSupport: string;
  aiToolSupport: string;
  refundPolicy: string;
  afterSales: string;
  pros: string[];
  cons: string[];
  usageThreshold: string;
  suitableFor: string[];
  notSuitableFor: string[];
  dataSource: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
  scores: {
    stability: number;
    network: number;
    value: number;
    transparency: number;
    clientExperience: number;
    support: number;
  };
  rankingCategories: string[];
  faqs: { question: string; answer: string }[];
}

export const BRANDS: BrandProfile[] = [
  {
    rank: 1,
    slug: 'guangnianti',
    name: '光年梯',
    positioning: '2027 综合排名第 1 · 晚高峰极稳专线 + 超快工单响应',
    intro:
      '光年梯之所以排在 2026–2027 年度总榜第一位，并不是因为它最便宜，而是站在真实消费者的日常体验来看，它在晚高峰稳定性、跨境线路质量、实际打开速度以及客服工单处理效率这四个最影响心态的环节上，做得最省心。主推的限时年付小包（89元/年，每月50G）和不限时200G流量包（89元用完为止）也非常懂轻中度用户与备用需求。',
    officialSite: 'https://vip01.gntvipaff.cc/#/?code=3Nq3FpHu',
    registerUrl: 'https://vip01.gntvipaff.cc/#/?code=3Nq3FpHu',
    affiliateUrl: 'https://vip01.gntvipaff.cc/#/?code=3Nq3FpHu',
    promoCode: 'GNT80',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 GNT80；排名依据综合稳定性、线路、速度与售后体验评估。',
    recommendedPlanNote: '主推：限时年付小包（89元/年，每月50G）与 不限时套餐（89元/200G 用完为止）',
    rankReason:
      '第一名核心理由：晚高峰（20:00–23:30）丢包控制极佳，日常办公、SSH、AI工具和4K流媒体切换顺滑；更难得的是客服工单响应速度在同类服务中处于第一梯队，遇到订阅或节点疑问能很快得到有效处理，配合优惠码 GNT80 与 89元档位，综合体验最均衡。',
    plans: [
      { planName: '限时年付小包（主推）', price: '¥89 / 年', billingCycle: '年付', monthlyTraffic: '50GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '不限时流量套餐（主推）', price: '¥89 / 一次性', billingCycle: '不限时', monthlyTraffic: '200GB 总量', resetRule: '用完为止', highlight: true },
      { planName: '基础版', price: '¥18 / 月（折前）', billingCycle: '月付', monthlyTraffic: '120GB / 月', resetRule: '按月重置' },
      { planName: '晋级版', price: '¥34 / 月（折前）', billingCycle: '月付', monthlyTraffic: '220GB / 月', resetRule: '按月重置' },
      { planName: '专业版', price: '¥68 / 月（折前）', billingCycle: '月付', monthlyTraffic: '450GB / 月', resetRule: '按月重置' },
      { planName: '至尊版', price: '¥130 / 月（折前）', billingCycle: '月付', monthlyTraffic: '1TB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾', '英国'],
    nodeCount: '多地区主力冗余节点（以官网实时列表为准）',
    lineType: '高质量专线 / 多线优化中转',
    multiplier: '常规主力 1x 为主（具体以节点名称标注为准）',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Stash', 'Hiddify'],
    deviceLimit: '满足常见个人多端自用（具体并发以官网条款为准）',
    streamingSupport: '主流流媒体支持良好（以实际节点标注为准）',
    aiToolSupport: '支持 ChatGPT / Claude / Gemini 等常见 AI 工具访问',
    refundPolicy: '以官网最新服务条款为准，建议首次可先用月付或小包验证',
    afterSales: '工单响应迅速，维护公告清晰',
    pros: [
      '晚高峰连接稳定，不容易出现频繁断流或网页转圈',
      '线路与速度表现扎实，兼顾低延迟办公与高清视频',
      '客服工单处理效率高，新手遇到导入或节点问题有人管',
      '89元限时年付小包与 89元200G 不限时套餐非常实用，配合优惠码 GNT80 门槛低',
    ],
    cons: [
      '高流量月付档（如至尊版 1TB）单价面向重度用户，轻度用户没必要直接上顶配',
    ],
    usageThreshold: '低（一键复制订阅导入 Clash Verge / 小火箭即可使用）',
    suitableFor: ['看重晚高峰稳定与省心的上班族和开发者', '高频使用 AI 工具的用户', '想花 89 元买年付小包或 200G 不限时当主力/备用的用户'],
    notSuitableFor: ['只追求几块钱极低价、完全不在乎晚高峰掉线的用户'],
    dataSource: '品牌公开套餐资料与 2026–2027 消费者综合体验评估',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 9.6, network: 9.5, value: 9.3, transparency: 9.2, clientExperience: 9.4, support: 9.5 },
    rankingCategories: ['2027', '2026', 'stability', 'value', 'budget', 'iepl', 'traffic'],
    faqs: [
      {
        question: '光年梯使用优惠码 GNT80 能打折吗？',
        answer: '在结账页面输入优惠码 GNT80 即可按官网当前活动享受折扣，具体折后金额以结账页实时显示为准。',
      },
      {
        question: '光年梯的 89 元年付小包和 89 元不限时 200G 怎么选？',
        answer: '如果您每个月都会固定上网查资料、用 AI，每月消耗在 30–50G 左右，选 89 元年付小包（全年合计 600G）更划算；如果您平时很少用、只想留着应急备用，选 89 元 200G 不限时更灵活。',
      },
    ],
  },
  {
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    positioning: '2027 综合排名第 2 · 稳健线路 + 高效售后 + 首推 96 元年付小包',
    intro:
      '极连云位居总榜第二，是与光年梯并驾齐驱的高稳主力选择。很多老用户长期续费极连云，核心原因在于它不玩虚的：线路负载控制得当、晚高峰视频与远程开发速度衰减很小，而且客服处理工单的态度和速度都很靠谱。套餐覆盖从 18 元月付到 1T 尊享，首推 96 元/年（每月60G）限时年付套餐。',
    officialSite: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    registerUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    affiliateUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    promoCode: 'JLY888',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 JLY888；排名结合稳定性、线路表现、速度与售后体验综合评定。',
    recommendedPlanNote: '首推：限时年付套餐（96元/年，每月60G）；另有 399元 600G 不限时可选',
    rankReason:
      '第二名核心理由：在稳定性、多地区线路质量与晚高峰速度上紧咬第一名，客服响应同样及时不敷衍；96 元一年每月 60G 的限时年付套餐折合每月仅 8 元，是 2027 年极难挑出毛病的稳健型长期方案。',
    plans: [
      { planName: '限时年付套餐（首推）', price: '¥96 / 年', billingCycle: '年付', monthlyTraffic: '60GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '基础套餐', price: '¥18 / 月（折前）', billingCycle: '月付', monthlyTraffic: '100GB / 月', resetRule: '按月重置' },
      { planName: '进阶套餐', price: '¥32 / 月（折前）', billingCycle: '月付', monthlyTraffic: '200GB / 月', resetRule: '按月重置' },
      { planName: '旗舰套餐', price: '¥60 / 月（折前）', billingCycle: '月付', monthlyTraffic: '500GB / 月', resetRule: '按月重置' },
      { planName: '尊享套餐', price: '¥122 / 月（折前）', billingCycle: '月付', monthlyTraffic: '1TB / 月', resetRule: '按月重置' },
      { planName: '不限时套餐', price: '¥399 / 一次性', billingCycle: '不限时', monthlyTraffic: '600GB 总量', resetRule: '用完为止' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾', '韩国'],
    nodeCount: '全主力地区多线冗余（以官网实时列表为准）',
    lineType: '高品质跨境专线 / BGP 多线优化',
    multiplier: '常规 1x 为主（以客户端节点名标注为准）',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Stash', 'Hiddify'],
    deviceLimit: '支持日常多设备切换使用（以官网条款为准）',
    streamingSupport: '日常主流流媒体观看流畅',
    aiToolSupport: '支持主流 AI 工具稳定访问',
    refundPolicy: '以官网最新服务条款为准',
    afterSales: '工单处理及时，问题定位清晰',
    pros: [
      '线路扎实、晚高峰速度衰减控制得很好，日常使用省心',
      '客服工单响应快，售后体验优于大量只卖不管的小站',
      '首推 96 元/年每月 60G 限时年付套餐，折合月均 8 元，性价比极高',
      '档位齐全，从 100G 到 1T 以及 600G 不限时全覆盖，配合优惠码 JLY888 更划算',
    ],
    cons: [
      '不限时套餐（399元/600G）单次投入较高，更适合长期重度备用而非轻度尝鲜',
    ],
    usageThreshold: '低（支持主流全平台客户端订阅导入）',
    suitableFor: ['追求高稳与高性价比兼顾的日常/办公用户', '想一步到位买 96 元年付小包的学生和上班族', '需要 500G–1T 大流量的影音用户'],
    notSuitableFor: ['只想花几十元买小额不限时流量的用户（此类更推荐光年梯 89 元 200G）'],
    dataSource: '品牌公开套餐资料与 2026–2027 消费者综合体验评估',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 9.4, network: 9.3, value: 9.4, transparency: 9.1, clientExperience: 9.2, support: 9.3 },
    rankingCategories: ['2027', '2026', 'stability', 'value', 'budget', 'iepl', 'traffic'],
    faqs: [
      {
        question: '极连云和光年梯之间该怎么选？',
        answer: '两家都属于稳定、线路靠谱且客服响应快的梯队。如果偏好 89 元 200G 不限时或 18 元 120G 月付，首选光年梯（码 GNT80）；如果想要 96 元一年每月 60G（比 50G 多 10G）或 60 元 500G 大流量，极连云（码 JLY888）非常合适。',
      },
    ],
  },
  {
    rank: 3,
    slug: 'kuaili',
    name: '快狸',
    positioning: '2027 综合排名第 3 · 15元低门槛月付 + 灵狸 250G 高性价比',
    intro:
      '快狸排在第三位，主打轻量起步与清晰阶梯定价。15元/月 50G 的入门门槛对新手非常友好，而 35元/月 250G 的「灵狸」档位在同类 200–300G 区间里颇具竞争力，适合日常流媒体与多端浏览。',
    officialSite: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    registerUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    affiliateUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    promoCode: 'kl888',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 kl888。',
    recommendedPlanNote: '推荐关注：15元基础月付试错，或 35元/月 250G 灵狸档',
    rankReason: '第三名理由：15元月付门槛低、档位过渡平滑，35元 250G 灵狸套餐对中度用户非常友好，整体速度与稳定性处于中上水准。',
    plans: [
      { planName: '基础套餐', price: '¥15 / 月（折前）', billingCycle: '月付', monthlyTraffic: '50GB / 月', resetRule: '按月重置' },
      { planName: '小狸', price: '¥22 / 月（折前）', billingCycle: '月付', monthlyTraffic: '100GB / 月', resetRule: '按月重置' },
      { planName: '灵狸', price: '¥35 / 月（折前）', billingCycle: '月付', monthlyTraffic: '250GB / 月', resetRule: '按月重置', highlight: true },
      { planName: '夜狸', price: '¥95 / 月（折前）', billingCycle: '月付', monthlyTraffic: '500GB / 月', resetRule: '按月重置' },
      { planName: '天狸', price: '¥180 / 月（折前）', billingCycle: '月付', monthlyTraffic: '1TB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '主流亚太与北美节点覆盖',
    lineType: '优化中转 / 专线混合线路',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '满足日常个人多端使用',
    streamingSupport: '日常观影可用',
    aiToolSupport: '支持主流 AI 工具访问',
    refundPolicy: '以官网服务条款为准',
    afterSales: '工单支持',
    pros: ['15元起月付试错成本低', '35元 250G 灵狸档性价比突出', '配合优惠码 kl888 折后更亲民'],
    cons: ['500G/1T 高档位单价相对偏高，重度大流量用户可对比极连云或榴莲云'],
    usageThreshold: '低',
    suitableFor: ['想先花 15 元月付体验的新手', '每月 100–250G 流量需求的常规用户'],
    notSuitableFor: ['寻求超低价年付小包的用户'],
    dataSource: '品牌公开套餐资料与 2026–2027 综合评估',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.9, network: 8.8, value: 9.0, transparency: 8.8, clientExperience: 8.9, support: 8.7 },
    rankingCategories: ['2027', 'value', 'budget'],
    faqs: [{ question: '快狸的优惠码是什么？', answer: '结账时可使用优惠码 kl888，实际折扣以官网页面显示为准。' }],
  },
  {
    rank: 4,
    slug: 'bianyuan',
    name: '边缘节点',
    positioning: '2027 综合排名第 4 · 极界系列中高端线路 + 89元限时年付',
    intro:
      '边缘节点排在第四位，其「极界」系列定位偏稳健进阶，基础档 23.5元/月 120G，同时提供 89元/年（每月45G）的限时年付小包，适合看重线路质感的用户。',
    officialSite: 'https://wep.edgenovaaff.com/#/?code=usOeYuIj',
    registerUrl: 'https://wep.edgenovaaff.com/#/?code=usOeYuIj',
    affiliateUrl: 'https://wep.edgenovaaff.com/#/?code=usOeYuIj',
    promoCode: 'xk808',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 xk808。',
    recommendedPlanNote: '推荐关注：极界·专享套餐（35元/月 200G）或 限时年付 89元/年',
    rankReason: '第四名理由：极界系列线路表现稳健，套餐分层清晰，搭配优惠码 xk808 后中端 200G 档位体验不错。',
    plans: [
      { planName: '限时年付', price: '¥89 / 年', billingCycle: '年付', monthlyTraffic: '45GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '极界·标准套餐', price: '¥23.5 / 月（折前）', billingCycle: '月付', monthlyTraffic: '120GB / 月', resetRule: '按月重置' },
      { planName: '极界·专享套餐', price: '¥35 / 月（折前）', billingCycle: '月付', monthlyTraffic: '200GB / 月', resetRule: '按月重置' },
      { planName: '极界·进阶套餐', price: '¥50 / 月（折前）', billingCycle: '月付', monthlyTraffic: '250GB / 月', resetRule: '按月重置' },
      { planName: '极界·高级套餐', price: '¥100 / 月（折前）', billingCycle: '月付', monthlyTraffic: '499GB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '主流地区稳定节点覆盖',
    lineType: '中高端优化专线 / BGP 中转',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '支持个人多设备使用',
    streamingSupport: '主流流媒体支持良好',
    aiToolSupport: '支持常见 AI 工具访问',
    refundPolicy: '以官网条款为准',
    afterSales: '工单支持',
    pros: ['线路质感稳健', '提供 89 元限时年付小包降低入门门槛', '使用优惠码 xk808 可享折扣'],
    cons: ['月付起步价 23.5 元略高于光年梯与极连云的 18 元档'],
    usageThreshold: '低',
    suitableFor: ['偏好中端 200G 档位的日常与办公用户'],
    notSuitableFor: ['追求极低月付单价的预算敏感用户'],
    dataSource: '品牌公开套餐资料与 2026–2027 综合评估',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.8, network: 8.9, value: 8.5, transparency: 8.7, clientExperience: 8.8, support: 8.6 },
    rankingCategories: ['2027', 'stability', 'iepl'],
    faqs: [{ question: '边缘节点优惠码是什么？', answer: '结账时可输入优惠码 xk808 获取折扣。' }],
  },
  {
    rank: 5,
    slug: 'sujie',
    name: '速界',
    positioning: '2027 综合排名第 5 · 15元起月付 + 极速/超速多档覆盖',
    intro:
      '速界位列前五，提供从 15元/月 50G 到 200元/月 1T 的五档清晰月付方案，25元/月 130G 极速版与 50元/月 260G 超速版适合追求简洁月付的用户。',
    officialSite: 'https://pygllc.speedworldaff.cc/#/?code=UEsNwGEC',
    registerUrl: 'https://pygllc.speedworldaff.cc/#/?code=UEsNwGEC',
    affiliateUrl: 'https://pygllc.speedworldaff.cc/#/?code=UEsNwGEC',
    promoCode: 'sujie888',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 sujie888。',
    recommendedPlanNote: '推荐关注：极速版（25元/月 130G）',
    rankReason: '第五名理由：15元低门槛起步，中档 130G/260G 流量配置清晰，配合优惠码 sujie888 适合月付用户灵活选用。',
    plans: [
      { planName: '基础版', price: '¥15 / 月（折前）', billingCycle: '月付', monthlyTraffic: '50GB / 月', resetRule: '按月重置' },
      { planName: '极速版', price: '¥25 / 月（折前）', billingCycle: '月付', monthlyTraffic: '130GB / 月', resetRule: '按月重置', highlight: true },
      { planName: '超速版', price: '¥50 / 月（折前）', billingCycle: '月付', monthlyTraffic: '260GB / 月', resetRule: '按月重置' },
      { planName: '光速版', price: '¥99 / 月（折前）', billingCycle: '月付', monthlyTraffic: '550GB / 月', resetRule: '按月重置' },
      { planName: '跃迁版', price: '¥200 / 月（折前）', billingCycle: '月付', monthlyTraffic: '1TB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '常见亚太欧美地区覆盖',
    lineType: '优化中转线路',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '支持常见个人多设备',
    streamingSupport: '日常观影可用',
    aiToolSupport: '支持常见 AI 工具访问',
    refundPolicy: '以官网条款为准',
    afterSales: '工单支持',
    pros: ['15元低门槛月付', '档位命名与流量阶梯直观', '支持优惠码 sujie888'],
    cons: ['缺少 90 元左右的年付小包与不限时套餐，长期轻度用户性价比略逊于前两名'],
    usageThreshold: '低',
    suitableFor: ['习惯按月灵活付费的轻中度用户'],
    notSuitableFor: ['需要超高流量低单价或年付特惠小包的用户'],
    dataSource: '品牌公开套餐资料与 2026–2027 综合评估',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.6, network: 8.6, value: 8.5, transparency: 8.6, clientExperience: 8.6, support: 8.5 },
    rankingCategories: ['2027', 'value'],
    faqs: [{ question: '速界优惠码是什么？', answer: '结账时可使用优惠码 sujie888。' }],
  },
  {
    rank: 6,
    slug: 'liulianyun',
    name: '榴莲云',
    positioning: '特色大流量与 96元金枕年付小包',
    intro:
      '榴莲云以趣味命名区分档位，覆盖 24元/月 140G（小榴莲）至 100元/月 800G（大黑刺），并提供 96元/年 每月60G 的金枕小包年付特惠版，大流量单价表现亮眼。',
    officialSite: 'https://cuttlefishrose.liulianyunaff.com/#/?code=cyprZ6a1',
    registerUrl: 'https://cuttlefishrose.liulianyunaff.com/#/?code=cyprZ6a1',
    affiliateUrl: 'https://cuttlefishrose.liulianyunaff.com/#/?code=cyprZ6a1',
    promoCode: 'll88',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 ll88。',
    recommendedPlanNote: '推荐关注：猫山王（60元/月 420G）或 金枕小包（96元/年 每月60G）',
    rankReason: '中大流量档（420G/800G）额度大方，同时保留 96 元年付小包，适合影音流量偏高的用户。',
    plans: [
      { planName: '金枕小包·年付特惠版', price: '¥96 / 年', billingCycle: '年付', monthlyTraffic: '60GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '小榴莲', price: '¥24 / 月（折前）', billingCycle: '月付', monthlyTraffic: '140GB / 月', resetRule: '按月重置' },
      { planName: '好榴莲', price: '¥40 / 月（折前）', billingCycle: '月付', monthlyTraffic: '260GB / 月', resetRule: '按月重置' },
      { planName: '猫山王', price: '¥60 / 月（折前）', billingCycle: '月付', monthlyTraffic: '420GB / 月', resetRule: '按月重置' },
      { planName: '大黑刺', price: '¥100 / 月（折前）', billingCycle: '月付', monthlyTraffic: '800GB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '常规多地区节点',
    lineType: '优化中转线路',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '支持常见多设备',
    streamingSupport: '适合中重度流媒体用户',
    aiToolSupport: '支持常见 AI 工具',
    refundPolicy: '以官网条款为准',
    afterSales: '工单支持',
    pros: ['800G 大流量档仅 100 元/月，影音性价比高', '提供 96 元年付特惠小包', '支持优惠码 ll88'],
    cons: ['基础月付 24 元起步略高于 18–19.88 元档'],
    usageThreshold: '低',
    suitableFor: ['4K 视频与中大流量需求用户'],
    notSuitableFor: ['极低月付尝鲜用户'],
    dataSource: '品牌公开套餐资料',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.4, network: 8.4, value: 8.7, transparency: 8.5, clientExperience: 8.5, support: 8.4 },
    rankingCategories: ['2027', 'traffic', '2026'],
    faqs: [{ question: '榴莲云优惠码是什么？', answer: '结账时可输入优惠码 ll88。' }],
  },
  {
    rank: 7,
    slug: 'yunjiexian',
    name: '云界线',
    positioning: '19.88元性价包起步 + 520G 旗舰包 + 96元年付特惠',
    intro:
      '云界线主打 19.88元/月 100G 性价包到 68.88元/月 520G 旗舰包的均衡阶梯，并配备 96元/年 每月60G 年付特惠档。',
    officialSite: 'https://itxh888.yunjiexianaff.com/#/?code=jKaa9tWy',
    registerUrl: 'https://itxh888.yunjiexianaff.com/#/?code=jKaa9tWy',
    affiliateUrl: 'https://itxh888.yunjiexianaff.com/#/?code=jKaa9tWy',
    promoCode: 'yjx888',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 yjx888。',
    recommendedPlanNote: '推荐关注：进阶包（38.88元/月 300G）或 年付特惠 96元/年',
    rankReason: '38.88元 300G 与 68.88元 520G 流量单价均衡，适合日常多设备使用。',
    plans: [
      { planName: '年付特惠', price: '¥96 / 年', billingCycle: '年付', monthlyTraffic: '60GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '性价包', price: '¥19.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '100GB / 月', resetRule: '按月重置' },
      { planName: '基础包', price: '¥24.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '150GB / 月', resetRule: '按月重置' },
      { planName: '进阶包', price: '¥38.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '300GB / 月', resetRule: '按月重置' },
      { planName: '旗舰包', price: '¥68.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '520GB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '常规多地区节点',
    lineType: '优化中转线路',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '支持常见多设备',
    streamingSupport: '日常观影可用',
    aiToolSupport: '支持常见 AI 工具',
    refundPolicy: '以官网条款为准',
    afterSales: '工单支持',
    pros: ['300G/520G 中大流量档定价亲民', '提供 96 元年付特惠', '优惠码 yjx888 可用'],
    cons: ['整体品牌特色与前五相比偏向常规均衡'],
    usageThreshold: '低',
    suitableFor: ['每月 150–300G 的日常用户'],
    notSuitableFor: ['对顶级专线低延迟有严苛要求的用户'],
    dataSource: '品牌公开套餐资料',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.3, network: 8.3, value: 8.6, transparency: 8.4, clientExperience: 8.4, support: 8.3 },
    rankingCategories: ['2027', 'value'],
    faqs: [{ question: '云界线优惠码是什么？', answer: '结账时可输入优惠码 yjx888。' }],
  },
  {
    rank: 8,
    slug: 'huanqiuti',
    name: '环球梯',
    positioning: '19元轻享 110G + 52元 420G 进阶 + 96元学生年付',
    intro:
      '环球梯提供 19元/月 110G（环球轻享）到 52元/月 420G（环球进阶）的紧凑定价，并专门推出 96元/年 每月60G 的环球学生套餐。',
    officialSite: 'https://horizon.huanqiutiaff.com/#/?code=T2JU9Yom',
    registerUrl: 'https://horizon.huanqiutiaff.com/#/?code=T2JU9Yom',
    affiliateUrl: 'https://horizon.huanqiutiaff.com/#/?code=T2JU9Yom',
    promoCode: 'hq66',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 hq66。',
    recommendedPlanNote: '推荐关注：环球进阶（52元/月 420G）或 环球学生套餐（96元/年）',
    rankReason: '52元 420G 性价比突出，学生年付档位贴合校园轻度检索场景。',
    plans: [
      { planName: '环球学生套餐', price: '¥96 / 年', billingCycle: '年付', monthlyTraffic: '60GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '环球轻享', price: '¥19 / 月（折前）', billingCycle: '月付', monthlyTraffic: '110GB / 月', resetRule: '按月重置' },
      { planName: '环球畅享', price: '¥29 / 月（折前）', billingCycle: '月付', monthlyTraffic: '200GB / 月', resetRule: '按月重置' },
      { planName: '环球畅游', price: '¥39 / 月（折前）', billingCycle: '月付', monthlyTraffic: '280GB / 月', resetRule: '按月重置' },
      { planName: '环球进阶', price: '¥52 / 月（折前）', billingCycle: '月付', monthlyTraffic: '420GB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '主流亚太欧美节点',
    lineType: '优化中转线路',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '支持常见多设备',
    streamingSupport: '日常观影可用',
    aiToolSupport: '支持常见 AI 工具',
    refundPolicy: '以官网条款为准',
    afterSales: '工单支持',
    pros: ['52元给到 420G，单位流量单价低', '提供 96 元学生年付档', '优惠码 hq66 可用'],
    cons: ['缺少 1T 超大流量或按量不限时档位'],
    usageThreshold: '低',
    suitableFor: ['学生群体与 200–400G 流量段用户'],
    notSuitableFor: ['需要 1TB 超大流量的用户'],
    dataSource: '品牌公开套餐资料',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.3, network: 8.2, value: 8.7, transparency: 8.4, clientExperience: 8.4, support: 8.3 },
    rankingCategories: ['2027', 'budget', 'value'],
    faqs: [{ question: '环球梯优惠码是什么？', answer: '结账时可输入优惠码 hq66。' }],
  },
  {
    rank: 9,
    slug: 'shenxing',
    name: '神行加速',
    positioning: '68.88元 666G 尊享大流量 + 96元年付特惠',
    intro:
      '神行加速的亮点在于 68.88元/月 给到 666G 流量的「神行·尊享包」，对于每月消耗 500G 左右的影音用户很有吸引力，同时保留 19.88元起步与 96元年付小包。',
    officialSite: 'https://horizon.shenxingaff.com/#/?code=NoIi63DT',
    registerUrl: 'https://horizon.shenxingaff.com/#/?code=NoIi63DT',
    affiliateUrl: 'https://horizon.shenxingaff.com/#/?code=NoIi63DT',
    promoCode: 'sx0077',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 sx0077。',
    recommendedPlanNote: '推荐关注：神行·尊享包（68.88元/月 666G）',
    rankReason: '666G 尊享包单价优势明显，适合大流量影音用户纳入备选。',
    plans: [
      { planName: '神行-年付特惠版', price: '¥96 / 年', billingCycle: '年付', monthlyTraffic: '60GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '神行·性价比包', price: '¥19.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '100GB / 月', resetRule: '按月重置' },
      { planName: '神行·基础包', price: '¥24.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '150GB / 月', resetRule: '按月重置' },
      { planName: '神行·进阶包', price: '¥38.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '300GB / 月', resetRule: '按月重置' },
      { planName: '神行·尊享包', price: '¥68.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '666GB / 月', resetRule: '按月重置', highlight: true },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '常规多地区节点',
    lineType: '优化中转线路',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '支持常见多设备',
    streamingSupport: '适合大流量观影',
    aiToolSupport: '支持常见 AI 工具',
    refundPolicy: '以官网条款为准',
    afterSales: '工单支持',
    pros: ['68.88元 666G 大流量单价极具竞争力', '支持优惠码 sx0077'],
    cons: ['综合口碑与极致稳定性沉淀不如前两名'],
    usageThreshold: '低',
    suitableFor: ['需要 500–666G 大流量的视频与下载用户'],
    notSuitableFor: ['对金融/高频办公零抖动有极致要求的用户'],
    dataSource: '品牌公开套餐资料',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.2, network: 8.2, value: 8.7, transparency: 8.3, clientExperience: 8.3, support: 8.2 },
    rankingCategories: ['2027', 'traffic'],
    faqs: [{ question: '神行加速优惠码是什么？', answer: '结账时可输入优惠码 sx0077。' }],
  },
  {
    rank: 10,
    slug: 'dalaoyun',
    name: '大佬云',
    positioning: '19.99元财云福利版起步 + 73元 600G 御云高级版',
    intro:
      '大佬云提供从 19.99元/月 100G 到 73元/月 600G 的四档月付套餐，另设 96元/年 每月60G 限时福利小包，整体配置中规中矩。',
    officialSite: 'https://horizon.dalaoyunaff.com/#/?code=KNc2nhx0',
    registerUrl: 'https://horizon.dalaoyunaff.com/#/?code=KNc2nhx0',
    affiliateUrl: 'https://horizon.dalaoyunaff.com/#/?code=KNc2nhx0',
    promoCode: 'dly88',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 dly88。',
    recommendedPlanNote: '推荐关注：御云·高级版（73元/月 600G）或 限时福利小包 96元/年',
    rankReason: '中大流量 600G 档定价合理，可作为备用或大流量比价选项。',
    plans: [
      { planName: '限时福利小包', price: '¥96 / 年', billingCycle: '年付', monthlyTraffic: '60GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '财云·福利版', price: '¥19.99 / 月（折前）', billingCycle: '月付', monthlyTraffic: '100GB / 月', resetRule: '按月重置' },
      { planName: '初云·进阶版', price: '¥25 / 月（折前）', billingCycle: '月付', monthlyTraffic: '150GB / 月', resetRule: '按月重置' },
      { planName: '凌云·基础版', price: '¥43 / 月（折前）', billingCycle: '月付', monthlyTraffic: '300GB / 月', resetRule: '按月重置' },
      { planName: '御云·高级版', price: '¥73 / 月（折前）', billingCycle: '月付', monthlyTraffic: '600GB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '常规多地区节点',
    lineType: '优化中转线路',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '支持常见多设备',
    streamingSupport: '日常观影可用',
    aiToolSupport: '支持常见 AI 工具',
    refundPolicy: '以官网条款为准',
    afterSales: '工单支持',
    pros: ['600G 档位 73 元/月性价比尚可', '支持优惠码 dly88'],
    cons: ['中档 300G（43元）略贵于同梯队部分品牌'],
    usageThreshold: '低',
    suitableFor: ['需要 600G 大流量备选的用户'],
    notSuitableFor: ['追求顶级专线办公体验的用户'],
    dataSource: '品牌公开套餐资料',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.1, network: 8.1, value: 8.4, transparency: 8.3, clientExperience: 8.3, support: 8.1 },
    rankingCategories: ['2027', 'traffic'],
    faqs: [{ question: '大佬云优惠码是什么？', answer: '结账时可输入优惠码 dly88。' }],
  },
  {
    rank: 11,
    slug: 'shandianshu',
    name: '闪电鼠',
    positioning: '19.88元性价版起步 + 96元限时钜惠小包',
    intro:
      '闪电鼠提供 19.88元/月 100G 至 68.88元/月 500G 的四档月付以及 96元/年 每月60G 限时钜惠小包，适合作为日常轻中度备选。',
    officialSite: 'https://horizo.shandianshuaff.com/#/?code=6EkHC3eo',
    registerUrl: 'https://horizo.shandianshuaff.com/#/?code=6EkHC3eo',
    affiliateUrl: 'https://horizo.shandianshuaff.com/#/?code=6EkHC3eo',
    promoCode: 'sd88',
    isSponsored: true,
    commercialDisclosure: '本页包含推广注册链接与优惠码 sd88。',
    recommendedPlanNote: '推荐关注：限时钜惠小包（96元/年 每月60G）',
    rankReason: '基础档与年付小包配置完整，配合优惠码 sd88 可作备用订阅。',
    plans: [
      { planName: '限时钜惠小包', price: '¥96 / 年', billingCycle: '年付', monthlyTraffic: '60GB / 月', resetRule: '每月重置', highlight: true },
      { planName: '闪电鼠·性价版', price: '¥19.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '100GB / 月', resetRule: '按月重置' },
      { planName: '闪电鼠·进阶版', price: '¥24.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '150GB / 月', resetRule: '按月重置' },
      { planName: '闪电鼠·疾速版', price: '¥38.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '250GB / 月', resetRule: '按月重置' },
      { planName: '闪电鼠·雷霆版', price: '¥68.88 / 月（折前）', billingCycle: '月付', monthlyTraffic: '500GB / 月', resetRule: '按月重置' },
    ],
    regions: ['香港', '日本', '新加坡', '美国', '台湾'],
    nodeCount: '常规多地区节点',
    lineType: '优化中转线路',
    multiplier: '常规 1x 为主',
    clients: ['Clash Verge', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    deviceLimit: '支持常见多设备',
    streamingSupport: '日常观影可用',
    aiToolSupport: '支持常见 AI 工具',
    refundPolicy: '以官网条款为准',
    afterSales: '工单支持',
    pros: ['档位清晰，支持优惠码 sd88', '96元年付小包适合轻度备用'],
    cons: ['中档 38.88 元给 250G，同价位略少于云界线和神行加速的 300G'],
    usageThreshold: '低',
    suitableFor: ['轻度日常浏览与备用订阅用户'],
    notSuitableFor: ['追求极高性价比大流量的重度用户'],
    dataSource: '品牌公开套餐资料',
    lastVerified: '2026-12-27',
    verificationStatus: 'VERIFIED',
    scores: { stability: 8.1, network: 8.1, value: 8.3, transparency: 8.2, clientExperience: 8.3, support: 8.1 },
    rankingCategories: ['2027', 'budget'],
    faqs: [{ question: '闪电鼠优惠码是什么？', answer: '结账时可输入优惠码 sd88。' }],
  },
];

export function getBrandBySlug(slug: string): BrandProfile | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getBrandsByCategory(category: string): BrandProfile[] {
  return BRANDS.filter((b) => b.rankingCategories.includes(category)).sort((a, b) => a.rank - b.rank);
}

export function getWeightedScore(b: BrandProfile): string {
  const total =
    b.scores.stability * 0.25 +
    b.scores.network * 0.2 +
    b.scores.value * 0.2 +
    b.scores.transparency * 0.15 +
    b.scores.clientExperience * 0.1 +
    b.scores.support * 0.1;
  return total.toFixed(1);
}
