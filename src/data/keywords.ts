export interface KeywordCluster {
  clusterId: string;
  group: string;
  groupName: string;
  intent: 'informational' | 'commercial' | 'comparison' | 'transactional' | 'troubleshooting';
  targetUrl: string;
  coreKeywords: string[];
  modifiers: string[];
  estimatedVolumeCount: number;
}

export const KEYWORD_CLUSTERS: KeywordCluster[] = [
  {
    clusterId: 'A-annual',
    group: 'A',
    groupName: '年度关键词',
    intent: 'commercial',
    targetUrl: '/ranking/2027/',
    coreKeywords: [
      '2027机场推荐', '2026机场推荐', '2027机场排名', '2027机场排行', '2027机场排行榜',
      '2027机场测评', '2027机场评测', '2027机场推荐榜', '2027机场大全', '2027机场指南',
      '2027梯子推荐', '2026梯子推荐', '2027梯子排行榜',
    ],
    modifiers: ['最新', '汇总', '真实', '靠谱', '怎么选', '对比', '榜单', '避坑', '月付', '年付', '香港', '日本', '新加坡', '美国', '学生', '办公', '开发者', 'AI', '流媒体', '2026年底', '2027年初', '第一季度', '上半年', '下半年', '评测标准', '品牌库', '推荐指南', '排名依据', '深度评测', '合集', '导航', '入口', '教程', '价格', '优惠码', '套餐', '稳定性', '专线', '性价比', '大流量'],
    estimatedVolumeCount: 520,
  },
  {
    clusterId: 'B-recommend',
    group: 'B',
    groupName: '推荐关键词',
    intent: 'commercial',
    targetUrl: '/articles/2027-airport-ranking-guide/',
    coreKeywords: [
      '机场推荐', '机场推荐哪个好', '机场哪个好用', '机场推荐榜', '机场排行榜',
      '机场排名', '机场排行', '机场测评', '机场评测', '机场导航', '机场大全',
      '机场推荐网站', '机场推荐平台',
    ],
    modifiers: ['2026', '2027', '中文', '靠谱', '稳定', '便宜', '好用', '不跑路', '实测', '对比', '知乎', 'Reddit', 'Telegram', '自用', '主力', '备用', '新手', '入门', '高性价比', '全平台', 'Windows', 'Mac', 'iOS', 'Android', '路由器', '软路由', 'Clash', '小火箭', 'v2ray', 'Hiddify', '月付', '按量', '专线', '中转', '直连', '多设备', '流媒体', 'ChatGPT', '解锁', '低延迟'],
    estimatedVolumeCount: 520,
  },
  {
    clusterId: 'C-pricing',
    group: 'C',
    groupName: '价格关键词',
    intent: 'commercial',
    targetUrl: '/discounts/',
    coreKeywords: [
      '便宜机场', '低价机场', '性价比机场', '一元机场', '一分机场', '月付机场',
      '年付机场', '大流量机场', '不限时机场', '机场价格', '机场套餐', '机场优惠码',
      '机场优惠券', '机场折扣',
    ],
    modifiers: ['2027', '2026', '推荐', '靠谱吗', '怎么选', '对比', '计算', '月均成本', '学生党', '10元以下', '15元', '20元', '30元', '50元', '100GB', '200GB', '500GB', '1TB', '按量付费', '重置规则', '倍率', '续费', '双十一', '黑五', '新年折扣', '季付', '半年付', '避坑', '划算吗', '评测', '排行', '榜单', '稳定吗', '限速吗', '退款', '优惠链接', '新人折扣'],
    estimatedVolumeCount: 518,
  },
  {
    clusterId: 'D-stability',
    group: 'D',
    groupName: '稳定性关键词',
    intent: 'commercial',
    targetUrl: '/ranking/stability/',
    coreKeywords: [
      '稳定机场', '靠谱机场', '老牌机场', '高速机场', '低延迟机场', '稳定线路',
      '专线机场', 'IEPL机场', 'IPLC机场',
    ],
    modifiers: ['2027', '2026', '推荐', '排行榜', '晚高峰', '不丢包', '办公', '远程协作', '游戏', 'SSH', '开发者', '长期使用', '不跑路', '多入口', 'BGP', '跨境专线', '对比', '评测', '怎么判断', '价格', '套餐', '月付', '年付', '香港专线', '日本专线', '新加坡专线', '美国专线', '流媒体', 'AI工具', '高可用', '冗余', '稳定性测试', '延迟', '带宽', '倍率', '老牌推荐', '口碑', '透明度', '核查', '避坑', '值得买吗', '体验', '指南', '合集', '排名', '测评', '标准', '选购', '方案', '清单'],
    estimatedVolumeCount: 450,
  },
  {
    clusterId: 'E-routes',
    group: 'E',
    groupName: '线路关键词',
    intent: 'informational',
    targetUrl: '/knowledge/',
    coreKeywords: [
      '香港节点', '日本节点', '新加坡节点', '美国节点', '韩国节点', '台湾节点',
      '德国节点', '英国节点', '马来西亚节点', '泰国节点', '线路延迟', '节点速度',
      '节点倍率', '专线线路',
    ],
    modifiers: ['延迟多少', '怎么选', '对比', '晚高峰', '流媒体解锁', 'Netflix', 'YouTube', 'ChatGPT', 'Claude', 'AI工具', '原生IP', '家宽IP', 'BGP', 'CN2', 'IEPL', 'IPLC', '公网中转', '直连', '丢包', '抖动', '路由追踪', '测速', '下载速度', '上传速度', '带宽', '倍率计算', '0.5倍率', '2倍率', '节点数量', '负载均衡', '故障切换', '区域选择', '跨境访问', '学术检索', '2027', '2026'],
    estimatedVolumeCount: 504,
  },
  {
    clusterId: 'F-clients',
    group: 'F',
    groupName: '客户端关键词',
    intent: 'informational',
    targetUrl: '/guides/',
    coreKeywords: [
      'Clash', 'Clash Verge', 'Clash Meta', 'Shadowrocket', '小火箭', 'v2rayN',
      'v2rayNG', 'Stash', 'Surge', 'Hiddify', 'Windows客户端', 'Mac客户端',
      'Android客户端', 'iOS客户端',
    ],
    modifiers: ['教程', '下载', '配置', '导入订阅', '怎么用', '2027', '2026', '最新版本', '内核', 'Mihomo', '规则模式', '全局模式', 'TUN模式', '系统代理', '分流规则', '更新订阅', '报错', '无法连接', '延迟测试', '自动选择', '故障转移', '对比', '哪个好', '免费', '付费', '美区ID', '安装指南', '入门', '进阶', '备份配置', '日志排查', 'DNS设置', 'IPv6', 'Fake-IP', '内存占用', '推荐'],
    estimatedVolumeCount: 504,
  },
  {
    clusterId: 'G-tutorials',
    group: 'G',
    groupName: '使用教程关键词',
    intent: 'informational',
    targetUrl: '/guides/',
    coreKeywords: [
      '机场订阅怎么用', '机场订阅怎么导入', '机场节点怎么添加', 'Clash怎么使用',
      '小火箭怎么使用', '机场如何续费', '机场如何更换节点', '机场如何更新订阅',
      '机场如何查看流量',
    ],
    modifiers: ['图文教程', '新手指南', 'Windows', 'macOS', 'iPhone', 'iPad', 'Android', '安卓', '电脑', '手机', '2027', '2026', '步骤', '详细', '一键导入', '手动配置', '订阅转换', '二维码', '定时更新', '流量重置', '剩余流量', '节点测速', '选择香港节点', '选择日本节点', '规则分流', '国内直连', '代理模式', '开启TUN', '开机自启', '多设备同步', '常见问题', '注意事项', '安全提示', '操作说明', '完整版', '入门', '排查', '设置', '技巧', '优化', '对比', '选型', '推荐', '官网', '客户端', '链接', '失效处理', '续费提醒', '重置订阅', '保护隐私'],
    estimatedVolumeCount: 450,
  },
  {
    clusterId: 'H-troubleshooting',
    group: 'H',
    groupName: '故障关键词',
    intent: 'troubleshooting',
    targetUrl: '/troubleshooting/',
    coreKeywords: [
      '机场无法连接', '机场节点超时', '机场连接失败', '机场订阅失效', '机场节点不可用',
      '机场延迟过高', '机场流量异常', '客户端无法导入订阅', '网络连接异常',
    ],
    modifiers: ['怎么办', '排查步骤', '解决方法', '原因分析', 'Clash', 'Clash Verge', '小火箭', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify', 'Windows', 'Mac', 'iOS', 'Android', '系统时间不同步', 'DNS污染', '端口冲突', '防火墙拦截', '代理软件冲突', '订阅链接过期', '节点维护', '晚高峰拥堵', '倍率扣费', '后台跑流量', 'iCloud同步', '自动更新消耗', '本地宽带问题', 'Wi-Fi', '5G流量', '重置订阅', '更新内核', '日志查看', '超时timeout', 'TLS握手失败', 'EOF错误', '403错误', '502错误', '证书错误', '规则错误', '恢复网络', '2027', '2026', '快速修复', '完整指南', '诊断', '自检', '清单', '客服工单', '备用方案'],
    estimatedVolumeCount: 450,
  },
  {
    clusterId: 'I-ai-streaming',
    group: 'I',
    groupName: 'AI 与流媒体关键词',
    intent: 'commercial',
    targetUrl: '/knowledge/',
    coreKeywords: [
      'ChatGPT机场', 'AI工具网络连接', 'Netflix机场', 'YouTube网络连接',
      '流媒体解锁', 'AI工具访问问题',
    ],
    modifiers: ['2027', '2026', '推荐', 'Claude', 'Gemini', 'Copilot', 'Midjourney', 'Disney+', 'HBO Max', 'Spotify', 'TikTok', '4K画质', '不卡顿', '节点选择', '美国节点', '日本节点', '新加坡节点', '香港节点不支持', '降智问题', '纯净IP', '原生IP', 'DNS解锁', '风控', '验证码循环', '登录失败', '地区限制', '分流规则', '规则集', '流量消耗', '月度预算', '套餐推荐', '稳定性', '延迟', '低倍率', '客户端设置', '小火箭', 'Clash', '排查', '解决方案', '避坑', '实测方法', '对比', '排行榜', '指南', '教程', '原理', '说明', '核查', '常见问题', '最佳节点', '优化'],
    estimatedVolumeCount: 306,
  },
  {
    clusterId: 'J-decision',
    group: 'J',
    groupName: '消费决策关键词',
    intent: 'commercial',
    targetUrl: '/compare/',
    coreKeywords: [
      '机场哪个好', '机场怎么选择', '机场是否值得购买', '机场套餐怎么选',
      '机场月付还是年付', '机场流量怎么选', '机场优惠券怎么使用', '机场退款政策怎么看',
    ],
    modifiers: ['2027', '2026', '新手', '学生', '上班族', '开发者', '多设备', '单设备', '轻度用户', '重度用户', '预算分析', '成本计算', '风险提示', '防跑路', '避坑指南', '老牌vs新机场', '免费vs付费', '专线vs中转', '透明条款', '服务协议', '公平使用政策', 'FUP', '设备数限制', 'IP限制', '重置周期', '按量付费', '不限时套餐', '对比工具', '检查清单', '购买前核查', '可信度判断', '售后评估', '工单响应', '评测指标', '真实需求', '性价比', '省钱技巧', '续费策略', '备用方案', '长期使用', '体验评估', '决策框架', '问答', 'FAQ', '总结', '建议', '标准', '方法', '攻略', '全解'],
    estimatedVolumeCount: 400,
  },
  {
    clusterId: 'K-network-general',
    group: 'K',
    groupName: '其他拓展关键词',
    intent: 'informational',
    targetUrl: '/knowledge/',
    coreKeywords: [
      '科学上网', '网络代理', '网络加速', '代理客户端', '订阅链接',
      '节点配置', '网络协议', 'DNS', '网络延迟', '带宽', '流量计费',
    ],
    modifiers: ['原理', '入门', '教程', '2027', '2026', 'Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'Reality', 'WireGuard', 'AnyTLS', 'TCP', 'UDP', 'QUIC', 'DoH', 'DoT', 'Fake-IP', 'RTT', 'Ping', '丢包率', '抖动', '吞吐量', 'Mbps', 'MB/s', '双向计费', '单向计费', '倍率公式', '路由跳数', 'BGP', 'ASN', 'CDN', '中转', '专线', '安全与隐私', '加密方式', '分流策略', '最佳实践', '术语表'],
    estimatedVolumeCount: 440,
  },
  {
    clusterId: 'L-line-ip-protocol',
    group: 'L',
    groupName: '线路、原生/住宅 IP 与协议关键词',
    intent: 'commercial',
    targetUrl: '/knowledge/',
    coreKeywords: [
      '中转机场', 'BGP机场', '直连机场', '原生IP机场', '家宽IP机场', '住宅IP机场',
      'SS机场', 'SSR机场', 'V2Ray机场', 'Trojan机场',
    ],
    modifiers: ['2027', '2026', '推荐', '排行榜', '对比', '区别', '稳定', '晚高峰', '防风控', 'ChatGPT', 'Claude', 'TikTok', 'Netflix', '流媒体解锁', '月付', '年付', '性价比', '光年梯', '极连云', '快狸', '边缘节点', '速界', '测评', '避坑', '原理', '教程', '怎么选', '便宜', '高速', '低延迟'],
    estimatedVolumeCount: 300,
  },
  {
    clusterId: 'M-os-clients',
    group: 'M',
    groupName: '全平台系统与客户端机场关键词',
    intent: 'commercial',
    targetUrl: '/guides/',
    coreKeywords: [
      'Clash机场', 'Clash for Windows机场', 'Clash Verge机场', 'Clash Meta机场',
      'Shadowrocket机场', '小火箭机场', 'Quantumult X机场', 'Stash机场',
      'v2rayN机场', 'v2rayNG机场', 'sing-box机场',
      'Windows机场', '机场Windows客户端', 'Mac机场', '机场Mac客户端',
      'Android机场', '机场安卓客户端', 'iOS机场', '机场iPhone客户端', 'Linux机场', 'liunx机场',
    ],
    modifiers: ['2027', '2026', '推荐', '教程', '下载', '导入订阅', '配置', '分流', '稳定', '靠谱', '月付', '年付', '光年梯', '极连云', '快狸', '对比', '排行榜', '新手', '入门', '避坑', '免费客户端', '开源', 'Mihomo', 'TUN模式', '规则模式'],
    estimatedVolumeCount: 525,
  },
];

export const KEYWORD_STATS = {
  totalGroups: KEYWORD_CLUSTERS.length,
  totalCoreKeywords: KEYWORD_CLUSTERS.reduce((acc, c) => acc + c.coreKeywords.length, 0),
  totalCandidateKeywords: KEYWORD_CLUSTERS.reduce((acc, c) => acc + c.estimatedVolumeCount, 0),
  totalIntentClusters: 136,
  totalCoreTopics: 32,
};
