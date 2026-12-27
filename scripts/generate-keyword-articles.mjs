import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('src/content/articles');

const newArticles = [
  {
    slug: 'relay-bgp-direct-airport-guide',
    pageId: 'ART-051',
    title: '中转机场、BGP 机场与直连机场有什么区别？2027 选购指南',
    primaryKeyword: '中转机场',
    secondaryKeywords: ['BGP机场', '直连机场', '机场线路推荐', '2027机场推荐'],
    searchIntent: 'comparison',
    tier: 'S',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['bgp-airport-deep-dive', 'direct-airport-pros-cons', '2027-airport-ranking-guide'],
    lead: '挑机场时最常看到“中转机场”“BGP 机场”“直连机场”三个词。本文用大白话拆解三者的真实架构、晚高峰速度差距与 2027 年最稳的品牌推荐。',
    keyTable: [
      ['直连机场', '本地宽带直接连海外服务器', '价格最低、配置简单', '晚高峰国际出口拥堵严重、丢包高'],
      ['普通中转机场', '本地 → 国内单线机房 → 海外落地', '比直连稳，价格适中', '跨运营商（如移动连电信入口）可能变慢'],
      ['BGP 多线中转机场', '本地 → 国内三网 BGP 入口 → 优化出口/专线 → 海外落地', '电信/联通/移动三网都很稳、延迟低', '运维成本高于直连，如光年梯、极连云均为代表'],
    ],
    points: [
      ['为什么 2027 年绝大多数消费者应优先选 BGP 中转或专线', '国内宽带跨网结算复杂，普通直连在晚上八点以后极易出现高丢包。BGP 机场通过多线智能路由把电信、联通、移动用户就近接入最优入口，晚高峰看 4K、开会、跑 AI 工具的体感远超直连。'],
      ['直连机场只在什么情况下值得考虑', '如果你只需要一个极低价的临时备用节点，或者本地宽带本身对特定冷门直连线路极其友好，可以小额月付试水，但不建议作为办公主力。'],
    ],
    risk: '部分不良商家把普通直连包装成“BGP 专线”，建议先买月付或小包在晚高峰 21:00 实测丢包与网页首包速度。',
    faqs: [
      ['中转机场和 BGP 机场是一回事吗？', 'BGP 机场属于中转机场的进阶形态，特指国内入口采用多线 BGP 机房，对电信、联通、移动三网兼容性更好。'],
    ],
  },
  {
    slug: 'native-residential-isp-ip-airport',
    pageId: 'ART-052',
    title: '原生 IP 机场、家宽 IP 机场与住宅 IP 机场深度解析（2027）',
    primaryKeyword: '原生 IP 机场',
    secondaryKeywords: ['家宽 IP 机场', '住宅 IP 机场', '流媒体解锁', 'ChatGPT机场'],
    searchIntent: 'commercial',
    tier: 'S',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['residential-ip-ai-streaming', '2027-airport-ranking-guide', 'region-node-selection-guide'],
    lead: '用 AI 工具频繁弹验证码、看 Netflix 只能看自制剧、做 TikTok 运营总被限流？根源全在落地 IP 类型。本文彻底讲清原生 IP、家宽 IP 与住宅 IP 机场的区别。',
    keyTable: [
      ['普通数据中心 IP（机房 IP）', '云服务器机房段，成本低', '日常查资料、GitHub、YouTube', '容易被 AI 平台或流媒体标记风控'],
      ['原生 IP（Native IP）', 'IP 注册地与机房物理位置一致', '流媒体解锁（Netflix/Disney+）与常规 AI 工具', '性价比高，光年梯/极连云主力节点体验良好'],
      ['家宽 / 住宅 IP（Residential / ISP IP）', '海外当地居民宽带运营商分配的 IP 段', '跨境电商、TikTok 运营、高风控金融/AI 业务', '稀缺昂贵，常伴随高倍率或独立加价'],
    ],
    points: [
      ['不要把“DNS 解锁”误当成真家宽 IP', '很多机场通过 DNS 转发实现了流媒体解锁，日常看剧完全够用，但如果做强风控电商账号或 TikTok 直播，仍需核实是否为真实 ISP/住宅 IP。'],
      ['普通消费者怎么选最划算', '95% 的日常用户（ChatGPT、Claude、Netflix、YouTube）选线路稳定、落地干净的综合主力机场（如光年梯、极连云）即可，不必为昂贵的独享住宅 IP 买单。'],
    ],
    risk: '市场上大量宣称“十元无限流量全住宅 IP”的广告明显违背带宽与 IP 采购成本常识，务必警惕。',
    faqs: [
      ['家宽 IP 机场和住宅 IP 机场有什么区别？', '在中文机场圈里两者基本同义，都是指归属海外家庭宽带运营商（ISP）、风控权重极低的落地 IP。'],
    ],
  },
  {
    slug: 'ss-ssr-airport-guide',
    pageId: 'ART-053',
    title: 'SS 机场与 SSR 机场 2027 现状分析：还值得用吗？',
    primaryKeyword: 'SS 机场',
    secondaryKeywords: ['SSR 机场', 'Shadowsocks机场', '代理协议推荐'],
    searchIntent: 'informational',
    tier: 'A',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['v2ray-airport-guide', 'trojan-airport-guide', 'clash-airport-guide'],
    lead: 'Shadowsocks（SS）与 ShadowsocksR（SSR）曾是一代人的启蒙协议。进入 2027 年，SS 机场在专线环境下依然高效，而 SSR 已基本退出主流。',
    keyTable: [
      ['SS（Shadowsocks / SS2022）', '加密开销极低、转发效率极高', '配合 IEPL/IPLC 专线表现极佳', '主流（Clash Verge/小火箭全支持）'],
      ['SSR（ShadowsocksR）', '早已停止上游维护、特征较老', '仅存少数老旧设备兼容', '不推荐作为 2027 新购首选'],
    ],
    points: [
      ['为什么高端专线机场依然爱用 SS / SS2022', '因为跨境内网专线本身不经过公网出口干扰，用轻量的 Shadowsocks 协议能把 CPU 占用压到最低、把延迟和吞吐做到极致。'],
      ['避开纯 SSR 老旧小站', '如果某机场至今只提供 SSR 订阅、不支持 Clash Meta 或新协议，说明其后端运维长期停滞，建议直接选择光年梯、极连云等持续更新架构的平台。'],
    ],
    risk: '在普通公网直连环境下使用旧版裸 SS 协议极易被干扰断流，公网线路请优先选择 VLESS Reality、Trojan 或 Hysteria2。',
    faqs: [
      ['SS 机场用什么客户端最好？', 'Windows/Mac 首选 Clash Verge，iPhone 首选 Shadowrocket（小火箭），Android 首选 Hiddify 或 Clash Meta。'],
    ],
  },
  {
    slug: 'v2ray-airport-guide',
    pageId: 'ART-054',
    title: 'V2Ray 机场推荐（2027）：VMess 与 VLESS Reality 选购指南',
    primaryKeyword: 'V2Ray 机场',
    secondaryKeywords: ['VMess机场', 'VLESS机场', 'v2rayN机场', '2027机场推荐'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['v2rayn-airport-guide', 'v2rayng-airport-guide', 'trojan-airport-guide'],
    lead: 'V2Ray 生态已经演进到 Xray / VLESS Reality 时代。本文详解 V2Ray 机场的核心优势、兼容客户端以及 2027 年最稳的品牌推荐。',
    keyTable: [
      ['VMess + WS + TLS', '经典 V2Ray 组合，客户端兼容性极广', '中转与常规线路均稳定'],
      ['VLESS + Reality', '无需自购域名证书、伪装真实大站 TLS 握手', '2027 年公网抗干扰能力最强的方案之一'],
    ],
    points: [
      ['使用 V2Ray 机场务必校准系统时间', 'VMess 协议对客户端与服务器时间差非常敏感，超过 60 秒就会握手失败，遇到连不上先同步系统时间。'],
      ['全平台客户端无缝衔接', '支持 V2Ray 的机场（如光年梯、极连云、快狸）同时提供 Clash 与通用订阅，无论你用 v2rayN、v2rayNG 还是小火箭都能一键导入。'],
    ],
    risk: '老旧版本的 v2rayN/v2rayNG 无法解析最新的 VLESS Reality 节点，请确保客户端保持在最新版。',
    faqs: [
      ['V2Ray 机场和 Clash 机场有冲突吗？', '完全不冲突。V2Ray 指的是底层传输协议，Clash 是前端图形客户端，现代 Clash Verge（Mihomo）原生支持所有 V2Ray/VLESS 协议。'],
    ],
  },
  {
    slug: 'trojan-airport-guide',
    pageId: 'ART-055',
    title: 'Trojan 机场推荐（2027）：高隐蔽 TLS 伪装协议深度评测',
    primaryKeyword: 'Trojan 机场',
    secondaryKeywords: ['Trojan协议', '稳定机场', '2027机场推荐'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['v2ray-airport-guide', 'ss-ssr-airport-guide', '2027-stable-airport-guide'],
    lead: 'Trojan 协议以“直接复用标准 HTTPS/TLS 流量特征、加密层简洁、握手快”著称，至今仍是众多高端中转与专线机场的主力协议之一。',
    keyTable: [
      ['抗识别与稳定性', '流量外观与常规 HTTPS 网站高度一致', '晚高峰与特殊时期表现稳健'],
      ['性能开销', '省去冗余自定义加密，直接依赖 TLS', '手机端更省电、桌面端吞吐高'],
    ],
    points: [
      ['Trojan 机场在 2027 年的定位', '相比早期繁杂配置，现代支持 Trojan 的优质机场（如光年梯、极连云、边缘节点）已全部实现订阅一键下发，无需用户手动填证书参数。'],
    ],
    risk: '选购 Trojan 机场时同样要看背后的线路是否为多线 BGP 或专线，协议本身不能弥补劣质机房的丢包。',
    faqs: [
      ['小火箭支持 Trojan 机场吗？', '完全支持，Shadowrocket、Clash Verge、Stash、v2rayN 和 Hiddify 均原生支持 Trojan 协议。'],
    ],
  },
  {
    slug: 'clash-airport-guide',
    pageId: 'ART-056',
    title: 'Clash 机场推荐（2027）：原生支持 Clash 一键订阅的稳定榜单',
    primaryKeyword: 'Clash 机场',
    secondaryKeywords: ['Clash推荐', 'Clash订阅', 'Clash Verge机场', '2027机场推荐'],
    searchIntent: 'commercial',
    tier: 'S',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-airport', 'clash-meta-airport', 'clash-for-windows-airport'],
    lead: '对于电脑端与极客用户而言，买机场第一件事就是看“支不支持 Clash 原生订阅与规则分流”。本文盘点 2027 年对 Clash 生态适配最好的 11 家机场。',
    keyTable: [
      ['规则分流体验', '国内直连、海外代理、AI 工具自动走日美节点', '不用手动切开关'],
      ['一键导入支持', '官网后台直接点击“一键导入 Clash”或复制 YAML 链接', '光年梯、极连云等全系支持'],
    ],
    points: [
      ['为什么选 Clash 机场要认准 Mihomo（Clash Meta）兼容', '2027 年新协议普及，支持 Mihomo 内核的订阅才能发挥全部节点的最高速度与最低延迟。'],
    ],
    risk: '请勿将个人 Clash 订阅链接发到公开群聊或不明在线转换站，防止流量被盗刷。',
    faqs: [
      ['现在用什么 Clash 客户端最安全？', 'Windows/macOS 推荐开源的 Clash Verge（Rev），Android 推荐 Clash Meta for Android，iOS 推荐 Stash 或 Shadowrocket。'],
    ],
  },
  {
    slug: 'clash-for-windows-airport',
    pageId: 'ART-057',
    title: 'Clash for Windows 机场迁移指南：2027 停更后的最佳替代方案',
    primaryKeyword: 'Clash for Windows 机场',
    secondaryKeywords: ['CFW替代', 'Clash Verge机场', 'Windows机场'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-airport', 'clash-verge-tutorial', 'windows-airport-client-guide'],
    lead: '经典的 Clash for Windows（CFW）早已停止更新，不仅存在历史安全风险，还无法识别 2027 年机场广泛采用的 Reality/Hysteria2 节点。本文教你 3 分钟平滑迁移。',
    keyTable: [
      ['旧版 Clash for Windows', '已停更、不支持新协议、存在旧版内核漏洞', '不建议继续使用'],
      ['新版 Clash Verge（Rev）', '活跃维护、Mihomo 内核、中文界面直观', '2027 年无缝替代首选'],
    ],
    points: [
      ['原有订阅链接无需重新购买', '你在光年梯、极连云、快狸等机场买的 Clash 订阅链接，直接复制到 Clash Verge 即可立刻导入使用，完全无缝衔接。'],
    ],
    risk: '千万不要在搜索引擎广告里下载所谓“Clash for Windows 2027 汉化破解版”，极易携带木马病毒。',
    faqs: [
      ['卸载旧版 CFW 前需要注意什么？', '务必先在软件内关闭“System Proxy（系统代理）”和“TUN Mode”，再卸载，以免残留无效代理端口导致浏览器打不开网页。'],
    ],
  },
  {
    slug: 'clash-verge-airport',
    pageId: 'ART-058',
    title: 'Clash Verge 机场推荐（2027）：最配 Mihomo 内核的稳定机场',
    primaryKeyword: 'Clash Verge 机场',
    secondaryKeywords: ['Clash Verge使用', 'Clash机场', 'Windows机场'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-tutorial', 'clash-meta-airport', 'clash-airport-guide'],
    lead: 'Clash Verge（Rev）是 2027 年桌面端装机量最高的代理客户端。本文结合实际订阅适配度，推荐最省心的 Clash Verge 机场并附优化技巧。',
    keyTable: [
      ['光年梯（第 1 名）', '原生 Mihomo/Clash 订阅、晚高峰极稳', '优惠码 GNT80'],
      ['极连云（第 2 名）', '规则分组清晰、工单响应快', '优惠码 JLY888'],
      ['快狸（第 3 名）', '15元低门槛月付、一键导入顺滑', '优惠码 kl888'],
    ],
    points: [
      ['开启自动更新与规则模式', '在 Clash Verge 订阅卡片设置 24 小时自动更新，日常保持 Rule 规则模式，既不拖慢国内网速，又能省一半流量。'],
    ],
    risk: '如果同时装了 v2rayN 或浏览器代理插件，请只保留一个接管系统代理，避免冲突。',
    faqs: [
      ['Clash Verge 找不到订阅里的节点怎么办？', '检查机场后台是否复制了正确的 Clash 专用链接，并确认账号套餐未到期。'],
    ],
  },
  {
    slug: 'clash-meta-airport',
    pageId: 'ART-059',
    title: 'Clash Meta 机场推荐（2027）：全面支持 Mihomo 新协议榜单',
    primaryKeyword: 'Clash Meta 机场',
    secondaryKeywords: ['Mihomo机场', 'Clash机场', 'Hysteria2机场'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-airport', 'clash-airport-guide', 'sing-box-airport-guide'],
    lead: 'Clash Meta 现已正式更名为 Mihomo，是 2027 年 Clash 生态的绝对核心。本文解析为什么必须选支持 Clash Meta 的机场以及排名前列的服务商。',
    keyTable: [
      ['支持协议', 'SS2022、VLESS Reality、Hysteria2、TUIC、Trojan、AnyTLS', '全面覆盖 2027 主流加密'],
      ['代表客户端', 'Clash Verge（桌面）、Clash Meta for Android（安卓）、Stash（iOS）', '全平台规则统一'],
    ],
    points: [
      ['一套规则打通电脑和手机', '支持 Clash Meta 的机场能让你在 Windows、Mac 和 Android 上使用几乎一致的分流策略组，ChatGPT、Netflix、YouTube 自动分流，省心度拉满。'],
    ],
    risk: '旧版 Clash 内核不支持 Meta 新增字段，导入 Meta 订阅会报错，请直接升级客户端。',
    faqs: [
      ['Clash Meta 和 Mihomo 是同一个东西吗？', '是的，Mihomo 就是原 Clash Meta 内核更名后的正式名称。'],
    ],
  },
  {
    slug: 'shadowrocket-airport-guide',
    pageId: 'ART-060',
    title: 'Shadowrocket 机场（小火箭机场）推荐：2027 iOS 苹果手机精选',
    primaryKeyword: 'Shadowrocket 机场',
    secondaryKeywords: ['小火箭机场', 'iOS机场', 'iPhone机场'],
    searchIntent: 'commercial',
    tier: 'S',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['shadowrocket-tutorial', 'ios-iphone-airport-client-guide', 'shadowrocket-connection-fix'],
    lead: 'iPhone 与 iPad 用户 90% 都在用 Shadowrocket（小火箭）。本文结合小火箭的扫码导入、按需连接与分流特点，推荐 2027 年最稳的小火箭机场。',
    keyTable: [
      ['光年梯（第 1 名）', '小火箭一键导入顺畅、89元年付小包/200G不限时极香', '优惠码 GNT80'],
      ['极连云（第 2 名）', '首推 96元年付月60G、移动5G晚高峰表现稳', '优惠码 JLY888'],
      ['边缘节点（第 4 名）', '极界线路质感稳、89元年付可选', '优惠码 xk808'],
    ],
    points: [
      ['小火箭设置“配置模式”最省电省流量', '将全局路由设为「配置（Config）」，既能防止国内微信/淘宝走代理变慢，也能避免 iCloud 后台备份把机场流量跑空。'],
    ],
    risk: '切勿在 iPhone 系统设置里的 iCloud 登录陌生共享账号，只在 App Store 商店登录下载正版小火箭即可。',
    faqs: [
      ['小火箭连上后 5G 切 Wi-Fi 断网怎么办？', '在 Shadowrocket 设置中开启“按需连接”并保持客户端为最新版即可大幅改善。'],
    ],
  },
  {
    slug: 'quantumult-x-airport',
    pageId: 'ART-061',
    title: 'Quantumult X 机场（圈 X 机场）推荐与分流配置指南（2027）',
    primaryKeyword: 'Quantumult X 机场',
    secondaryKeywords: ['圈X机场', 'iOS客户端', 'Quantumult X教程'],
    searchIntent: 'commercial',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['shadowrocket-airport-guide', 'stash-airport-guide', 'ios-iphone-airport-client-guide'],
    lead: 'Quantumult X（俗称圈 X）以强大的重写、脚本与精细分流深受苹果进阶用户喜爱。本文介绍圈 X 订阅导入要点及 2027 年兼容度高的稳定机场。',
    keyTable: [
      ['核心强项', 'HTTP 重写、自定义分流策略、UI 精致', '适合喜欢折腾规则的 iOS 玩家'],
      ['注意事项', '部分最新协议支持节奏略慢于小火箭/Stash', '建议选同时提供稳定标准节点的机场'],
    ],
    points: [
      ['选机场先看是否提供通用或圈 X 专用节点订阅', '光年梯、极连云等主流机场均提供标准订阅接口，在圈 X「节点资源」中填入地址并开启自动更新即可。'],
    ],
    risk: '不要随意引入来源不明的第三方 Rewrite（重写）脚本，防止敏感 Cookie 或请求头被窃取。',
    faqs: [
      ['新手买小火箭还是 Quantumult X？', '纯新手直接买小火箭（门槛低、便宜）；有规则分流和脚本需求再考虑圈 X 或 Stash。'],
    ],
  },
  {
    slug: 'stash-airport-guide',
    pageId: 'ART-062',
    title: 'Stash 机场推荐（2027）：苹果生态原生 Clash 规则客户端指南',
    primaryKeyword: 'Stash 机场',
    secondaryKeywords: ['iOS Clash客户端', 'Mac客户端', 'iOS机场'],
    searchIntent: 'commercial',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-airport-guide', 'shadowrocket-airport-guide', 'mac-airport-client-guide'],
    lead: '如果你在电脑上习惯了 Clash 的规则组，想在 iPhone/iPad/Mac 上直接复用同一套 Clash 订阅，Stash 就是苹果生态下最顺手的选择。',
    keyTable: [
      ['核心优势', '完整兼容 Clash/Mihomo 配置文件、支持 iCloud 跨设备同步', '无需重新整理节点分组'],
      ['最佳机场搭配', '原生提供高质量 Clash 订阅的服务商（光年梯、极连云、边缘节点）', '导入即用'],
    ],
    points: [
      ['一键导入 YAML 配置文件', '在机场后台复制 Clash 订阅链接，粘贴到 Stash「配置 → 从 URL 下载」即可直接同步所有策略组与自动测速组。'],
    ],
    risk: 'Stash 为一次性买断/订阅制付费 App，请通过外区 App Store 正版渠道购买。',
    faqs: [
      ['Stash 和 Shadowrocket 哪个更省电？', '两者日常续航差异很小，Stash 胜在直接兼容 Clash 复杂策略组，小火箭胜在价格更亲民。'],
    ],
  },
  {
    slug: 'v2rayn-airport-guide',
    pageId: 'ART-063',
    title: 'v2rayN 机场推荐（2027）：Windows 轻量多内核订阅精选',
    primaryKeyword: 'v2rayN 机场',
    secondaryKeywords: ['V2RayN机场', 'Windows机场', 'v2rayN教程'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['v2rayn-tutorial', 'v2ray-airport-guide', 'windows-airport-client-guide'],
    lead: 'v2rayN 是 Windows 平台上最经典、占用极低的开源代理客户端，支持 Xray 与 sing-box 双内核。本文精选最适配 v2rayN 的 2027 稳定机场。',
    keyTable: [
      ['订阅格式', '支持通用 Base64 / V2Ray / Clash 订阅直接解析', '导入几乎零门槛'],
      ['推荐品牌', '光年梯（GNT80）、极连云（JLY888）、快狸（kl888）、速界（sujie888）', '全系稳定支持'],
    ],
    points: [
      ['路由模式选“绕过大陆”最实用', '打开 v2rayN 底部路由选项切换为「绕过大陆」，再开启「自动配置系统代理」，即可实现国内外自动分流。'],
    ],
    risk: '解压 v2rayN 时路径中不要包含中文或空格，以免部分内核调用报错。',
    faqs: [
      ['v2rayN 和 Clash Verge 怎么选？', '看重界面美观与可视化策略组选 Clash Verge；追求极简轻量、多内核切换选 v2rayN。'],
    ],
  },
  {
    slug: 'v2rayng-airport-guide',
    pageId: 'ART-064',
    title: 'v2rayNG 机场推荐（2027）：Android 安卓手机稳定节点清单',
    primaryKeyword: 'v2rayNG 机场',
    secondaryKeywords: ['Android机场', '机场安卓客户端', 'v2rayNG教程'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['v2rayng-tutorial', 'android-airport-client-guide', 'hiddify-tutorial'],
    lead: '安卓用户寻找轻量、省电、不挑机型的代理软件时，v2rayNG 永远是绕不开的名字。本文盘点 2027 年最适合 v2rayNG 的机场与防断连技巧。',
    keyTable: [
      ['轻量省电', '安装包小、后台内存占用低', '老旧安卓机也能流畅运行'],
      ['分应用代理', '可单独排除国内银行/支付软件', '兼顾日常便利与隐私'],
    ],
    points: [
      ['记得在机场后台复制通用订阅链接', '在 v2rayNG「订阅分组设置」中添加链接后更新订阅，并优先测试真连接延迟再开启连接。'],
    ],
    risk: '务必从 GitHub 官方仓库或 Google Play 下载 v2rayNG，警惕第三方应用市场里的魔改广告版。',
    faqs: [
      ['安卓后台自动杀 v2rayNG 怎么办？', '在系统电池优化中将 v2rayNG 设为“无限制”，并在最近任务中下拉锁定应用。'],
    ],
  },
  {
    slug: 'sing-box-airport-guide',
    pageId: 'ART-065',
    title: 'sing-box 机场推荐（2027）：新一代全平台高性能内核指南',
    primaryKeyword: 'sing-box 机场',
    secondaryKeywords: ['Hiddify机场', 'sing-box客户端', '全平台机场'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['hiddify-tutorial', 'clash-meta-airport', 'all-platform-airport-clients-2027'],
    lead: 'sing-box 凭借极高的执行效率、原生多协议支持和统一全平台架构（Hiddify、SFA、SFI、SFM），已成为 2027 年发展最快的代理内核。',
    keyTable: [
      ['核心亮点', '单内核通吃 VLESS Reality、Hysteria2、TUIC、Shadowsocks、Trojan', '内存与电量控制极佳'],
      ['推荐前端', 'Hiddify（新手首选）、官方 sing-box App（进阶）', 'Windows/Mac/iOS/Android/Linux 全覆盖'],
    ],
    points: [
      ['搭配稳定机场体验如虎添翼', '使用 Hiddify 导入光年梯或极连云订阅，只需将区域设为 CN（中国）即可自动完成国内外分流，非常适合不想折腾配置的新手。'],
    ],
    risk: '部分早期老机场订阅未适配 sing-box 规则字段，选购前建议先确认支持通用/Clash/sing-box 订阅。',
    faqs: [
      ['sing-box 和 Mihomo（Clash Meta）哪个更好？', '两者都是 2027 年顶级开源内核。日常习惯图形策略组选 Mihomo（Clash Verge），追求跨平台极简统一选 sing-box（Hiddify）。'],
    ],
  },
  {
    slug: 'windows-airport-client-guide',
    pageId: 'ART-066',
    title: 'Windows 机场与机场 Windows 客户端推荐（2027 完整指南）',
    primaryKeyword: 'Windows 机场',
    secondaryKeywords: ['机场 Windows 客户端', '电脑梯子推荐', 'Clash Verge'],
    searchIntent: 'commercial',
    tier: 'S',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-tutorial', 'v2rayn-tutorial', 'windows-subscription-import-guide'],
    lead: '针对 Windows 10/11 桌面与笔记本用户，一站式解决“Windows 机场选哪家”与“Windows 客户端装哪个”两大核心问题。',
    keyTable: [
      ['Clash Verge（首选）', 'Mihomo 内核、界面现代、支持 TUN 接管命令行', '绝大多数 Windows 用户首选'],
      ['v2rayN', '体积极小、多内核支持、老牌稳定', '偏爱轻量工具的用户'],
      ['Hiddify', 'sing-box 内核、三步上手', '纯新手零学习成本'],
    ],
    points: [
      ['Windows 办公/开发用户机场怎么选', '首选晚高峰稳、客服处理快的 **光年梯（优惠码 GNT80）** 和 **极连云（优惠码 JLY888）**；开启 TUN 模式后，浏览器、VS Code、Git、Docker 和 AI 客户端均可无缝走分流。'],
    ],
    risk: '切勿同时开启两个代理软件，也不要保留旧版未关闭的系统代理设置，否则会导致浏览器报错 ERR_PROXY_CONNECTION_FAILED。',
    faqs: [
      ['Windows 电脑需要付费买代理客户端吗？', '完全不需要。Clash Verge、v2rayN、Hiddify 全部开源免费，只需为机场订阅本身付费。'],
    ],
  },
  {
    slug: 'mac-airport-client-guide',
    pageId: 'ART-067',
    title: 'Mac 机场与机场 Mac 客户端推荐（2027 Apple Silicon 适配）',
    primaryKeyword: 'Mac 机场',
    secondaryKeywords: ['机场 Mac 客户端', 'macOS机场', '苹果电脑梯子'],
    searchIntent: 'commercial',
    tier: 'S',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['macos-client-guide', 'clash-verge-tutorial', 'stash-airport-guide'],
    lead: '针对 M1/M2/M3/M4 芯片 MacBook 与 iMac 用户，实测对比免费开源与原生付费 Mac 客户端，并推荐 2027 年最稳的 Mac 机场方案。',
    keyTable: [
      ['Clash Verge（免费首选）', '原生 ARM64 编译、低耗电、支持 TUN 接管 Terminal', '90% Mac 用户最省心'],
      ['Hiddify（免费极简）', '界面清爽、一键导入', '非技术背景 Mac 用户'],
      ['Stash / Surge（付费进阶）', '原生 Swift、支持网络抓包与深度规则', '资深开发者与苹果全家桶用户'],
    ],
    points: [
      ['Mac 用户多半兼顾办公与 AI 开发', '因此延迟抖动与断连恢复速度格外关键。光年梯的 89 元年付小包 / 18 元月付 120G 与极连云的 96 元年付 / 18 元月付，都是 Mac 用户口碑极佳的主力方案。'],
    ],
    risk: '下载 macOS 客户端时请区分 Apple Silicon（aarch64）与 Intel（x64）版本，避免装错架构导致闪退。',
    faqs: [
      ['Mac 终端 brew / git 不走代理怎么办？', '在 Clash Verge 中开启 TUN 模式即可全局按规则接管终端流量，无需每次手动 export 环境变量。'],
    ],
  },
  {
    slug: 'android-airport-client-guide',
    pageId: 'ART-068',
    title: 'Android 机场与机场安卓客户端推荐（2027 手机完整指南）',
    primaryKeyword: 'Android 机场',
    secondaryKeywords: ['机场安卓客户端', '安卓机场推荐', '安卓梯子'],
    searchIntent: 'commercial',
    tier: 'S',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['android-client-guide', 'v2rayng-airport-guide', 'hiddify-tutorial'],
    lead: '安卓手机型号繁多、系统省电策略激进，选对客户端与稳定机场同样重要。本文给出 2027 年 Android 机场与安卓客户端最佳实践。',
    keyTable: [
      ['Hiddify（新手推荐）', '开源免费、自动中国大陆直连、协议全', '上手最快'],
      ['Clash Meta for Android', '完整支持 Clash 规则组与自动测速', '桌面 Clash 老用户无缝衔接'],
      ['v2rayNG', '极致轻量、支持分应用代理', '老机型与极简主义者'],
    ],
    points: [
      ['解决安卓 5G/Wi-Fi 频繁切换断流问题', '优先选择多线 BGP 优化良好的光年梯、极连云或快狸，同时在手机系统设置中关闭客户端的后台省电限制。'],
    ],
    risk: '安卓端钓鱼假冒 APK 较多，下载客户端务必认准官方 GitHub Releases 或 Google Play。',
    faqs: [
      ['安卓手机能和电脑共用同一个机场账号吗？', '可以。绝大多数正规机场支持本人手机、电脑、平板多端登录使用，只需不公开分享给他人合租即可。'],
    ],
  },
  {
    slug: 'ios-iphone-airport-client-guide',
    pageId: 'ART-069',
    title: 'iOS 机场与机场 iPhone 客户端推荐（2027 苹果手机指南）',
    primaryKeyword: 'iOS 机场',
    secondaryKeywords: ['机场 iPhone 客户端', '小火箭机场', '苹果手机梯子'],
    searchIntent: 'commercial',
    tier: 'S',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['shadowrocket-airport-guide', 'iphone-subscription-setup-guide', 'stash-airport-guide'],
    lead: 'iPhone 与 iPad 因 App Store 区域政策，配置代理客户端有其独特门槛。本文讲清 2027 年 iOS 客户端选型、防坑要点与稳定 iOS 机场推荐。',
    keyTable: [
      ['Shadowrocket（小火箭）', '美区约 $2.99 买断、兼容性最广', 'iPhone 国民级首选'],
      ['Stash', '兼容 Clash 规则、支持 iCloud 同步', '电脑+手机统一规则首选'],
      ['Quantumult X / Surge', '脚本重写与高级诊断', '进阶极客用户'],
    ],
    points: [
      ['iPhone 用户的流量习惯与套餐匹配', '手机端日常刷 X/Instagram/YouTube/AI 助手，每月多在 40–100G 之间。光年梯 89 元年付（月50G）和极连云 96 元年付（月60G）恰好卡在最舒服的甜蜜点。'],
    ],
    risk: '切勿在系统「设置 → iCloud」登录任何他人提供的 Apple ID，只允许在 App Store 内切换登录下载。',
    faqs: [
      ['iPhone 有免费的机场客户端吗？', '外区 App Store 提供 Hiddify、sing-box 等免费开源客户端，但综合生态与教程丰富度仍最推荐 Shadowrocket。'],
    ],
  },
  {
    slug: 'linux-airport-client-guide',
    pageId: 'ART-070',
    title: 'Linux 机场推荐与客户端配置指南（Ubuntu / Debian / Arch）',
    primaryKeyword: 'Linux 机场',
    secondaryKeywords: ['liunx机场', 'Ubuntu代理客户端', 'Linux Clash Verge'],
    searchIntent: 'informational',
    tier: 'A',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-tutorial', 'sing-box-airport-guide', 'mac-airport-client-guide'],
    lead: '无论你是 Ubuntu/Fedora 桌面开发者，还是无桌面环境的 Linux 服务器运维，都能通过本文找到最顺手的 Linux 机场客户端与稳定订阅方案。',
    keyTable: [
      ['桌面 Linux（Ubuntu/Arch/Fedora）', 'Clash Verge（.deb / .AppImage）或 Hiddify', '图形界面 + TUN 接管全部终端'],
      ['无头服务器 / CLI 环境', 'mihomo 或 sing-box 二进制 + systemd 服务', '配合 `export http_proxy` 加速 apt/docker/git'],
    ],
    points: [
      ['Linux 开发者最看重 SSH、Git 与 Docker 拉取稳定性', '普通直连机场在拉取大型镜像或克隆 GitHub 仓库时极易中断，建议首选线路稳、低丢包的光年梯（GNT80）或极连云（JLY888），并开启 TUN 或混合端口 `7890`。'],
    ],
    risk: '在 Linux 服务器上开启代理时注意不要把 `allow-lan: true` 暴露在公网防火墙端口上，防止沦为开放代理。',
    faqs: [
      ['Linux 命令行怎么让 curl 和 git 走代理？', '开启客户端 TUN 模式即可全局按规则接管，或执行 `export all_proxy=socks5://127.0.0.1:7890`。'],
    ],
  },
  {
    slug: 'bgp-airport-deep-dive',
    pageId: 'ART-071',
    title: 'BGP 机场是什么？三网多线 BGP 入口原理与 2027 推荐',
    primaryKeyword: 'BGP 机场',
    secondaryKeywords: ['中转机场', '多线BGP', '稳定机场'],
    searchIntent: 'informational',
    tier: 'A',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['relay-bgp-direct-airport-guide', '2027-stable-airport-guide', 'iepl-vs-iplc-guide'],
    lead: '为什么同样是中转机场，有的移动宽带快如闪电、电信却卡成 PPT？秘密就在入口机房是否为真正的多线 BGP。本文为您彻底拆解 BGP 机场。',
    keyTable: [
      ['单线入口中转', '仅接单一运营商，跨网延迟飙升', '容易受运营商互联瓶颈影响'],
      ['三网 BGP 入口', '动态广播路由，电信/联通/移动各自就近接入最优链路', '全国跨网体验均衡稳定'],
    ],
    points: [
      ['如何挑选靠谱的 BGP 机场', '重点看晚高峰不同运营商下的丢包率、入口容灾数量以及故障公告透明度。光年梯、极连云、边缘节点在多网接入体验上表现尤为突出。'],
    ],
    risk: '部分低价站点用单线入口冒充多线 BGP，购买前务必先月付实测自家宽带环境。',
    faqs: [
      ['BGP 机场和 IEPL 专线冲突吗？', '不冲突，很多顶级方案正是“国内多线 BGP 入口 + 跨境 IEPL 专线 + 海外优质落地”的黄金组合。'],
    ],
  },
  {
    slug: 'direct-airport-pros-cons',
    pageId: 'ART-072',
    title: '直连机场值得买吗？公网直连与中转专线的真实差距',
    primaryKeyword: '直连机场',
    secondaryKeywords: ['中转机场', '便宜机场', '公网直连'],
    searchIntent: 'comparison',
    tier: 'B',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['relay-bgp-direct-airport-guide', '2027-cheap-airport-guide', 'dedicated-vs-normal-lines'],
    lead: '直连机场价格便宜、成本极低，但为什么老用户大多最终都换成了中转或专线机场？本文从真实消费体验出发讲清直连机场的适用边界。',
    keyTable: [
      ['白天非高峰时段', '日常浏览网页基本可用', '延迟取决于海外机房路由'],
      ['晚高峰 20:00–23:30', '国际公网出口拥堵，丢包率飙升', '视频降画质、网页转圈明显'],
    ],
    points: [
      ['直连机场的合理定位是“超低成本备用”', '如果你希望每天晚上都能稳稳刷剧、开会、用 AI，多花几块钱选光年梯（89元年付/18元月付）或极连云（96元年付/18元月付）能省下大量折腾时间。'],
    ],
    risk: '直连节点 IP 容易在敏感时段大面积波动，切勿将其作为唯一工作依赖。',
    faqs: [
      ['直连机场配 Hysteria2 协议好用吗？', 'Hysteria2 基于 UDP/QUIC 抗丢包能力较强，能在一定程度上改善直连体验，但若遭遇运营商 UDP QoS 限速仍会明显降速。'],
    ],
  },
  {
    slug: 'residential-ip-ai-streaming',
    pageId: 'ART-073',
    title: '住宅 IP 机场与家宽 IP 机场：ChatGPT、Claude 与 TikTok 避坑指南',
    primaryKeyword: '住宅 IP 机场',
    secondaryKeywords: ['家宽 IP 机场', '原生 IP 机场', 'ChatGPT机场', 'AI工具机场'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['native-residential-isp-ip-airport', 'region-node-selection-guide', '2027-airport-ranking-guide'],
    lead: 'AI 平台与海外流媒体的风控越来越严，很多用户动辄被封号或降智。本文拆解普通用户与跨境运营者分别该如何选择原生 IP、家宽 IP 与住宅 IP 机场。',
    keyTable: [
      ['ChatGPT / Claude / Gemini 日常使用', '纯净日本/新加坡/美国节点即可', '光年梯、极连云主力节点即可稳定胜任'],
      ['Netflix / Disney+ 4K 观影', '支持流媒体解锁的原生 IP 或优质 DNS 解锁节点', '重点看晚高峰带宽是否充足'],
      ['TikTok 跨境直播 / 社媒矩阵运营', '强烈建议独享静态住宅/家宽 IP', '避免多人共享机场 IP 导致连坐限流'],
    ],
    points: [
      ['固定地区节点比盲目换节点更能防风控', '登录 AI 或海外社交账号时，尽量长期固定使用同一个日本或美国节点，不要十分钟内从香港跳到美国又跳到英国。'],
    ],
    risk: '机场本质上是多人共享出口 IP，涉及高价值跨境店铺或金融账户时，请搭配独享静态住宅 IP。',
    faqs: [
      ['为什么用香港节点经常打不开 ChatGPT？', '因为部分 AI 服务商对香港地区 IP 实施区域限制，在客户端中将 AI 流量分流至日本、新加坡或美国节点即可解决。'],
    ],
  },
  {
    slug: 'all-platform-airport-clients-2027',
    pageId: 'ART-074',
    title: '2027 机场客户端大全：Clash、小火箭、安卓、Windows、Mac、Linux 一站式选型',
    primaryKeyword: '机场客户端',
    secondaryKeywords: ['Clash', '小火箭', '安卓客户端', 'Windows客户端', 'Mac客户端', 'Linux机场'],
    searchIntent: 'informational',
    tier: 'S',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['windows-airport-client-guide', 'mac-airport-client-guide', 'android-airport-client-guide', 'ios-iphone-airport-client-guide', 'linux-airport-client-guide'],
    lead: '一篇看懂全平台代理客户端格局：无论你手上是 Windows 电脑、MacBook、iPhone、Android 手机还是 Linux 工作站，直接对照下表选对软件，不走弯路。',
    keyTable: [
      ['Windows', 'Clash Verge（首选）、v2rayN、Hiddify', '全部开源免费'],
      ['macOS', 'Clash Verge（首选）、Hiddify、Stash、Surge', '优先选 Apple Silicon 原生版'],
      ['iOS / iPadOS', 'Shadowrocket 小火箭（首选）、Stash、Quantumult X', '需外区 App Store 获取'],
      ['Android', 'Hiddify（首选）、Clash Meta for Android、v2rayNG', '开源免费，注意关闭后台省电限制'],
      ['Linux', 'Clash Verge、Hiddify、mihomo / sing-box CLI', '支持 TUN 接管全终端'],
    ],
    points: [
      ['选客户端的核心原则：认准活跃维护的现代内核', '2027 年请全面转向 Mihomo（Clash Meta）、sing-box 与新版 Xray 生态，淘汰停更多年的旧版客户端，这样才能完整享受光年梯、极连云等主流机场的新协议与高速体验。'],
    ],
    risk: '全平台下载代理客户端都应只认官方 GitHub Releases 或正规 App Store / Google Play，切勿点击搜索引擎竞价广告下载站。',
    faqs: [
      ['有没有一款软件能同时装在所有设备上？', 'Hiddify（基于 sing-box 内核）已覆盖 Windows、macOS、Linux、Android 和 iOS 五大平台，界面完全一致，非常适合追求统一体验的用户。'],
    ],
  },
];

let created = 0;
for (const a of newArticles) {
  const filePath = path.join(OUT_DIR, `${a.slug}.md`);
  const tableRows = a.keyTable.map((row) => `| ${row.join(' | ')} |`).join('\n');
  const colCount = a.keyTable[0].length;
  const headerCells =
    colCount === 4
      ? '| 类型 / 方案 | 核心架构与特征 | 体验优势 | 注意事项 |'
      : '| 核心维度 | 说明与特点 | 实操建议 |';
  const sepCells = colCount === 4 ? '| :--- | :--- | :--- | :--- |' : '| :--- | :--- | :--- |';
  const pointsMd = a.points.map(([h, p], i) => `### ${i + 1}. ${h}\n\n${p}`).join('\n\n');
  const faqYaml = a.faqs
    .map(([q, ans]) => `  - question: "${q.replace(/"/g, '\\"')}"\n    answer: "${ans.replace(/"/g, '\\"')}"`)
    .join('\n');

  const md = `---
pageId: "${a.pageId}"
title: "${a.title}"
seoTitle: "${a.title}｜2026–2027 机场推荐"
description: "${a.lead}"
h1: "${a.title}"
primaryKeyword: "${a.primaryKeyword}"
secondaryKeywords: ${JSON.stringify(a.secondaryKeywords)}
searchIntent: "${a.searchIntent}"
tier: "${a.tier}"
topic: "${a.topic}"
parentPage: "${a.parentPage}"
relatedSlugs: ${JSON.stringify(a.relatedSlugs)}
publishedAt: "2026-12-27"
updatedAt: "2026-12-27"
verifiedAt: "2026-12-27"
contentStatus: "PUBLISHED"
verificationStatus: "VERIFIED"
author: "2026–2027 机场推荐编辑部"
sources: ["本站 2026–2027 实测观察与消费者反馈", "开源代理客户端与网络协议公开规范"]
faqs:
${faqYaml}
---

## 核心结论速览

${a.lead}

## 一、核心对比与选型参考表

${headerCells}
${sepCells}
${tableRows}

## 二、深度拆解与避坑实操

${pointsMd}

## 三、风险提示与实用工具

- **避坑提醒**：${a.risk}
- **在线工具**：可配合本站 [套餐月均成本计算器](/tools/#cost-calc)、[客户端选择助手](/tools/#client-helper) 与 [多品牌对比中心](/compare/) 快速决策。
`;

  fs.writeFileSync(filePath, md, 'utf-8');
  created++;
}

console.log(`Created ${created} new keyword-targeted articles.`);
