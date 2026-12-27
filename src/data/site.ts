export const SITE = {
  name: '2026–2027 机场推荐',
  shortName: '2027机场推荐',
  domain: 'https://2027jichangtuijian.live',
  homeTitle: '2027机场推荐排行榜｜2026–2027机场评测、梯子推荐与套餐对比',
  homeH1: '2027机场推荐：2026–2027年度机场排行榜与深度评测指南',
  description:
    '从机场排行榜、品牌评测、线路分析到套餐比较，帮助用户了解不同网络服务的特点，找到符合自己需求的选择。',
  language: 'zh-CN',
  lastUpdated: '2026-12-27',
  editorialTeam: '2026–2027 机场推荐编辑部',
  indexNowKey: '2027jichangtuijian-indexnow-key-v1',
};

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; desc: string }[];
}

// 12 primary sections organized into clean top-level items + Mega Menu groups (never crowded on one line)
export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '排行榜',
    href: '/ranking/2027/',
    children: [
      { label: '2027机场排行榜', href: '/ranking/2027/', desc: '年度综合推荐与分层评估清单' },
      { label: '2026年度总结', href: '/ranking/2026/', desc: '2026年机场市场演变与复盘观察' },
      { label: '稳定性观察榜', href: '/ranking/stability/', desc: '聚焦长期在线率与高峰期表现' },
      { label: '性价比榜', href: '/ranking/value/', desc: '单价、流量与线路均衡方案' },
      { label: '学生预算榜', href: '/ranking/budget/', desc: '低门槛月付与轻度流量方案' },
      { label: '专线线路榜', href: '/ranking/iepl/', desc: 'IEPL / IPLC 专线接入观察' },
      { label: '大流量榜', href: '/ranking/traffic/', desc: '高额度流量与重度使用场景' },
    ],
  },
  {
    label: '品牌与评测',
    href: '/brands/',
    children: [
      { label: '机场品牌库', href: '/brands/', desc: '结构化品牌档案与核查状态' },
      { label: '深度评测', href: '/reviews/', desc: '评测方法、核查标准与品牌观察' },
      { label: '机场对比', href: '/compare/', desc: '多品牌套餐、流量与线路横向对比' },
      { label: '套餐与优惠', href: '/discounts/', desc: '月付/年付成本分析与优惠码说明' },
      { label: '梯子推荐', href: '/tizi/', desc: '机场与传统代理服务的差异与选择' },
    ],
  },
  {
    label: '教程与知识',
    href: '/guides/',
    children: [
      { label: '使用教程', href: '/guides/', desc: 'Clash、小火箭、v2rayN 等全平台教程' },
      { label: '网络知识', href: '/knowledge/', desc: 'IEPL、IPLC、倍率、节点与延迟原理' },
      { label: '故障排查', href: '/troubleshooting/', desc: '连接失败、订阅失效与超时排查' },
    ],
  },
  { label: '实用工具', href: '/tools/' },
  { label: '关于本站', href: '/about/' },
];

export const ALL_12_SECTIONS = [
  { label: '首页', href: '/' },
  { label: '2027机场排行榜', href: '/ranking/2027/' },
  { label: '2026年度总结', href: '/ranking/2026/' },
  { label: '机场品牌库', href: '/brands/' },
  { label: '深度评测', href: '/reviews/' },
  { label: '机场对比', href: '/compare/' },
  { label: '套餐与优惠', href: '/discounts/' },
  { label: '梯子推荐', href: '/tizi/' },
  { label: '使用教程', href: '/guides/' },
  { label: '网络知识', href: '/knowledge/' },
  { label: '实用工具', href: '/tools/' },
  { label: '关于本站', href: '/about/' },
];
