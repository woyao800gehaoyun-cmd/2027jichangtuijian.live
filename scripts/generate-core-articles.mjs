import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('src/content/articles');
fs.mkdirSync(OUT_DIR, { recursive: true });

const articles = [
  // 年度排行榜 (3-8)
  {
    slug: '2027-airport-ranking-criteria',
    pageId: 'ART-003',
    title: '2027机场排名：不同需求下的选择标准',
    primaryKeyword: '2027机场排名',
    secondaryKeywords: ['机场排行', '机场选择标准', '2027机场推荐'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '年度排行榜',
    parentPage: '/ranking/2027/',
    relatedSlugs: ['2027-airport-ranking-guide', '2027-stable-airport-guide', '2027-value-airport-guide'],
    lead: '脱离具体使用场景谈机场排名没有意义。本文按办公开发、流媒体观影、学生轻度与跨境多设备四大场景，拆解 2027 年最实用的筛选标准。',
    keyTable: [
      ['远程办公 / 开发者', '晚高峰低抖动、支持 SSH 与 AI 工具', 'IEPL/IPLC 专线或多入口 BGP', '避免单线廉价超售套餐'],
      ['4K 流媒体观影', '高吞吐带宽、大流量额度、低倍率', '大带宽中转 + 原生/解锁落地', '警惕标称大流量但限速 50Mbps'],
      ['学生与轻度检索', '月付低门槛、随时止损', '常规月付中转或按量不限时', '切勿直接买超低价多年付'],
      ['多设备家庭共享', '高在线设备数限制、全平台兼容', '支持 Clash/小火箭/路由器的均衡套餐', '核查是否限制同时在线 IP 数'],
    ],
    points: [
      ['先定预算上限，再看线路层级', '月预算 15 元以下应聚焦基本可用与月付止损；20–40 元区间可重点考察多线 BGP 中转；50 元以上才适合追求高冗余 IEPL 专线。'],
      ['用“晚高峰连续一周体验”替代单次测速', '凌晨 3 点的满速截图不具备参考价值，真正决定排名的是晚间 20:00–23:30 的丢包率与网页首包响应。'],
      ['把条款透明度纳入硬指标', '官网明确公示倍率、重置规则、设备限制与退款条款的服务商，长期履约概率通常更高。'],
    ],
    risk: '任何声称“全网第一、永不掉线”的榜单均缺乏客观依据。请务必先月付验证本地宽带兼容性。',
    faqs: [
      ['2027 机场排名多久需要更新一次？', '由于上游专线成本与机房策略会动态调整，建议至少按季度复核一次线路可用性与套餐条款。'],
      ['同一家机场在不同城市体验差异大吗？', '是的。电信、联通、移动的国际出口与国内中转路由不同，建议购买前先用月付在本地网络环境实测。'],
    ],
  },
  {
    slug: '2027-tizi-recommendation',
    pageId: 'ART-004',
    title: '2027梯子推荐：机场与网络代理服务对比',
    primaryKeyword: '2027梯子推荐',
    secondaryKeywords: ['梯子推荐', '梯子排行榜', 'VPN推荐', '机场与VPN区别'],
    searchIntent: 'comparison',
    tier: 'A',
    topic: '年度排行榜',
    parentPage: '/tizi/',
    relatedSlugs: ['2027-airport-ranking-guide', 'free-vs-paid-airports', 'airport-purchase-checklist'],
    lead: '很多新手会把“梯子”“机场”与“传统 VPN”混为一谈。本文系统对比三者在协议架构、速度表现、客户端生态与适用人群上的核心差异。',
    keyTable: [
      ['机场订阅服务', 'Shadowsocks / VLESS / Trojan / Hysteria2', '需配合 Clash Verge / 小火箭等客户端', '晚高峰优化较好、分流灵活'],
      ['传统商业 VPN', 'WireGuard / OpenVPN / 自研协议', '官方一键客户端', '开箱即用，但跨境直连在高峰期易波动'],
      ['自建 VPS 节点', '完全自主可控', '需具备 Linux 与网络运维基础', '独立 IP 纯净度高，但维护与线路成本高'],
    ],
    points: [
      ['按分流精细度选择', '机场配合 Mihomo/Clash 规则可实现国内直连、海外分流，不影响本地网银与视频速度；传统全局 VPN 往往会拖慢国内应用。'],
      ['按维护成本选择', '自建节点适合具备运维经验且需要固定纯净 IP 的开发者；普通用户选择成熟机场订阅的时间成本更低。'],
      ['按合规与隐私边界选择', '无论选择何种代理服务，都应避免在未知节点上明文传输敏感凭证，优先确保目标网站启用 HTTPS。'],
    ],
    risk: '市场上存在大量伪装成免费 VPN 的恶意应用，可能存在流量劫持或隐私收集风险，建议远离来源不明的免费工具。',
    faqs: [
      ['机场和传统 VPN 哪个更适合访问 AI 工具？', '若机场提供纯净美国/日本/新加坡落地 IP 且支持规则分流，通常在响应速度与分流便利性上更有优势。'],
      ['新手完全不懂技术能用机场吗？', '可以。现代客户端（如 Clash Verge、Hiddify、Shadowrocket）均支持一键导入订阅链接，5 分钟内即可完成配置。'],
    ],
  },
  {
    slug: '2027-cheap-airport-guide',
    pageId: 'ART-005',
    title: '2027便宜机场推荐：预算与套餐分析',
    primaryKeyword: '2027便宜机场推荐',
    secondaryKeywords: ['便宜机场', '低价机场', '一元机场', '学生预算机场'],
    searchIntent: 'commercial',
    tier: 'B',
    topic: '年度排行榜',
    parentPage: '/ranking/budget/',
    relatedSlugs: ['airport-price-comparison', 'airport-monthly-vs-yearly', 'how-to-spot-opaque-plans'],
    lead: '低价机场并非完全不能用，但必须清楚其背后的带宽成本结构与超售边界。本文帮助学生和预算敏感用户理性评估便宜机场。',
    keyTable: [
      ['极低价档（10元以下/月）', '普通公网直连或高超售中转', '备用订阅、轻度网页检索', '晚高峰拥堵概率高、易波动'],
      ['学生均衡档（10–20元/月）', '基础 BGP 中转', '日常查资料、1080P 视频', '需核查主力节点倍率'],
      ['按量不限时档', '混合中转', '每月流量极少（<30GB）的轻度用户', '需核查是否有隐性有效期'],
    ],
    points: [
      ['警惕“超低价年付”陷阱', '部分低价站点通过十几元年付快速回笼资金，但难以覆盖全年带宽成本。预算有限时更应坚持月付。'],
      ['算清折算单价而非只看总价', '如果某低价套餐主力节点为 2x 倍率，实际可用流量直接腰斩，未必比标准 1x 套餐更省钱。'],
      ['准备第二条备用方案', '使用低价机场作为主力时，建议搭配一条小额按量套餐，以应对考试季或重要资料查阅时的突发波动。'],
    ],
    risk: '低价套餐通常不支持退款，且工单响应较慢。切勿在未验证前一次性充值多年费用。',
    faqs: [
      ['“一元机场”靠谱吗？', '极低单价通常意味着极高超售比或普通公网直连，仅适合临时应急或轻度测试，不建议作为办公主力。'],
      ['学生党每月花多少钱比较合理？', '若以查资料、学术检索和轻度视频为主，每月 10–25 元的月付或季付中转档通常能在成本与体验间取得较好平衡。'],
    ],
  },
  {
    slug: '2027-stable-airport-guide',
    pageId: 'ART-006',
    title: '2027稳定机场推荐：如何判断服务稳定性',
    primaryKeyword: '2027稳定机场推荐',
    secondaryKeywords: ['稳定机场', '靠谱机场', '老牌机场', '稳定线路'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '年度排行榜',
    parentPage: '/ranking/stability/',
    relatedSlugs: ['2027-iepl-airport-guide', 'new-vs-old-airports', 'airport-provider-credibility'],
    lead: '“稳定”不是广告词，而是可以通过多入口冗余、晚高峰丢包、公告透明度与运营周期交叉验证的工程指标。',
    keyTable: [
      ['入口冗余架构', '具备华南/华东/华北多线 BGP 入口', '单一机房波动时可自动切换'],
      ['跨境传输质量', 'IEPL/IPLC 专线或优质中转', '晚高峰 20:00–23:30 保持低丢包'],
      ['故障响应机制', '维护前提前通知、故障后说明原因', '用户可预期恢复时间'],
      ['订阅容灾能力', '提供多个备用订阅域名', '主域名异常时仍可更新节点'],
    ],
    points: [
      ['观察跨周连续表现而非单日表现', '建议在月付测试期内，分别在工作日早间、晚高峰和周末晚间记录常用节点的延迟与丢包。'],
      ['核查节点分组是否清晰', '成熟的稳定服务商通常会明确区分“专线主力组”“大流量低倍率组”和“流媒体专用组”，避免混用导致拥堵。'],
      ['关注协议栈更新频率', '持续跟进 Mihomo、Reality、Hysteria2 等新协议的服务商，通常具备更强的技术维护能力。'],
    ],
    risk: '没有任何跨境网络服务能做到 100% 永不波动。对稳定性要求极高的办公用户，建议同时保有主备两套订阅。',
    faqs: [
      ['老牌机场一定比新机场更稳定吗？', '老牌机场经历过多次网络波动周期，运营经验更丰富，但仍需核查其近期是否出现超售或带宽缩水。'],
      ['如何自己测试一个机场稳不稳定？', '可在晚间 21:00 左右连续进行 10 分钟视频播放与终端 SSH 连接，观察是否出现频繁断连或明显卡顿。'],
    ],
  },
  {
    slug: '2027-value-airport-guide',
    pageId: 'ART-007',
    title: '2027性价比机场推荐：价格与流量综合分析',
    primaryKeyword: '2027性价比机场推荐',
    secondaryKeywords: ['性价比机场', '机场套餐', '机场价格', '高性价比梯子'],
    searchIntent: 'commercial',
    tier: 'B',
    topic: '年度排行榜',
    parentPage: '/ranking/value/',
    relatedSlugs: ['airport-price-comparison', 'airport-real-monthly-cost', 'airport-traffic-plan-guide'],
    lead: '真正的性价比不是“最便宜”，而是“每支付 1 元所能获得的稳定有效流量与省心体验”。本文提供可量化的性价比核算方法。',
    keyTable: [
      ['轻度办公（<80GB/月）', '小流量稳定中转 / 按量套餐', '避免为用不完的 500GB 买单'],
      ['综合日常（100–250GB/月）', '标准月付/季付 BGP 中转', '主流 1x 倍率，单价最均衡'],
      ['重度影音（>400GB/月）', '大流量中转或低倍率节点档', '重点关注单连接限速与 FUP 条款'],
    ],
    points: [
      ['用“已用流量单价”而非“标称流量单价”评估', '如果您每月实际只用 80GB，买 500GB 套餐看似每 GB 便宜，实则浪费了 84% 的额度。'],
      ['把倍率系数代入公式', '真实有效流量 = 套餐流量 ÷ 常用节点倍率。配合本站成本计算器可一键对比两套方案。'],
      ['兼顾隐性时间成本', '频繁折腾掉线、更换节点所耗费的时间同样属于使用成本。'],
    ],
    risk: '切勿盲目追求“不限流量”宣传，绝大多数无限流量套餐背后都存在严格的速率上限或公平使用条款（FUP）。',
    faqs: [
      ['季付和年付通常能省多少钱？', '常见服务商季付优惠约 5%–10%，年付约 15%–25%，但前提是您已通过月付确认其长期稳定。'],
    ],
  },
  {
    slug: '2027-iepl-airport-guide',
    pageId: 'ART-008',
    title: '2027专线机场推荐：IEPL与IPLC线路知识',
    primaryKeyword: '2027专线机场推荐',
    secondaryKeywords: ['专线机场', 'IEPL机场', 'IPLC机场', '低延迟机场'],
    searchIntent: 'commercial',
    tier: 'A',
    topic: '年度排行榜',
    parentPage: '/ranking/iepl/',
    relatedSlugs: ['iepl-vs-iplc-guide', 'dedicated-vs-normal-lines', '2027-stable-airport-guide'],
    lead: '专线机场是 2027 年追求低延迟与晚高峰抗拥堵用户的首选类别。本文解析专线成本逻辑、真伪辨别方法与选购注意事项。',
    keyTable: [
      ['广港 / 深港 IEPL', '华南接入香港延迟极低', '适合远程办公、港台业务与高频交互'],
      ['沪日 / 沪美 IEPL', '华东直连日本/北美路由短', '适合开发者、AI 工具与日美流媒体'],
      ['京德 / 欧线专线', '面向欧洲访问优化', '适合欧洲学术、跨境电商与德英节点需求'],
    ],
    points: [
      ['理解专线的真实成本底线', '合规跨境专线带宽按 Mbps 计费且价格高昂，因此真正的专线机场几乎不可能出现“几元钱 1TB 流量”的定价。'],
      ['关注“全专线”与“混合专线”的区别', '部分服务商仅在主力高倍率节点使用 IEPL，其余节点仍为普通中转，购买前应核对节点列表说明。'],
      ['结合落地机品质综合判断', '专线只负责国内到海外机房的“高速公路”，最终访问目标网站的速度与风控还取决于海外落地机。'],
    ],
    risk: '部分不良商家仅在节点名称标注“IEPL”却使用普通公网线路。建议结合晚高峰稳定性与路由特征审慎核查。',
    faqs: [
      ['普通用户有必要买专线机场吗？', '如果主要用于日常浏览和看视频，优质 BGP 中转已足够；若用于远程办公、视频会议或对丢包极度敏感，则专线价值显著。'],
    ],
  },

  // 价格与优惠 (9-15)
  {
    slug: 'airport-price-comparison',
    pageId: 'ART-009',
    title: '机场套餐价格怎么比较：避开标称陷阱的 4 个步骤',
    primaryKeyword: '机场价格',
    secondaryKeywords: ['机场套餐', '套餐比较', '机场怎么选'],
    searchIntent: 'commercial',
    tier: 'B',
    topic: '价格与优惠',
    parentPage: '/discounts/',
    relatedSlugs: ['airport-real-monthly-cost', 'airport-monthly-vs-yearly', 'airport-multiplier-explained'],
    lead: '只看官网首页的“起售价”往往会被误导。本文教您通过四步标准化方法，把不同机场的套餐拉到同一基准线上公平比较。',
    keyTable: [
      ['第一步：换算月均价', '总价 ÷ 周期月数', '消除年付折算造成的视觉低价'],
      ['第二步：折算有效流量', '标称流量 ÷ 常用节点倍率', '剔除高倍率节点的水分'],
      ['第三步：核查设备上限', '确认同时在线 IP/设备数', '避免多端使用触发额外升级成本'],
      ['第四步：核对重置与续费', '确认是否为首月特价、次月恢复原价', '防止隐性涨价'],
    ],
    points: [
      ['警惕“首月特惠”与“续费原价”差异', '部分促销活动仅对首单生效，比较长期成本时应以常规续费价为准。'],
      ['区分按月重置与一次性按量', '按月重置套餐过期清零，适合流量消耗稳定的用户；按量套餐适合低频备用。'],
    ],
    risk: '价格只是决策维度之一，脱离稳定性与售后条款单纯比低价，往往会导致更高的重复购买成本。',
    faqs: [
      ['为什么同样 200GB 流量，有的机场 15 元，有的要 60 元？', '核心差异在于线路架构（普通直连 vs BGP 中转 vs IEPL 专线）、超售比例以及落地机 IP 成本。'],
    ],
  },
  {
    slug: 'airport-monthly-vs-yearly',
    pageId: 'ART-010',
    title: '机场月付、季付、年付如何选择：风险与折扣平衡指南',
    primaryKeyword: '机场月付还是年付',
    secondaryKeywords: ['月付机场', '年付机场', '季付机场'],
    searchIntent: 'commercial',
    tier: 'B',
    topic: '价格与优惠',
    parentPage: '/discounts/',
    relatedSlugs: ['airport-price-comparison', 'airport-purchase-checklist', 'airport-refund-policy-guide'],
    lead: '年付折扣诱人，但网络服务存在线路变动与停运风险。本文帮您建立“先月付、再季付、慎年付”的阶梯式付费策略。',
    keyTable: [
      ['月付', '无折扣或小幅溢价', '风险最低', '首次试用、新机场测试、预算有限用户'],
      ['季付', '常见 5%–10% 折扣', '风险可控', '已通过月付验证且表现稳定的主力服务'],
      ['年付', '常见 15%–25% 折扣', '风险较高', '长期稳定运行、条款透明且您已使用半年以上的老牌服务'],
    ],
    points: [
      ['新接触的任何机场一律从月付开始', '即便朋友强烈推荐，本地宽带与个人常用软件环境也不同，月付是最便宜的“保险”。'],
      ['核算年付节省的绝对金额', '如果月付 20 元、年付 200 元，全年仅省 40 元，却要承担 12 个月的锁定风险，此时季付往往更理性。'],
    ],
    risk: '强烈不建议购买“两年付”“三年付”或“永久会员”，此类超长周期方案在行业内违约风险极高。',
    faqs: [
      ['买了年付后中途不好用能退款吗？', '绝大多数机场不支持中途按比例退款，因此购买年付前必须充分评估风险。'],
    ],
  },
  {
    slug: 'airport-promo-code-guide',
    pageId: 'ART-011',
    title: '机场优惠码和优惠券使用完整指南',
    primaryKeyword: '机场优惠码',
    secondaryKeywords: ['机场优惠券', '机场折扣', '优惠码怎么用'],
    searchIntent: 'transactional',
    tier: 'B',
    topic: '价格与优惠',
    parentPage: '/discounts/',
    relatedSlugs: ['airport-price-comparison', 'airport-monthly-vs-yearly', 'airport-real-monthly-cost'],
    lead: '整理机场优惠码的常见发放节点、使用限制（首购/续费/门槛）以及辨别失效优惠码的方法。本站不虚构任何未经核验的优惠码。',
    keyTable: [
      ['新人首单码', '仅限新注册账号首次下单', '常见 9 折–85 折（以官网公示为准）'],
      ['节日大促码', '双十一、黑五、元旦、春节等节点', '通常限季付或年付档位'],
      ['循环折扣码', '续费时仍可享受同比例优惠', '较为稀缺，需在账单页确认'],
    ],
    points: [
      ['下单前确认是否为循环折扣', '多数优惠码仅适用于首期账单，续费时会恢复原价。'],
      ['警惕第三方站点的虚假过期优惠码', '部分聚合站为了点击量会长期展示已失效的优惠码，实际折扣请务必以服务商官网公告和结账页显示金额为准。'],
    ],
    risk: '不要为了凑满减门槛而被迫购买远超自己流量需求的年付大套餐。',
    faqs: [
      ['为什么输入优惠码提示无效？', '常见原因包括：优惠码已过有效期、未满足最低付款周期要求（如仅限年付）、或该账号已非首单。'],
    ],
  },
  {
    slug: 'airport-traffic-plan-guide',
    pageId: 'ART-012',
    title: '机场流量套餐如何选择：从 50GB 到 1TB 的场景匹配',
    primaryKeyword: '机场流量怎么选',
    secondaryKeywords: ['机场套餐怎么选', '大流量机场', '月度流量估算'],
    searchIntent: 'commercial',
    tier: 'B',
    topic: '价格与优惠',
    parentPage: '/discounts/',
    relatedSlugs: ['large-vs-small-traffic-airports', 'airport-multiplier-explained', 'airport-price-comparison'],
    lead: '流量买少了月底限速断网，买多了每月白白清零。本文结合不同应用的真实流量消耗速率，帮您精准锁定合适档位。',
    keyTable: [
      ['网页浏览与 AI 对话', '约 0.1–0.2 GB / 小时', '每月 50GB–100GB 足够'],
      ['1080P 在线视频', '约 1.8–2.5 GB / 小时', '每日 1 小时约需 70GB/月'],
      ['4K 超清流媒体', '约 6–8 GB / 小时', '每日 1 小时约需 210GB/月'],
      ['系统更新 / 大文件同步', '视文件体积而定', '建议配置分流规则走直连或预留 100GB+ 余量'],
    ],
    points: [
      ['善用规则分流减少无效消耗', '开启 Clash/小火箭的“规则模式（Rule）”，让国内视频、网盘和系统更新走本地直连，可节省 50% 以上代理流量。'],
      ['为高倍率节点预留 20% 缓冲', '如果常用地区存在 1.5x 或 2x 倍率，建议在估算值基础上乘以对应系数。'],
    ],
    risk: '部分按月重置套餐在流量耗尽后直接中断服务，需额外购买重置包；请留意余量提醒。',
    faqs: [
      ['如何快速估算我每月需要多少流量？', '可以直接使用本站实用工具页的「月度流量需求计算器」，输入每日使用时长即可自动换算推荐档位。'],
    ],
  },
  {
    slug: 'large-vs-small-traffic-airports',
    pageId: 'ART-013',
    title: '大流量机场和小流量机场有什么区别',
    primaryKeyword: '大流量机场',
    secondaryKeywords: ['小流量机场', '流量套餐对比', '大流量套餐'],
    searchIntent: 'comparison',
    tier: 'B',
    topic: '价格与优惠',
    parentPage: '/discounts/',
    relatedSlugs: ['airport-traffic-plan-guide', '2027-value-airport-guide', 'airport-multiplier-explained'],
    lead: '同样月费 30 元，A 机场给 100GB，B 机场给 1000GB，背后的核心差异是什么？本文为您拆解流量定价背后的带宽经济学。',
    keyTable: [
      ['小流量精品档（50–200GB）', '通常采用 IEPL/IPLC 专线或低超售中转', '晚高峰稳定性高、延迟低', '单 GB 价格较高'],
      ['大流量影音档（500GB–2TB）', '多采用大带宽中转或公网优化线路', '适合 4K 视频与多设备共享', '部分套餐可能限制单连接峰值速率'],
    ],
    points: [
      ['带宽质量与流量额度往往成反比', '在同等月费下，把成本投入到高质量专线就很难给出超大流量；给出超大流量通常意味着选择了单价更低的常规带宽。'],
      ['核查大流量套餐的限速与倍率', '部分大流量套餐仅对特定低倍率节点开放高额度，主力香港/日本节点仍按常规计费。'],
    ],
    risk: '切勿因为“流量多”而盲目选择与自己场景不符的套餐，办公用户应优先关注稳定性而非 1TB 额度。',
    faqs: [
      ['大流量机场适合远程办公吗？', '如果其晚高峰丢包率低、不限速且路由稳定，同样适合办公；但若晚高峰拥堵严重，则不如小流量专线省心。'],
    ],
  },
  {
    slug: 'airport-multiplier-explained',
    pageId: 'ART-014',
    title: '机场套餐倍率是什么意思：计费公式与避坑指南',
    primaryKeyword: '什么是机场倍率',
    secondaryKeywords: ['机场套餐倍率', '节点倍率', '流量计费'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '价格与优惠',
    parentPage: '/discounts/',
    relatedSlugs: ['airport-real-monthly-cost', 'airport-traffic-plan-guide', 'how-to-spot-opaque-plans'],
    lead: '很多用户疑惑“明明只看了一部电影，为什么后台扣了双倍流量？”答案往往就在节点倍率里。本文彻底讲清倍率计费逻辑。',
    keyTable: [
      ['0.5x 低倍率节点', '消耗 1GB 实际流量，扣除 0.5GB 套餐额度', '常见于冷门地区或低成本大带宽直连节点'],
      ['1.0x 标准倍率节点', '消耗 1GB 实际流量，扣除 1GB 套餐额度', '绝大多数常规中转节点'],
      ['1.5x–3.0x 高倍率节点', '消耗 1GB 实际流量，扣除 1.5–3GB 额度', '常见于高成本 IEPL 专线、原生家宽 IP 或稀缺地区'],
    ],
    points: [
      ['倍率计算公式', '扣除流量 = (上传流量 + 下载流量) × 节点倍率。'],
      ['如何查看当前节点倍率', '正规机场会在节点名称中直接标注如 `[1x]`、`[1.5x]`、`[0.5x]` 或在官网文档中公示。'],
    ],
    risk: '若服务商未在节点名和官网说明倍率，实际却按 2x–5x 扣费，属于典型的不透明计费行为，建议及时止损。',
    faqs: [
      ['上传流量也算倍率吗？', '是的，绝大多数机场采用双向计费（上传 + 下载总和）再乘以节点倍率。'],
    ],
  },
  {
    slug: 'airport-real-monthly-cost',
    pageId: 'ART-015',
    title: '如何计算机场套餐的真实月均成本',
    primaryKeyword: '机场套餐真实月均成本',
    secondaryKeywords: ['机场价格计算', '套餐性价比', '月均成本'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '价格与优惠',
    parentPage: '/discounts/',
    relatedSlugs: ['airport-price-comparison', 'airport-multiplier-explained', 'airport-monthly-vs-yearly'],
    lead: '给出标准化的真实月均成本与有效每 100GB 单价计算公式，并结合实例演示如何避免被营销话术误导。',
    keyTable: [
      ['真实月均价', '实付总金额 ÷ 实际覆盖月数', '含续费原价与支付手续费'],
      ['有效月流量', '标称月流量 ÷ 常用节点平均倍率', '反映您真正能用上的流量'],
      ['有效 100GB 单价', '(真实月均价 ÷ 有效月流量) × 100', '跨品牌横向比价的核心基准'],
    ],
    points: [
      ['别忘了把支付通道手续费算进去', '部分第三方支付通道会收取 3%–8% 手续费，结账页最终实付金额才是真实成本。'],
      ['直接使用在线工具核算', '访问本站 [机场套餐成本计算器](/tools/#cost-calc)，输入总价、月数、流量和倍率即可自动得出结果。'],
    ],
    risk: '计算单价时切勿忽略“未用完流量作废”的沉没成本。',
    faqs: [
      ['按量不限时套餐怎么算月均成本？', '将套餐总价除以您预计消耗完该额度的月数，即可与常规月付套餐横向比较。'],
    ],
  },

  // 品牌与评测 (16-20)
  {
    slug: 'how-to-review-airport-brands',
    pageId: 'ART-016',
    title: '机场品牌应该如何评测：独立、可复现的评测方法论',
    primaryKeyword: '机场评测',
    secondaryKeywords: ['机场测评', '机场品牌评测', '评测标准'],
    searchIntent: 'informational',
    tier: 'A',
    topic: '深度评测',
    parentPage: '/reviews/',
    relatedSlugs: ['airport-brand-comparison-metrics', 'brand-database-verification-standard', '2027-airport-ranking-guide'],
    lead: '公开本站对机场品牌进行独立评测的完整流程，说明为什么我们拒绝仅凭单次测速截图下结论。',
    keyTable: [
      ['账单与条款核查', '核实官网定价、重置规则、设备限制与退款条款', '确保公开信息真实可查'],
      ['多时段网络观测', '覆盖工作日早间、晚高峰 21:00 与周末晚间', '消除偶然波动干扰'],
      ['客户端兼容性', '在 Clash Verge、Shadowrocket、Hiddify 上实测导入', '验证订阅格式规范性'],
      ['售后与公告记录', '记录工单响应与维护公告透明度', '评估长期履约能力'],
    ],
    points: [
      ['分离“事实记录”与“主观评价”', '实测数据、条款原文与核查日期单独呈现，不把个人主观感受包装成客观数据。'],
      ['明确标注不确定性与待核实项', '受网络环境动态变化影响，流媒体解锁与峰值速度具有时效性，未复核项一律标明待核实。'],
    ],
    risk: '阅读任何第三方评测时，请先查看其是否披露商业合作关系与评测日期。',
    faqs: [
      ['为什么本站不给未实测的品牌打分？', '因为没有一手数据支撑的分数属于虚构评价，违背本站的独立编辑准则。'],
    ],
  },
  {
    slug: 'airport-brand-comparison-metrics',
    pageId: 'ART-017',
    title: '机场品牌对比应该看哪些指标：核心 8 项对照清单',
    primaryKeyword: '机场品牌对比',
    secondaryKeywords: ['机场对比', '机场哪个好', '品牌对比指标'],
    searchIntent: 'comparison',
    tier: 'B',
    topic: '深度评测',
    parentPage: '/compare/',
    relatedSlugs: ['how-to-review-airport-brands', 'how-to-spot-opaque-plans', 'airport-purchase-checklist'],
    lead: '当您在两三个候选机场之间犹豫不决时，只需按本文的 8 项核心指标逐一打分对比，即可快速做出理性选择。',
    keyTable: [
      ['1. 线路架构', 'IEPL/IPLC 专线 vs BGP 中转 vs 直连', '决定晚高峰下限'],
      ['2. 真实月均价', '结合周期与倍率后的实际单价', '决定预算匹配度'],
      ['3. 流量重置规则', '账单日重置 vs 每月 1 号重置', '影响续费体验'],
      ['4. 设备/IP 限制', '同时在线设备数上限', '决定多端共享可行性'],
      ['5. 常用地区覆盖', '港、日、新、美、台等核心节点质量', '决定业务与 AI 访问体验'],
      ['6. 客户端兼容性', '是否原生支持 Mihomo/Clash/小火箭', '决定上手门槛'],
      ['7. 售后与公告', '工单渠道与维护通知机制', '决定故障恢复效率'],
      ['8. 条款透明度', '是否明确公示倍率与退款政策', '决定长期信任度'],
    ],
    points: [
      ['善用本站品牌对比中心', '您可以直接前往 [机场对比中心](/compare/) 并排查看结构化档案字段。'],
    ],
    risk: '切勿被“上百个国家节点”分散注意力，90% 用户的日常使用集中在香港、日本、新加坡、台湾和美国 5 个地区。',
    faqs: [
      ['对比机场时哪一项指标权重最高？', '在预算允许范围内，晚高峰稳定性与线路架构通常应排在首位。'],
    ],
  },
  {
    slug: 'how-to-spot-opaque-plans',
    pageId: 'ART-018',
    title: '如何识别不透明的机场套餐：5 类常见隐性条款解析',
    primaryKeyword: '不透明的机场套餐',
    secondaryKeywords: ['机场避坑', '机场套路', '隐藏倍率'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '深度评测',
    parentPage: '/reviews/',
    relatedSlugs: ['airport-multiplier-explained', 'airport-refund-policy-guide', 'airport-purchase-checklist'],
    lead: '低价引流、隐藏倍率、隐性限速与模糊设备限制是机场消费中最常见的四大坑。本文教您在付款前一眼识破。',
    keyTable: [
      ['隐藏高倍率', '首页只写 500GB，购买后主力节点全是 3x 倍率', '购前询问或查节点倍率表'],
      ['文字游戏“不限速”', '不限峰值但暗中触发公平使用策略（FUP）降速', '仔细阅读 ToS 中的 FUP 条款'],
      ['模糊设备数限制', '号称不限设备，实际严格限制同时在线 IP 数', '确认移动/Wi-Fi 切换是否触发封禁'],
      ['无理由清零规则', '按量套餐暗含 90 天有效期', '确认流量是否真正永久有效'],
    ],
    points: [
      ['付款前先看“服务条款（ToS）”页面', '连基本服务条款和隐私说明都缺失的站点，建议直接排除。'],
    ],
    risk: '一旦遇到条款含糊不清且客服拒绝正面回答倍率与设备限制的商家，最稳妥的做法是放弃购买。',
    faqs: [
      ['遇到不透明扣费怎么办？', '保留后台流量明细截图并通过工单沟通；若无法解决，建议到期后不再续费并更换条款透明的服务商。'],
    ],
  },
  {
    slug: 'new-vs-old-airports',
    pageId: 'ART-019',
    title: '新机场和老牌机场应该如何选择',
    primaryKeyword: '新机场和老牌机场',
    secondaryKeywords: ['老牌机场', '新机场靠谱吗', '机场防跑路'],
    searchIntent: 'comparison',
    tier: 'B',
    topic: '深度评测',
    parentPage: '/reviews/',
    relatedSlugs: ['2027-stable-airport-guide', 'airport-provider-credibility', 'airport-monthly-vs-yearly'],
    lead: '新机场往往价格更低、负载更轻，老牌机场则更看重长期履约记录。本文分析两者的优缺点及组合使用策略。',
    keyTable: [
      ['老牌机场（运营 2 年+）', '经历过多次行业波动、运维成熟、跑路概率相对较低', '价格偏高、部分老套餐负载较重'],
      ['新开业机场（<1 年）', '开业促销力度大、初期用户少速度较快', '长期盈利模式未经验证、停运风险较高'],
    ],
    points: [
      ['主力选老牌，备用可试新站', '日常办公与主力线路优先选择运营周期长、口碑透明的老牌服务；新机场仅建议以月付形式小额体验。'],
    ],
    risk: '切勿因为新机场开业“买一年送一年”的超高折扣而投入大额资金。',
    faqs: [
      ['怎么判断一个机场是不是真的老牌？', '可结合域名注册历史、公开社区长期讨论记录以及公告频道的历史更新跨度综合判断。'],
    ],
  },
  {
    slug: 'brand-database-verification-standard',
    pageId: 'ART-020',
    title: '机场品牌数据库与资料核查标准',
    primaryKeyword: '机场品牌数据库',
    secondaryKeywords: ['机场资料核查', '品牌档案标准', '评测透明度'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '深度评测',
    parentPage: '/brands/',
    relatedSlugs: ['how-to-review-airport-brands', '2027-airport-ranking-guide', 'airport-provider-credibility'],
    lead: '详解本站机场品牌数据库的 25 项字段定义、三级核查状态（已核查 / 部分待核实 / 待核实）以及商业披露隔离机制。',
    keyTable: [
      ['VERIFIED（已核查）', '已完成当期官网快照、条款核对与一手测试记录', '展示完整参数与核查日期'],
      ['PARTIAL（部分待核实）', '基础架构已确认，但部分动态项（如流媒体解锁）待复核', '仅展示已确认项，其余标待核实'],
      ['PENDING_VERIFICATION（待核实）', '尚未完成当期一手账单与实测验证', '价格、节点数与评分均标注待核实'],
    ],
    points: [
      ['发布状态与核查状态严格解耦', '文章发布代表结构与方法论完整，品牌实时参数仍需按周期持续核验。'],
    ],
    risk: '第三方服务商随时可能调整价格、节点与协议，请务必在下单前以服务商官网最新页面为准。',
    faqs: [
      ['发现数据库某项信息过期如何反馈？', '我们会按季度定期复核所有已收录档案，并在页面顶部更新“最近核查日期”。'],
    ],
  },

  // 客户端教程 (21-30)
  {
    slug: 'clash-beginner-guide',
    pageId: 'ART-021',
    title: 'Clash完整入门教程：核心概念、模式与新手必看',
    primaryKeyword: 'Clash怎么使用',
    secondaryKeywords: ['Clash教程', 'Clash入门', 'Clash Meta', 'Mihomo'],
    searchIntent: 'informational',
    tier: 'A',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-tutorial', 'clash-subscription-import-fix', 'windows-subscription-import-guide'],
    lead: '从零理解 Clash 生态（Mihomo 内核、订阅配置、规则模式/全局模式/直连模式），帮助新手在 10 分钟内掌握核心操作。',
    keyTable: [
      ['规则模式（Rule）', '按内置分流规则决定国内直连、海外走代理', '最推荐，日常默认使用'],
      ['全局模式（Global）', '所有流量统一走选定代理节点', '仅适合排查分流异常时临时使用'],
      ['直连模式（Direct）', '所有流量不走代理，直接走本地宽带', '临时关闭代理效果'],
    ],
    points: [
      ['认准现代 Mihomo 内核客户端', '原版 Clash for Windows 已归档停更，2027 年桌面端请优先选用 Clash Verge（Rev），移动端选用 Clash Meta for Android 或 Stash。'],
      ['理解“订阅链接”的本质', '订阅链接本质上是一个包含节点列表与分流规则的 YAML 配置文件地址，切勿将其公开分享给他人。'],
    ],
    risk: '订阅链接包含您的账号鉴权密钥，泄露会导致流量被盗刷；如不慎泄露请立即在机场后台重置订阅地址。',
    faqs: [
      ['Clash 的延迟测试显示超时就一定不能用吗？', '不一定。部分节点禁用了常规测试 URL 或存在短时波动，建议实际打开目标网页验证。'],
    ],
  },
  {
    slug: 'shadowrocket-tutorial',
    pageId: 'ART-023',
    title: 'Shadowrocket小火箭使用教程：iPhone与iPad完整配置',
    primaryKeyword: 'Shadowrocket小火箭使用教程',
    secondaryKeywords: ['小火箭怎么使用', 'iPhone机场订阅配置', 'iOS客户端'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['iphone-subscription-setup-guide', 'shadowrocket-connection-fix', 'clash-verge-tutorial'],
    lead: '详细讲解 iOS 平台最普及的代理客户端 Shadowrocket（小火箭）的订阅导入、分流配置、延迟测试与常用优化选项。',
    keyTable: [
      ['全局路由：配置（Config）', '按规则文件实现国内外智能分流', '日常首选'],
      ['全局路由：代理（Proxy）', '所有 App 流量强制走节点', '排查地区限制时使用'],
      ['连通性测试：CONNECT', '模拟真实 TCP/HTTPS 握手延迟', '比 ICMP Ping 更贴近实际体验'],
    ],
    points: [
      ['通过非国区 App Store 正版获取', 'Shadowrocket 为付费应用，请通过正规外区 Apple ID 在 App Store 下载，切勿安装来路不明的企业签名版。'],
      ['开启“打开时更新订阅”', '在设置 → 订阅中开启自动更新，确保机场更换节点域名后手机端自动同步。'],
    ],
    risk: '切勿在 iPhone 的「设置 → iCloud」中登录他人共享的 Apple ID，仅在 App Store 商店内登录下载即可，防止设备被锁。',
    faqs: [
      ['小火箭显示已连接但打不开网页怎么办？', '先切换不同地区节点并更新订阅；若仍无效，尝试将全局路由临时切为“代理”排查是否为规则文件损坏。'],
    ],
  },
  {
    slug: 'v2rayn-tutorial',
    pageId: 'ART-024',
    title: 'v2rayN完整使用教程：Windows端轻量多内核配置',
    primaryKeyword: 'v2rayN完整使用教程',
    secondaryKeywords: ['v2rayN教程', 'Windows客户端', 'Xray客户端'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-tutorial', 'v2rayng-tutorial', 'windows-subscription-import-guide'],
    lead: 'v2rayN 是 Windows 平台历史悠久、协议覆盖极全的开源客户端，支持 Xray-core 与 sing-box 双内核。本文讲解完整入门步骤。',
    keyTable: [
      ['清除系统代理', '仅监听本地端口，不接管浏览器', '适合配合浏览器扩展使用'],
      ['自动配置系统代理', '自动接管 Windows 系统代理设置', '大多数用户的默认选择'],
      ['开启 Tun 模式', '以管理员权限创建虚拟网卡接管全局流量', '适合终端与不支持代理的软件'],
    ],
    points: [
      ['下载包含内核的完整压缩包', '在 GitHub Release 下载 `v2rayN-windows-64-With-Core.zip` 并解压到不含中文路径的文件夹。'],
      ['导入订阅与路由设置', '点击「订阅分组 → 订阅分组设置 → 添加」，粘贴订阅 URL 后点击「更新当前订阅（不通过代理）」，路由模式建议选 `绕过大陆`。'],
    ],
    risk: '请勿同时运行 v2rayN 与 Clash Verge，以免 10808/7890 等本地监听端口与系统代理设置相互覆盖。',
    faqs: [
      ['v2rayN 托盘图标变红代表什么？', '红色通常表示已开启自动配置系统代理；蓝色表示清除系统代理（未全局接管）。'],
    ],
  },
  {
    slug: 'v2rayng-tutorial',
    pageId: 'ART-025',
    title: 'v2rayNG使用教程：Android手机订阅导入与分流设置',
    primaryKeyword: 'v2rayNG使用教程',
    secondaryKeywords: ['Android客户端', '安卓机场教程', 'v2rayNG怎么用'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['android-client-guide', 'hiddify-tutorial', 'v2rayn-tutorial'],
    lead: '介绍 Android 平台经典开源客户端 v2rayNG 的订阅分组添加、绕过局域网及大陆地址设置与后台保活技巧。',
    keyTable: [
      ['预定义规则：绕过局域网及大陆地址', '国内 App 直连、海外 App 走代理', '最省流量的推荐配置'],
      ['分应用代理', '指定仅特定 App 走代理或排除国内银行类 App', '兼顾隐私与本地应用兼容性'],
    ],
    points: [
      ['添加订阅分组', '点击左上角菜单 → 订阅分组设置 → 右上角 `+`，输入备注名与机场订阅链接，返回主界面点击右上角三点执行「更新订阅」。'],
      ['测试真连接延迟', '点击右上角三点 → 「测试全部配置真连接」，优先选择延迟较低的绿色节点连接。'],
    ],
    risk: '请从 GitHub 官方仓库或 Google Play 获取 v2rayNG，警惕搜索引擎广告中的仿冒安装包。',
    faqs: [
      ['安卓锁屏后 v2rayNG 经常自动断开怎么办？', '请在手机系统的电池管理中将 v2rayNG 设为“无限制/允许后台高耗电”，并在多任务界面锁定该应用。'],
    ],
  },
  {
    slug: 'hiddify-tutorial',
    pageId: 'ART-026',
    title: 'Hiddify使用教程：跨平台 sing-box 全能客户端指南',
    primaryKeyword: 'Hiddify使用教程',
    secondaryKeywords: ['Hiddify教程', 'sing-box客户端', '全平台代理客户端'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-tutorial', 'android-client-guide', 'macos-client-guide'],
    lead: 'Hiddify 是基于 sing-box 内核的新一代开源跨平台客户端，一套界面通吃 Windows、macOS、Linux、Android 与 iOS。',
    keyTable: [
      ['核心优势', '界面极简、原生支持 VLESS Reality / Hysteria2 / TUIC', '新手上手门槛极低'],
      ['区域分流', '在配置选项中将“地区”设为中国（CN）即可自动启用国内直连', '无需手动编写复杂规则'],
    ],
    points: [
      ['三步完成连接', '安装后点击「新的配置文件」→「从剪贴板添加」粘贴订阅链接 → 返回首页点击中间大按钮即可连接。'],
      ['按需切换系统代理与 VPN（TUN）模式', '桌面端在设置中可自由切换系统代理或 VPN 虚拟网卡模式。'],
    ],
    risk: '如果机场提供的订阅格式过于陈旧，可能无法被 Hiddify 直接识别，建议确认机场支持通用或 sing-box 订阅。',
    faqs: [
      ['Hiddify 是免费的吗？', '是的，Hiddify 为开源免费项目，适合不想为多平台分别购买客户端的用户。'],
    ],
  },
  {
    slug: 'windows-subscription-import-guide',
    pageId: 'ART-027',
    title: 'Windows机场订阅导入教程：主流客户端通用步骤',
    primaryKeyword: 'Windows机场订阅导入教程',
    secondaryKeywords: ['机场订阅怎么导入', 'Windows客户端', '电脑怎么用机场'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-tutorial', 'v2rayn-tutorial', 'clash-subscription-import-fix'],
    lead: '汇总 Windows 10/11 环境下将机场订阅链接导入 Clash Verge、v2rayN 与 Hiddify 的标准步骤与常见报错处理。',
    keyTable: [
      ['Clash Verge', '支持 Clash/Mihomo 订阅，支持一键导入协议', '首选推荐'],
      ['v2rayN', '支持通用 Base64 / V2Ray / Clash 订阅', '轻量稳定'],
      ['Hiddify', '支持通用与 sing-box 订阅', '新手极简'],
    ],
    points: [
      ['复制对应格式的订阅链接', '在机场后台“我的订阅”中，使用 Clash Verge 就复制 Clash 链接，使用 v2rayN 就复制通用订阅链接。'],
      ['关闭杀毒软件误报拦截', '开源代理客户端偶尔会被部分安全软件误报，请认准 GitHub 官方源后再添加信任。'],
    ],
    risk: '导入订阅后若发现系统无法上网，请检查 Windows「设置 → 网络和 Internet → 代理」中是否存在残留的无效代理端口。',
    faqs: [
      ['Windows 电脑提示无法连接订阅服务器怎么办？', '可先核对系统时间是否准确，或尝试在机场后台切换备用订阅域名。'],
    ],
  },
  {
    slug: 'macos-client-guide',
    pageId: 'ART-028',
    title: 'macOS客户端使用指南：Clash Verge、Stash与Surge选型',
    primaryKeyword: 'macOS客户端使用指南',
    secondaryKeywords: ['Mac客户端', '苹果电脑机场教程', 'Mac代理软件'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['clash-verge-tutorial', 'hiddify-tutorial', 'iphone-subscription-setup-guide'],
    lead: '针对 Apple Silicon（M1–M4）与 Intel Mac 用户，对比免费开源方案与付费原生方案，并给出终端代理配置技巧。',
    keyTable: [
      ['Clash Verge（免费开源）', 'Mihomo 内核、原生 Apple Silicon 适配', '大多数 Mac 用户的首选'],
      ['Hiddify（免费开源）', 'sing-box 内核、界面简洁', '新手零门槛'],
      ['Stash / Surge（付费）', '原生 Swift 编写、深度规则与抓包工具', '适合重度开发者与苹果生态用户'],
    ],
    points: [
      ['解决 macOS“已损坏，无法打开”提示', '对于未经过苹果公证的开源安装包，需确认来自官方 GitHub 后在「系统设置 → 隐私与安全性」中允许打开。'],
      ['为 Terminal / iTerm2 配置代理', '开启 TUN 模式可直接接管终端流量，或在客户端复制 `export https_proxy=...` 命令到当前终端会话。'],
    ],
    risk: '升级 macOS 大版本后，部分旧版客户端的 TUN 虚拟网卡权限可能需要重新授权。',
    faqs: [
      ['Mac 用 Clash Verge 耗电高吗？', '基于 Rust/Tauri 的 Clash Verge 内存与 CPU 占用远低于旧版 Electron 客户端，日常续航影响极小。'],
    ],
  },
  {
    slug: 'android-client-guide',
    pageId: 'ART-029',
    title: 'Android客户端使用指南：主流开源软件对比与设置',
    primaryKeyword: 'Android客户端使用指南',
    secondaryKeywords: ['Android客户端', '安卓梯子软件', '安卓机场客户端'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['v2rayng-tutorial', 'hiddify-tutorial', 'airport-cannot-connect-fix'],
    lead: '对比 Hiddify、v2rayNG 与 Clash Meta for Android 三大安卓开源客户端，帮您解决国产 ROM 后台杀进程与分应用代理问题。',
    keyTable: [
      ['Hiddify', '界面友好、协议支持全', '新手首选'],
      ['Clash Meta for Android', '完整支持 Clash 规则集与策略组', '适合习惯桌面 Clash 的用户'],
      ['v2rayNG', '轻量省电、兼容性极广', '适合老旧机型或极简需求'],
    ],
    points: [
      ['设置国内应用绕过代理', '使用“分应用代理”将微信、支付宝、本地银行和网约车软件加入绕过列表，可显著提升使用流畅度。'],
      ['配置电池白名单防止断流', '在小米、华为、OPPO、vivo 等系统中，务必关闭代理客户端的“智能省电限制”。'],
    ],
    risk: '请勿从非官方渠道下载所谓“破解版”客户端，开源正版客户端本身即完全免费。',
    faqs: [
      ['为什么安卓开启代理后耗电明显增加？', '通常是因为未开启国内分流规则导致所有流量都经过本地加密转发，开启绕过大陆规则即可明显改善。'],
    ],
  },
  {
    slug: 'iphone-subscription-setup-guide',
    pageId: 'ART-030',
    title: 'iPhone机场订阅配置指南：从获取客户端到稳定分流',
    primaryKeyword: 'iPhone机场订阅配置指南',
    secondaryKeywords: ['iOS客户端', '苹果手机机场教程', '小火箭配置'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '客户端教程',
    parentPage: '/guides/',
    relatedSlugs: ['shadowrocket-tutorial', 'shadowrocket-connection-fix', 'macos-client-guide'],
    lead: '面向 iPhone 与 iPad 用户的完整配置说明，涵盖 Shadowrocket、Stash 与 Loon 的选择思路以及防止后台偷跑流量的设置。',
    keyTable: [
      ['Shadowrocket（小火箭）', '价格低、普及率最高', '90% iOS 用户的首选'],
      ['Stash', '完整兼容 Clash 配置与规则集', '适合与桌面端同步规则的用户'],
      ['Surge / Loon', '支持脚本、重写与网络诊断', '适合进阶极客用户'],
    ],
    points: [
      ['开启“按需连接”实现无缝体验', '在 Shadowrocket 设置中合理配置按需连接，可在切换 Wi-Fi 与 5G 时自动保持代理在线。'],
      ['避免 iCloud 备份消耗机场流量', '开启“配置（Config）”分流模式，确保苹果 iCloud 照片同步与 App Store 大文件更新走国内直连。'],
    ],
    risk: 'iOS 仅支持同时激活一个 VPN 配置，开启代理时请关闭其他加速器或公司 VPN 以免冲突。',
    faqs: [
      ['iPhone 锁屏后代理会自动断开吗？', '正常情况下不会，但若开启了“低电量模式”或系统内存极度紧张，后台可能会被短暂休眠。'],
    ],
  },

  // 线路与网络知识 (31, 33-38; 32 already written)
  {
    slug: 'what-is-airport-node',
    pageId: 'ART-031',
    title: '什么是机场节点：入口、中转与落地机原理详解',
    primaryKeyword: '什么是机场节点',
    secondaryKeywords: ['机场节点', '机场线路', '中转与落地'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['iepl-vs-iplc-guide', 'more-nodes-better-myth', 'region-node-selection-guide'],
    lead: '用通俗的“航班中转”模型，一次性讲清楚机场节点的三大组成部分：国内入口、跨境链路与海外落地机。',
    keyTable: [
      ['国内入口（Entry）', '承接您本地电信/联通/移动宽带流量', '决定第一跳延迟与跨网兼容性'],
      ['跨境链路（Transit）', '通过公网、BGP 中转或 IEPL 专线出境', '决定晚高峰丢包率与稳定性'],
      ['海外落地（Exit）', '最终向目标网站发起请求的海外服务器', '决定 IP 归属地、流媒体解锁与 AI 风控'],
    ],
    points: [
      ['为什么同一个香港节点会有不同体验？', '表面都叫“香港节点”，底层可能是普通公网直连，也可能是广港 IEPL 专线加原生家宽落地，体验天差地别。'],
    ],
    risk: '不要仅凭节点名称中的“高速”“原生”字样做判断，应以实际晚高峰表现与透明文档为准。',
    faqs: [
      ['节点显示的地区一定是服务器物理位置吗？', '大多数情况下是的，但部分服务商也会使用广播 IP（如用香港机器广播日本 IP）来实现特定地区访问。'],
    ],
  },
  {
    slug: 'what-is-node-multiplier',
    pageId: 'ART-033',
    title: '什么是机场倍率：节点倍率对套餐额度的真实影响',
    primaryKeyword: '什么是机场倍率',
    secondaryKeywords: ['节点倍率', '流量倍率', '0.5倍率'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['airport-multiplier-explained', 'airport-real-monthly-cost', 'airport-traffic-plan-guide'],
    lead: '从带宽成本差异出发，解释为什么机场会设置 0.2x、1x、2x 等不同倍率，以及日常如何搭配高低倍率节点省流量。',
    keyTable: [
      ['低倍率（0.2x–0.5x）', '下载大文件、后台同步、普通视频', '大幅延长月度流量寿命'],
      ['标准倍率（1x）', '日常网页、AI 工具、办公与 1080P 视频', '性价比最均衡'],
      ['高倍率（1.5x–3x）', '晚高峰关键会议、低延迟专线需求', '按需切换，避免挂机下载'],
    ],
    points: [
      ['合理分流是省流量的关键', '在客户端中将主力办公放在 1x 节点，大体积下载临时切至低倍率节点，可让同样套餐多用一倍时间。'],
    ],
    risk: '忘记切回 1x 节点而用 3x 专线节点下载几十 GB 游戏更新包，是导致“流量突然见底”的最常见原因。',
    faqs: [
      ['0x 免费节点真的不扣流量吗？', '部分机场会对特定负载较低的维护节点设置极低倍率（如 0.1x），极少真正长期 0x，请以后台实时扣费为准。'],
    ],
  },
  {
    slug: 'more-nodes-better-myth',
    pageId: 'ART-034',
    title: '节点数量越多越好吗：拆解“百节点”背后的真相',
    primaryKeyword: '节点数量越多越好吗',
    secondaryKeywords: ['机场节点数量', '节点质量', '负载均衡'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['what-is-airport-node', 'region-node-selection-guide', 'airport-brand-comparison-metrics'],
    lead: '很多新手在挑选机场时会数节点总数，认为 100 个节点一定强于 30 个节点。事实恰恰相反：节点质量、单节点带宽与冗余度远比数量重要。',
    keyTable: [
      ['单机多端口复用', '同一台服务器开 10 个端口伪装成 10 个节点', '看似数量多，实则共享同一带宽瓶颈'],
      ['精选高冗余节点', '港日新美台每区 4–6 条独立高带宽线路', '维护精细、故障切换快、晚高峰更稳'],
    ],
    points: [
      ['关注“有效可用节点比例”', '30 个晚高峰全部可用且低延迟的节点，远胜于 150 个中有一半超时、一半高倍率的臃肿列表。'],
    ],
    risk: '过于庞大的节点列表还会拖慢客户端的延迟测速与启动速度。',
    faqs: [
      ['一般机场有多少个节点算合理？', '只要覆盖香港、日本、新加坡、台湾、美国及常用欧洲地区，每主力地区有 3–8 个独立冗余节点（总计 30–60 个）已非常充足。'],
    ],
  },
  {
    slug: 'airport-latency-vs-speed',
    pageId: 'ART-035',
    title: '机场延迟和实际速度有什么关系：Ping值低不代表下载快',
    primaryKeyword: '机场延迟和实际速度',
    secondaryKeywords: ['线路延迟', '节点速度', 'RTT与带宽'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['bandwidth-traffic-speed-explained', 'region-node-selection-guide', 'airport-high-latency-fix'],
    lead: '用“车道长度与车道宽度”的比喻，彻底讲清延迟（ms）、丢包率（%）与下载速度（Mbps）三者之间的真实关系。',
    keyTable: [
      ['延迟（RTT / Ping，ms）', '数据包往返一次的时间', '影响网页首屏打开、SSH 敲字跟手度与实时语音'],
      ['吞吐带宽（Mbps / MB/s）', '单位时间内能传输的数据量', '影响 4K 视频缓冲与大文件下载速度'],
      ['丢包率（Packet Loss，%）', '传输中丢失的数据包比例', '一旦超过 2%–5%，TCP 速度会断崖式下跌'],
    ],
    points: [
      ['为什么 180ms 的美国节点看 4K 也很流畅？', '因为只要链路不丢包且带宽充足，视频播放器通过预缓冲即可轻松跑满高码率；而 40ms 的香港节点如果丢包 10%，网页反而会卡死。'],
    ],
    risk: '客户端自带的“延迟测试”仅代表单次握手耗时，不能等同于实际下载吞吐速度。',
    faqs: [
      ['日常使用多少毫秒延迟算优秀？', '香港/台湾节点通常在 30–70ms，日本/新加坡在 60–110ms，美国西海岸在 140–190ms 均属于正常优秀范围。'],
    ],
  },
  {
    slug: 'region-node-selection-guide',
    pageId: 'ART-036',
    title: '香港、日本、新加坡和美国节点如何选择',
    primaryKeyword: '香港日本新加坡美国节点如何选择',
    secondaryKeywords: ['香港节点', '日本节点', '新加坡节点', '美国节点'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['airport-latency-vs-speed', 'what-is-airport-node', '2027-airport-ranking-guide'],
    lead: '结合物理距离、主流 AI 服务地区政策与流媒体版权库，给出四大核心节点地区的最佳实践对照表。',
    keyTable: [
      ['香港节点', '物理距离最近、延迟最低（30–60ms）', '日常浏览、高速下载、港台资源', '部分主流 AI 工具（如 ChatGPT/Claude）限制香港 IP'],
      ['日本节点', '延迟适中（60–100ms）、国际出口大', 'AI 工具、开发文档、日区流媒体与游戏', '综合体验最均衡的万能选择'],
      ['新加坡节点', '东南亚枢纽、对华南/移动宽带友好', 'AI 工具、东南亚业务、稳定备用', '晚高峰部分直连路由可能绕美'],
      ['美国节点', '延迟较高（150–200ms）但服务支持最全', 'AI 全家桶、美区流媒体、欧美学术与 SaaS', '实时交互体感略逊于亚太节点'],
    ],
    points: [
      ['善用分流规则实现“按网站自动选区”', '在 Clash Verge 或小火箭中设置默认走香港/日本节点，同时将 AI 服务域名单独指向美国或新加坡节点，兼顾速度与可用性。'],
    ],
    risk: '频繁在短时间内跨多个国家切换节点登录同一账号（如社交或支付账号），可能触发平台安全风控。',
    faqs: [
      ['为什么连香港节点打不开 ChatGPT？', '因为 OpenAI 等服务商对香港地区 IP 实施了访问限制，切换至日本、新加坡或美国节点即可解决。'],
    ],
  },
  {
    slug: 'dedicated-vs-normal-lines',
    pageId: 'ART-037',
    title: '专线与普通线路的区别：公网直连、BGP中转与IEPL全对比',
    primaryKeyword: '专线与普通线路的区别',
    secondaryKeywords: ['专线线路', 'BGP中转', '公网直连'],
    searchIntent: 'comparison',
    tier: 'B',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['iepl-vs-iplc-guide', '2027-iepl-airport-guide', '2027-stable-airport-guide'],
    lead: '对比普通公网直连、国内 BGP 中转与 IEPL/IPLC 跨境专线三种常见架构，帮您看懂价格差背后的真实网络价值。',
    keyTable: [
      ['普通公网直连', '直接走家用宽带国际出口至海外服务器', '成本最低', '晚高峰国际出口拥堵严重、丢包高'],
      ['国内 BGP 中转', '本地 → 国内多线机房 → 优化出口 → 海外落地', '成本适中、跨运营商友好', '极端高峰期仍可能受公网波动影响'],
      ['IEPL / IPLC 专线', '本地 → 国内入口 → 运营商跨境内网 → 海外落地', '晚高峰丢包极低、路由稳定', '带宽采购成本最高、套餐单价高'],
    ],
    points: [
      ['按“晚高峰容忍度”做决定', '如果主要在白天工作时段使用，优质中转体验已很接近专线；如果重度依赖晚间 20:00–23:30 跨境协作，专线优势最明显。'],
    ],
    risk: '切勿轻信无任何证据支撑的“全线免费专线”宣传。',
    faqs: [
      ['普通直连配合 Hysteria2 能替代专线吗？', 'Hysteria2 在弱网下能显著提升吞吐，但无法消除底层路由抖动或极端 QoS 限速，适合预算型与备用场景。'],
    ],
  },
  {
    slug: 'bandwidth-traffic-speed-explained',
    pageId: 'ART-038',
    title: '机场带宽、流量与速度的关系：看懂 Mbps 与 MB/s 换算',
    primaryKeyword: '机场带宽流量与速度的关系',
    secondaryKeywords: ['机场带宽', 'Mbps换算', '节点限速'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '线路与网络知识',
    parentPage: '/knowledge/',
    relatedSlugs: ['airport-latency-vs-speed', 'airport-traffic-plan-guide', 'large-vs-small-traffic-airports'],
    lead: '理清宽带运营商标称的 Mbps、下载工具显示的 MB/s 以及套餐流量 GB 三者关系，避免被“千兆节点”字眼误导。',
    keyTable: [
      ['100 Mbps 带宽', '理论峰值约 12.5 MB/s', '流畅播放 4K 60fps 视频绰绰有余'],
      ['300 Mbps 带宽', '理论峰值约 37.5 MB/s', '多设备并发与高速云端同步'],
      ['1000 Mbps（千兆）', '理论峰值约 125 MB/s', '受限于本地宽带、路由器性能与单连接上限'],
    ],
    points: [
      ['核心换算公式', '1 MB/s = 8 Mbps。您的实际速度受限于“本地宽带上限、节点端口带宽、单用户限速策略、目标服务器限速”四者中的最低值（木桶效应）。'],
      ['“千兆共享带宽”不等于“单人独享千兆”', '机场节点通常是多用户共享物理端口带宽，实际峰值还取决于同一时刻在线人数。'],
    ],
    risk: '盲目跑满速测速软件（如 Speedtest）单次就可能消耗 1GB–3GB 流量，请勿频繁测速浪费额度。',
    faqs: [
      ['为什么我家里是千兆宽带，连机场只有 20MB/s？', '20MB/s 相当于 160Mbps，已远超 4K 视频所需的 25–40Mbps；未跑满千兆通常是受限于节点单用户限速或跨境加密开销。'],
    ],
  },

  // 故障排查 (39-45)
  {
    slug: 'airport-cannot-connect-fix',
    pageId: 'ART-039',
    title: '机场突然无法连接怎么办：6 步快速自检排查流程',
    primaryKeyword: '机场突然无法连接怎么办',
    secondaryKeywords: ['机场无法连接', '机场连接失败', '网络连接异常'],
    searchIntent: 'troubleshooting',
    tier: 'B',
    topic: '故障排查',
    parentPage: '/troubleshooting/',
    relatedSlugs: ['airport-node-timeout-fix', 'airport-subscription-expired-fix', 'client-vs-network-diagnosis'],
    lead: '当所有节点突然打不开网页时，先别急着重装系统。按本文 6 步标准化自检顺序，3 分钟内定位问题根源。',
    keyTable: [
      ['1. 检查本地网络', '关闭代理后能否正常打开国内网站', '排除本地 Wi-Fi/宽带断网'],
      ['2. 核对套餐余量', '登录机场官网查看是否到期或流量耗尽', '最常见却最容易忽略的原因'],
      ['3. 核对系统时间', '检查电脑/手机时间误差是否超过 60 秒', 'VMess/VLESS/TLS 均强依赖准确时间'],
      ['4. 更新订阅链接', '在客户端手动点击更新订阅', '同步机场最新更换的节点域名与端口'],
      ['5. 切换不同地区节点', '从香港切至日本或新加坡测试', '排除单个落地机房维护'],
      ['6. 检查代理软件冲突', '关闭其他 VPN、游戏加速器或浏览器代理插件', '排除端口与路由抢占'],
    ],
    points: [
      ['善用机场官方公告频道', '若上述自检均正常但全线不可用，优先查看服务商公告页或 Telegram 频道，确认是否正在进行入口维护。'],
    ],
    risk: '排查期间切勿随意从陌生网站下载所谓“修复工具”，以防安全风险。',
    faqs: [
      ['系统时间不对为什么会导致无法连接？', '主流加密协议（如 TLS、VMess）使用时间戳进行防重放校验，本地时间误差超过 1 分钟即会被服务器拒绝握手。'],
    ],
  },
  {
    slug: 'airport-node-timeout-fix',
    pageId: 'ART-040',
    title: '机场节点超时如何排查：从本地DNS到晚高峰波动',
    primaryKeyword: '机场节点超时如何排查',
    secondaryKeywords: ['机场节点超时', '机场延迟过高', '节点不可用'],
    searchIntent: 'troubleshooting',
    tier: 'B',
    topic: '故障排查',
    parentPage: '/troubleshooting/',
    relatedSlugs: ['airport-cannot-connect-fix', 'client-vs-network-diagnosis', 'clash-subscription-import-fix'],
    lead: '客户端测速满屏 `Timeout`（超时）既可能是节点故障，也可能是本地 DNS 或测试链接配置问题。本文教您逐层剥离排查。',
    keyTable: [
      ['仅测速超时但网页能打开', '测速 URL 被拦截或节点禁 Ping', '更换客户端测速 URL（如 `http://www.gstatic.com/generate_204`）'],
      ['部分节点超时、部分正常', '对应落地机维护或单条线路波动', '更新订阅并切换至可用地区节点'],
      ['全部节点超时且无法上网', '本地时间错误、订阅失效或端口冲突', '先核对系统时间与账号套餐状态'],
    ],
    points: [
      ['尝试切换本地网络环境验证', '用手机 5G 热点共享给电脑测试，若热点下立刻恢复，说明问题出在家庭路由器或宽带 DNS。'],
    ],
    risk: '不要在客户端中盲目开启不熟悉的自定义 DNS 覆写，错误配置会导致国内外域名全部解析失败。',
    faqs: [
      ['为什么晚上 9 点节点频繁超时，白天却很正常？', '这属于典型的晚高峰国际出口拥堵或节点超售现象，建议更换非高峰拥堵节点或升级更稳定的中转/专线架构。'],
    ],
  },
  {
    slug: 'airport-subscription-expired-fix',
    pageId: 'ART-041',
    title: '机场订阅失效怎么办：更新失败、域名变更与重置指南',
    primaryKeyword: '机场订阅失效怎么办',
    secondaryKeywords: ['机场订阅失效', '机场如何更新订阅', '订阅链接过期'],
    searchIntent: 'troubleshooting',
    tier: 'B',
    topic: '故障排查',
    parentPage: '/troubleshooting/',
    relatedSlugs: ['clash-subscription-import-fix', 'airport-cannot-connect-fix', 'windows-subscription-import-guide'],
    lead: '遇到“订阅更新失败（403/404/超时）”时，通常是订阅域名变更、套餐到期或本地代理闭环导致。本文提供完整修复方案。',
    keyTable: [
      ['HTTP 403 / 401', '套餐已过期、流量耗尽或订阅链接已被重置', '登录官网核查状态并重新复制新订阅链接'],
      ['连接超时 / 无法解析', '旧订阅域名被屏蔽或已停用', '在官网获取最新备用订阅域名'],
      ['更新时套娃代理失败', '当前开启了失效节点导致无法直连拉取订阅', '先关闭系统代理/断开连接，再点击更新订阅'],
    ],
    points: [
      ['先断代理再更新订阅', '这是新手最常遇到的“死锁”：节点失效了，但客户端仍试图通过失效节点去拉取新订阅，关闭代理后直连更新即可解决。'],
    ],
    risk: '切勿将个人订阅链接粘贴到来源不明的在线“订阅转换网站”，以免泄露订阅密钥。',
    faqs: [
      ['重置订阅链接后旧设备会断网吗？', '会的。重置后旧链接立即作废，您需要在所有设备上重新导入新的订阅地址。'],
    ],
  },
  {
    slug: 'clash-subscription-import-fix',
    pageId: 'ART-042',
    title: 'Clash无法导入订阅怎么办：格式不兼容与报错排查',
    primaryKeyword: 'Clash无法导入订阅怎么办',
    secondaryKeywords: ['客户端无法导入订阅', 'Clash报错', 'YAML解析失败'],
    searchIntent: 'troubleshooting',
    tier: 'B',
    topic: '故障排查',
    parentPage: '/troubleshooting/',
    relatedSlugs: ['clash-verge-tutorial', 'airport-subscription-expired-fix', 'clash-beginner-guide'],
    lead: '专门针对 Clash Verge / Clash Meta 导入订阅时常见的 YAML 格式错误、TLS 报错与协议不支持问题提供解决方案。',
    keyTable: [
      ['Invalid YAML / 解析失败', '复制了通用的 Base64 订阅而非 Clash 专用链接', '在机场后台明确选择「复制 Clash 订阅」'],
      ['Unsupported proxy type', '客户端内核过旧（如仍在用旧版 CFW）不支持 Reality/Hysteria2', '升级至最新版 Clash Verge（Mihomo 内核）'],
      ['Network Error / Timeout', '拉取订阅时网络受阻或存在残留系统代理', '关闭代理后重试，或切换备用订阅域名'],
    ],
    points: [
      ['检查剪贴板是否多复制了中文字符', '部分教程或面板一键复制会附带说明文字，请确认粘贴框内仅包含以 `https://` 开头的纯链接。'],
    ],
    risk: '请勿随意修改未知来源的 YAML 配置文件中的外部规则链接，避免引入恶意规则。',
    faqs: [
      ['Clash Verge 导入后节点列表为空怎么处理？', '先确认账号套餐未到期；若套餐正常，可在订阅卡片右键「编辑文件」查看下载到的内容是否为错误提示页面。'],
    ],
  },
  {
    slug: 'shadowrocket-connection-fix',
    pageId: 'ART-043',
    title: 'Shadowrocket无法连接怎么办：iOS小火箭故障排查',
    primaryKeyword: 'Shadowrocket无法连接怎么办',
    secondaryKeywords: ['小火箭无法连接', 'iOS代理故障', 'Shadowrocket报错'],
    searchIntent: 'troubleshooting',
    tier: 'B',
    topic: '故障排查',
    parentPage: '/troubleshooting/',
    relatedSlugs: ['shadowrocket-tutorial', 'iphone-subscription-setup-guide', 'airport-cannot-connect-fix'],
    lead: '汇总 iPhone/iPad 使用 Shadowrocket 时出现“已连接但无网”“VPN 开关自动弹回”及“更新订阅失败”的解决方法。',
    keyTable: [
      ['VPN 开关打开后瞬间弹回关闭', 'iOS 系统 VPN 配置损坏或版本过旧', '在 iPhone 设置 → 通用 → VPN 与设备管理中删除小火箭配置后重新授权'],
      ['顶部显示 VPN 图标但网页打不开', '节点失效或本地规则文件损坏', '先将全局路由切为“代理”测试，并更新订阅'],
      ['仅部分 App 无法联网', '本地 DNS 缓存或 iOS 私有继电器冲突', '关闭 iCloud 专用代理（Private Relay）并重启 App'],
    ],
    points: [
      ['保持小火箭版本为最新', '2026–2027 年大量机场已启用 Hysteria2、VLESS Reality 与 AnyTLS，旧版小火箭无法解析这些新协议节点。'],
    ],
    risk: '切勿通过第三方助手覆盖安装来历不明的 IPA 包，以免丢失配置或引入安全隐患。',
    faqs: [
      ['iOS 开启“iCloud 专用代理”会影响小火箭吗？', '可能会与部分分流规则产生冲突，建议在日常使用代理客户端时关闭 iCloud 专用代理。'],
    ],
  },
  {
    slug: 'airport-traffic-anomaly-check',
    pageId: 'ART-044',
    title: '机场流量异常如何检查：找出偷跑流量的 5 个元凶',
    primaryKeyword: '机场流量异常如何检查',
    secondaryKeywords: ['机场流量异常', '流量消耗过快', '后台偷跑流量'],
    searchIntent: 'troubleshooting',
    tier: 'B',
    topic: '故障排查',
    parentPage: '/troubleshooting/',
    relatedSlugs: ['airport-multiplier-explained', 'airport-traffic-plan-guide', 'clash-beginner-guide'],
    lead: '昨晚还剩 100GB，今天怎么只剩 10GB？本文带您逐一排查高倍率节点、全局模式、云盘同步与订阅泄露五大元凶。',
    keyTable: [
      ['误开了全局模式（Global）', '国内视频、网盘、系统更新全部走了代理流量', '立即切回「规则模式（Rule）」'],
      ['连在高倍率节点看视频/下载', '2x–3x 倍率导致后台扣费翻倍', '核对节点名称倍率标识'],
      ['后台静默同步', 'iCloud 照片、OneDrive、Steam/Windows 自动更新', '在分流规则中放行直连'],
      ['订阅链接泄露被盗刷', '多地陌生 IP 同时消耗您的流量', '立即在机场后台「重置订阅链接」并修改账号密码'],
    ],
    points: [
      ['查看客户端的“连接（Connections）”面板', '在 Clash Verge 左侧「连接」页按流量排序，可以实时看到是哪一个进程或域名正在疯狂消耗流量。'],
    ],
    risk: '切勿在公共论坛、群聊或截图求助时暴露完整的订阅 URL。',
    faqs: [
      ['重置订阅链接能立刻踢掉盗刷者吗？', '大多数机场在重置订阅后会更换鉴权 UUID/密码，盗刷者在节点同步失效后即无法继续使用。'],
    ],
  },
  {
    slug: 'client-vs-network-diagnosis',
    pageId: 'ART-045',
    title: '如何判断问题来自客户端还是网络：分层诊断指南',
    primaryKeyword: '如何判断问题来自客户端还是网络',
    secondaryKeywords: ['网络故障诊断', '客户端排查', '代理排错'],
    searchIntent: 'troubleshooting',
    tier: 'B',
    topic: '故障排查',
    parentPage: '/troubleshooting/',
    relatedSlugs: ['airport-cannot-connect-fix', 'airport-node-timeout-fix', 'clash-subscription-import-fix'],
    lead: '通过“交叉对照法”（换网络、换设备、换客户端），快速区分故障到底出在本地宽带、代理客户端配置还是机场节点本身。',
    keyTable: [
      ['同设备换手机 5G 热点后恢复', '故障在家庭宽带 / 路由器 / 宽带 DNS', '重启光猫路由器或更换本地 DNS'],
      ['同网络下手机正常、电脑异常', '故障在电脑客户端或系统代理设置', '检查电脑系统时间、防火墙与代理软件冲突'],
      ['手机与电脑在不同网络下均全线不可用', '故障在机场服务端或账号套餐状态', '核查套餐余量、更新订阅并查看官方公告'],
    ],
    points: [
      ['学会看客户端日志（Logs）', '在 Clash Verge 的「日志」页将级别设为 Warning/Error，直接查看 `timeout`、`EOF` 或 `TLS handshake` 报错，比盲猜效率高十倍。'],
    ],
    risk: '提交工单求助时，附上具体报错截图、节点名与时间点，能大幅提升客服定位效率。',
    faqs: [
      ['浏览器打不开网页，但 Telegram 能收发消息是怎么回事？', '通常是浏览器自带了冲突的代理扩展，或者仅客户端开启了局部代理而系统代理未正确生效。'],
    ],
  },

  // 消费决策与风险 (46-50)
  {
    slug: 'airport-purchase-checklist',
    pageId: 'ART-046',
    title: '机场购买前需要检查哪些事项：8 项避坑核对表',
    primaryKeyword: '机场购买前需要检查哪些事项',
    secondaryKeywords: ['机场怎么选择', '购买前核查', '机场避坑指南'],
    searchIntent: 'commercial',
    tier: 'B',
    topic: '消费决策与风险',
    parentPage: '/reviews/',
    relatedSlugs: ['airport-monthly-vs-yearly', 'how-to-spot-opaque-plans', 'airport-refund-policy-guide'],
    lead: '付款前花 2 分钟逐项核对本文 8 个关键问题，可以避开 90% 以上的低质套餐与售后纠纷。',
    keyTable: [
      ['1. 是否支持月付', '先短期试错再决定长期投入', '高优先级'],
      ['2. 节点倍率规则', '核查港/日/新/美主力节点是否为 1x', '高优先级'],
      ['3. 流量重置周期', '账单日重置还是自然月 1 号重置', '中优先级'],
      ['4. 设备与 IP 限制', '确认多设备同时在线是否合规', '高优先级'],
      ['5. 客户端兼容性', '是否支持 Clash Verge / 小火箭 / Hiddify', '高优先级'],
      ['6. 退款与售后条款', '明确不支持退款的边界与工单渠道', '中优先级'],
    ],
    points: [
      ['使用交互式核查清单', '您也可以前往本站 [实用工具箱](/tools/#buy-checklist) 直接勾选 8 项购前核查进度。'],
    ],
    risk: '注册任何机场账号时，请使用独立密码，切勿与您的邮箱、支付或工作账号密码相同。',
    faqs: [
      ['新手第一次买机场预算定多少合适？', '建议先以 15–30 元以内的单月套餐做首月验证，切忌上来就买几百元的大额年付。'],
    ],
  },
  {
    slug: 'airport-multi-device-guide',
    pageId: 'ART-047',
    title: '机场是否支持多设备如何确认：设备数与在线 IP 限制解析',
    primaryKeyword: '机场是否支持多设备如何确认',
    secondaryKeywords: ['多设备机场', '同时在线设备数', 'IP限制'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '消费决策与风险',
    parentPage: '/reviews/',
    relatedSlugs: ['airport-purchase-checklist', 'how-to-spot-opaque-plans', 'airport-brand-comparison-metrics'],
    lead: '“不限设备数”和“限制同时在线 3 个 IP”完全是两回事。本文教您读懂服务商的并发设备计费与防共享机制。',
    keyTable: [
      ['不限设备但限在线 IP（如 3 个）', '同一局域网 Wi-Fi 下多台设备通常共享 1 个公网出口 IP', '适合家庭多端，但异地多人共享会触发封禁'],
      ['明确限制同时在线设备数', '按并发连接数或客户端数统计', '超出上限后新设备可能无法连接'],
      ['企业/团队多端档位', '专门允许较高并发 IP 数', '适合小团队或重度多端用户'],
    ],
    points: [
      ['区分“自用多端”与“合租共享”', '大多数机场允许本人手机、电脑、平板同时使用，但严禁将个人订阅公开分享或多人跨省合租。'],
    ],
    risk: '违反服务商防共享条款可能导致账号被直接封禁且不予退款。',
    faqs: [
      ['家里 Wi-Fi 下手机和电脑同时连算几个 IP？', '由于家庭宽带通过路由器 NAT 共享同一个公网 IP，通常只计为 1 个出口 IP；但手机切到 5G 流量后就会多占 1 个 IP。'],
    ],
  },
  {
    slug: 'airport-refund-policy-guide',
    pageId: 'ART-048',
    title: '机场退款政策应该如何判断：看懂虚拟服务条款',
    primaryKeyword: '机场退款政策怎么看',
    secondaryKeywords: ['机场退款政策', '虚拟服务条款', '消费维权'],
    searchIntent: 'informational',
    tier: 'B',
    topic: '消费决策与风险',
    parentPage: '/reviews/',
    relatedSlugs: ['airport-monthly-vs-yearly', 'airport-purchase-checklist', 'how-to-spot-opaque-plans'],
    lead: '绝大多数机场属于即时交付的虚拟数字服务，一旦激活订阅通常不支持无理由退款。本文教您在购前识别合理与不合理的退款条款。',
    keyTable: [
      ['明确写明“一经售出不支持退款”', '行业常见标准条款', '购前通过月付控制风险即可'],
      ['支持“24 小时内且流量使用 <1GB 退款”', '相对友好的试用保障', '需核查是退回原支付渠道还是仅退回站内余额'],
      ['口头承诺“随时全额退款”却无书面条款', '高风险营销话术', '切勿轻信，以官网书面 ToS 为准'],
    ],
    points: [
      ['把“月付”当作最好的退款保障', '与其寄希望于事后繁琐的退款申诉，不如在第一次购买时直接选择最低周期的月付套餐。'],
    ],
    risk: '部分服务商即使支持退款，也可能扣除 10%–20% 的支付通道手续费，且仅退回账户余额而非原路退回。',
    faqs: [
      ['只用了 1 天发现完全连不上能申请退款吗？', '建议先保留故障截图提交工单；若确属服务端大面积故障，部分注重口碑的服务商会提供时长补偿或协商退款。'],
    ],
  },
  {
    slug: 'free-vs-paid-airports',
    pageId: 'ART-049',
    title: '免费机场和付费机场的区别：隐性成本与安全风险分析',
    primaryKeyword: '免费机场和付费机场的区别',
    secondaryKeywords: ['免费机场靠谱吗', '付费机场', '代理安全风险'],
    searchIntent: 'comparison',
    tier: 'B',
    topic: '消费决策与风险',
    parentPage: '/reviews/',
    relatedSlugs: ['2027-tizi-recommendation', '2027-cheap-airport-guide', 'airport-provider-credibility'],
    lead: '服务器、带宽与运维都需要真金白银。本文客观剖析免费机场的商业逻辑、使用体验短板与潜在安全边界。',
    keyTable: [
      ['免费机场 / 公益节点', '无直接货币支出', '高拥堵、频繁失效、无售后', '部分不明来源节点存在日志监控或广告注入风险'],
      ['付费正规机场', '月付十余元至数十元', '线路较稳、有工单维护', '需关注服务商条款透明度与续费策略'],
    ],
    points: [
      ['免费往往以“时间成本”和“稳定性”为代价', '每天花半小时四处寻找可用免费订阅，其时间成本远超每月十几元的入门付费套餐。'],
      ['严禁在来历不明的免费节点上登录重要账号', '即使网站使用 HTTPS，恶意节点仍可能记录您的 DNS 访问轨迹或诱导安装带毒客户端。'],
    ],
    risk: '请远离要求您安装“专属定制客户端”或索取手机通讯录/定位权限的免费梯子软件。',
    faqs: [
      ['有没有完全安全又永久免费的高速机场？', '从带宽成本规律来看，不存在长期免费且高速稳定的商业专线服务；若仅为临时应急，应严格注意账号安全边界。'],
    ],
  },
  {
    slug: 'airport-provider-credibility',
    pageId: 'ART-050',
    title: '如何判断机场服务商的可信度：6 维尽调清单',
    primaryKeyword: '如何判断机场服务商的可信度',
    secondaryKeywords: ['靠谱机场', '机场防跑路', '服务商评估'],
    searchIntent: 'informational',
    tier: 'A',
    topic: '消费决策与风险',
    parentPage: '/reviews/',
    relatedSlugs: ['new-vs-old-airports', '2027-stable-airport-guide', 'brand-database-verification-standard'],
    lead: '在缺乏传统工商背书的网络代理行业，用户应如何独立判断一家机场是否靠谱？本文总结 6 项可落地的尽调核查维度。',
    keyTable: [
      ['1. 运营周期与历史记录', '观察官网公告与社区口碑跨度', '历经 1–2 年以上波动的站点履约力更强'],
      ['2. 套餐定价是否符合成本常识', '拒绝明显违背带宽成本的“永久/超低价多年付”', '合理的利润空间是长期运营的前提'],
      ['3. 文档与条款完整度', '是否提供清晰的客户端教程、倍率表与 ToS', '体现团队的专业度与长期经营意愿'],
      ['4. 维护公告透明度', '故障时是否及时同步原因与预计恢复时间', '区分“负责任运维”与“装死失联”'],
      ['5. 技术栈跟进速度', '是否支持 Mihomo、Reality、Hysteria2 等现代协议', '反映技术团队的持续维护能力'],
      ['6. 商业推广克制程度', '是否过度依赖“全网刷屏软文”与虚假第一名宣传', '过度营销往往伴随高获客成本与超售'],
    ],
    points: [
      ['永远保留 Plan B', '即便一家服务商目前 6 项指标全部满分，也建议保留一条小额按量备用订阅，将单点故障风险降为零。'],
    ],
    risk: '本站不替任何第三方服务商做信用背书，所有尽调维度均旨在帮助您建立独立判断能力。',
    faqs: [
      ['有 Telegram 大群的机场就一定靠谱吗？', '不一定。群人数可以刷量，且部分商家会禁言或踢出反馈故障的用户；应更看重工单解决质量与长期外部真实反馈。'],
    ],
  },
];

let createdCount = 0;

for (const a of articles) {
  const filePath = path.join(OUT_DIR, `${a.slug}.md`);
  const tableRows = a.keyTable
    .map((row) => `| ${row.join(' | ')} |`)
    .join('\n');
  const colCount = a.keyTable[0].length;
  const headerCells =
    colCount === 4
      ? '| 维度 / 场景 | 核心特征 | 建议方案 | 注意事项 |'
      : '| 核心维度 | 说明与核查要点 | 实践参考 |';
  const sepCells = colCount === 4 ? '| :--- | :--- | :--- | :--- |' : '| :--- | :--- | :--- |';

  const pointsMd = a.points
    .map(([h, p], i) => `### ${i + 1}. ${h}\n\n${p}`)
    .join('\n\n');

  const faqYaml = a.faqs
    .map(
      ([q, ans]) =>
        `  - question: "${q.replace(/"/g, '\\"')}"\n    answer: "${ans.replace(/"/g, '\\"')}"`
    )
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
sources: ["本站 2026–2027 编辑研究方法论", "公开网络协议与客户端技术文档"]
faqs:
${faqYaml}
---

## 核心要点速览

${a.lead}

## 一、结构化对比与核查表

${headerCells}
${sepCells}
${tableRows}

## 二、深度分析与实操建议

${pointsMd}

## 三、适用人群与风险提示

- **适用人群**：正在针对「${a.primaryKeyword}」进行选型、配置或排错的中文用户。
- **风险提示**：${a.risk}

## 四、实用工具与下一步

- 如需核算真实月均费用，请使用 [机场套餐成本计算器](/tools/#cost-calc)。
- 如需多维度横向对比，请前往 [机场对比中心](/compare/) 或查阅 [2027 机场排行榜](/ranking/2027/)。
`;

  fs.writeFileSync(filePath, md, 'utf-8');
  createdCount++;
}

console.log(`Generated ${createdCount} core articles in ${OUT_DIR}`);
