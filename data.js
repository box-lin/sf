// 旧金山湾区 4天3晚冬日漫游数据（2026.12.17 - 12.20）
// 如需微调行程、航班或餐厅，直接修改此文件即可生效。

window.TRIP_DATA = {
  tripStart: '2026-12-17',
  tripEnd: '2026-12-20',

  days: [
    {
      id: 'd0',
      shortLabel: 'D0 周四晚',
      dateTag: 'DAY 0 · 12/17 (周四)',
      title: '深夜抵达湾区 · 回 San Jose 休息',
      weather: '🌙 晴朗微凉 7–15°C',
      color: '#5E6B73',
      summary: '23:00 落地直接回 San Jose 休息养精蓄锐，周五不早起！',
      callout: '✈️ 机场提示：SJC 圣何塞机场离家仅 10–15 分钟，接机超轻松！',
      stops: [
        {
          id: 'd0-arrive',
          time: '23:00',
          badge: '深夜抵达',
          badgeType: 'fixed',
          title: '抵达旧金山湾区 → 回 San Jose',
          en: 'Arrival · San Jose, CA',
          desc: '晚上 11 点落地后直接回 San Jose 休息。全程以 San Jose 为大本营，三天分别向西北（硅谷）、正北（旧金山）、正南（Santa Cruz 海边）发散，每天单向顺路不折返，周六晚上看王力宏演唱会就在家门口！',
          highlights: [
            '周四晚好好休息，周五上午 09:45 再从容出发，拒绝特种兵早起',
            '顺手确认一下周五进 Google 需要的 Photo ID（护照/驾照）随身带好'
          ],
          address: 'San Jose, CA',
          mapQuery: 'Downtown San Jose, CA'
        },
        {
          id: 'd0-supper',
          time: '23:30',
          badge: '深夜补给 · 选去',
          badgeType: 'optional',
          title: '落地仪式感：In-N-Out 深夜汉堡',
          en: 'In-N-Out Burger (Open until 1:00 AM)',
          desc: '如果下飞机肚子饿了，来加州的第一顿当然是西雅图吃不到的 In-N-Out！紧邻 SJC 机场的分店周四开到凌晨 1:00。',
          highlights: [
            '隐藏菜单必点：Double-Double Animal Style + Animal Style Fries（焦糖洋葱+秘制酱）',
            '偏爱墨西哥风味也可去 San Jose 传奇宵夜 La Victoria Taqueria（招牌橘色辣酱 Orange Sauce）'
          ],
          address: '550 Newhall Dr, San Jose, CA 95110',
          mapQuery: 'In-N-Out Burger 550 Newhall Dr San Jose CA'
        }
      ]
    },
    {
      id: 'd1',
      shortLabel: 'D1 周五',
      dateTag: 'DAY 1 · 12/18 (周五)',
      title: '硅谷科技单向环线 · 苹果 → Google 午餐 → 斯坦福',
      weather: '🌤️ 多云偶小雨 7–17°C',
      color: '#1F6F78',
      summary: '从 San Jose 一路向西北串联硅谷三大地标（不走回头路！）：上午 Apple Park → 中午固定 Google 园区吃饭 → 下午斯坦福金色斜阳漫步 + Palo Alto 咖啡 → 走 I-280 顺路回南湾吃大餐逛圣诞灯海。',
      callout: '🛣️ 动线亮点：因为周日专门去更惬意的 Santa Cruz 看海，周五不用翻山赶 16:50 日落，避开晚高峰又能慢慢逛透苹果、Google 和斯坦福！',
      stops: [
        {
          id: 'd1-apple',
          transit: '🚗 09:45 从 San Jose 出发向西北开，约 15 分钟直达 Cupertino',
          time: '10:00 — 11:25',
          badge: '顺路第一站 · 限定周边',
          title: 'Apple Park 访客中心（苹果宇宙飞船）',
          en: 'Apple Park Visitor Center (Fri 10:00–19:00)',
          desc: '正好在 San Jose 去 Google 的正顺路上！周五 10:00 开门人少清静，登二楼全透明露天阳台远眺苹果“环形飞碟”总部，用 iPad 玩 3D AR 园区沙盘。',
          highlights: [
            '二楼露台 & Caffè Macs：点杯苹果园区特调咖啡，吹风晒太阳看宇宙飞船',
            '硅谷限定伴手礼：一楼商店卖全球仅此一处才有的 Apple Park 限定款 T 恤、帆布袋与保温杯，顺手给西雅图带纪念品超赞！'
          ],
          address: '10600 N Tantau Ave, Cupertino, CA 95014',
          mapQuery: 'Apple Park Visitor Center, Cupertino, CA',
          mapPin: { x: 204, y: 312, label: 'Apple Park', day: 'd1', color: '#1F6F78', order: 1, labelAnchor: 'end', labelDx: -14, labelDy: 4 }
        },
        {
          id: 'd1-google',
          transit: '🚗 继续向西北开约 12 分钟（直达 Mountain View）',
          time: '11:45 — 14:15',
          badge: '★ 固定行程 · 中午干饭',
          badgeType: 'fixed',
          variant: 'google',
          title: 'Google 园区午餐 & 深度打卡',
          en: 'Googleplex & Google Visitor Experience · Mountain View',
          desc: '周五核心重头戏！和东道主一起体验传说中的 Google 食堂，饭后在硅谷最色彩缤纷的园区里散步消食、打卡拍照。',
          highlights: [
            '园区打卡：经典 Googleplex 园区、彩虹色 Android 雕像草坪、骑一下标志性彩色 Gbike',
            '新地标推荐：建筑感拉满的 Bay View「龙鳞屋顶」新园区 & Google Visitor Experience（内有对外开放的 Google Store 限定周边、网红咖啡厅与艺术展区）'
          ],
          tip: '🪪 访客必看：请务必携带有效 Photo ID（驾照或护照），进入食堂与办公楼需由 Google 员工提前登记并佩戴访客 Badge。',
          address: '2000 N Shoreline Blvd / 1600 Amphitheatre Pkwy, Mountain View, CA 94043',
          mapQuery: 'Google Visitor Experience, Mountain View, CA',
          mapPin: { x: 198, y: 274, label: 'Google 园区', day: 'd1', color: '#1F6F78', order: 2, labelAnchor: 'start', labelDx: 15, labelDy: 4 }
        },
        {
          id: 'd1-stanford',
          transit: '🚗 继续向西北开约 12 分钟（零折返！）',
          time: '14:30 — 16:30',
          badge: '冬日金色斜阳 · 最出片',
          title: '斯坦福大学漫步 & Palo Alto 咖啡歇脚',
          en: 'Stanford University & University Ave (Philz Coffee)',
          desc: '12 月下午 2:30–4:30 正是斯坦福砂岩拱廊最温柔的金色光影时刻！逛完顺路 5 分钟到 Palo Alto 主街 University Ave 喝杯湾区发源地 Philz Coffee，顺便错开 17:00 南向晚高峰。',
          highlights: [
            '斯坦福必拍：Palm Drive 棕榈大道 → The Oval 草坪 → Main Quad 砂岩拱廊 → Memorial Church 纪念教堂 → Cantor Arts Center 罗丹雕塑园（免费看《思想者》与《地狱之门》）',
            '湾区灵魂下午茶：逛完 5 分钟到 University Ave 喝一杯 Philz Coffee 冰 Mint Mojito（薄荷莫吉托拿铁，选 medium sweet & creamy）或 Blue Bottle，顺便逛逛街区小店',
            '停车建议：斯坦福停 Oval 访客车位或 Roth Way Garage，ParkMobile 扫码缴费超方便'
          ],
          address: '450 Jane Stanford Way, Stanford / University Ave, Palo Alto, CA',
          mapQuery: 'Stanford University Main Quad, Stanford, CA',
          mapPin: { x: 176, y: 238, label: '斯坦福大学', day: 'd1', color: '#1F6F78', order: 3, labelAnchor: 'start', labelDx: 15, labelDy: 4 }
        },
        {
          id: 'd1-dinner',
          transit: '🚗 走 I-280 南下返回南湾约 25–30 分钟（闭环回家！）',
          time: '18:00 — 20:30',
          badge: '南湾美食 + 圣诞夜景',
          title: '南湾亚洲美食大餐 & Santana Row 圣诞夜逛',
          en: 'South Bay Asian Feast & Santana Row Holiday Lights',
          desc: '西雅图朋友来南湾必须吃一顿正宗亚洲大餐！Cupertino / San Jose 一带中餐、日料、烤串卷出天际，饭后顺路在 Santana Row 欧式步行街看圣诞树与暖黄灯海，散步消化再回家。',
          highlights: [
            '正餐推荐：口碑炸裂的日式居酒屋烤串（Dan Izakaya）、精致粤菜/川湘菜或海底捞/小火锅（详见「美食」页）',
            '饭后散步：Santana Row 12 月中旬圣诞树与满街串灯氛围感满分，顺路来一球 Salt & Straw 圣诞限定手工冰淇淋'
          ],
          address: '377 Santana Row, San Jose, CA 95128',
          mapQuery: 'Santana Row, San Jose, CA',
          mapPin: { x: 226, y: 350, label: 'Santana Row', day: 'd1', color: '#1F6F78', order: 4, labelAnchor: 'end', labelDx: -14, labelDy: 4 }
        }
      ]
    },
    {
      id: 'd2',
      shortLabel: 'D2 周六',
      dateTag: 'DAY 2 · 12/19 (周六)',
      title: '旧金山轻装精华游 · 晚间王力宏演唱会！',
      weather: '☀️ 多云间晴 8–18°C',
      color: '#C84B31',
      summary: '10:00 从 San Jose 空车轻装出发，旧金山精华玩足 5 小时（省去堵车排队的九曲花街，节奏超舒服！）→ 16:00 准时回 San Jose → 吃晚饭步行去 SAP Center 听王力宏！',
      callout: '🛡️ 本地人铁律：① 行李留 San Jose 空车进 SF，车内绝不放任何包/购物袋防砸车；② 16:00 务必启程返南湾，从容吃晚饭+安检入场，绝不赶场！',
      stops: [
        {
          id: 'd2-ggb',
          transit: '🚗 10:00 从 San Jose 走 I-280 → 19th Ave 直插西北海滨，约 55–60 分钟',
          time: '11:00 — 12:15',
          badge: '旧金山名片 · 顺路首站',
          title: '金门大桥 & 艺术宫',
          en: 'Golden Gate Bridge & Palace of Fine Arts',
          desc: '上午 10 点睡饱从容出发，走 I-280 最美高速直接避开市中心堵车，直奔西北角海滨！先拿下标志性「国际橙」金门大桥，再花 5 分钟挪步湖畔罗马风艺术宫拍大片。',
          highlights: [
            '免过桥费最省时机位：南岸 Crissy Field 海滩步道 / Golden Gate Overlook，平视整座红桥超震撼，不用排队过桥',
            '想看俯瞰全景：也可过桥上北岸 Battery Spencer（注意回程南向自动收 FasTrak 过桥费约 $9–$10，且周六中午山顶车位稍紧张）',
            '艺术宫（Palace of Fine Arts）：距金门大桥仅 5 分钟车程，罗马穹顶倒映湖面 + 天鹅，正午前后光线超通透，逛 25 分钟刚刚好'
          ],
          address: 'Crissy Field & 3601 Lyon St, San Francisco, CA',
          mapQuery: 'Palace of Fine Arts, San Francisco, CA',
          mapPin: { x: 112, y: 70, label: '金门大桥/艺术宫', day: 'd2', color: '#C84B31', order: 1, labelAnchor: 'end', labelDx: -14, labelDy: 4 }
        },
        {
          id: 'd2-wharf',
          transit: '🚗 沿 Marina Blvd 海滨大道向东开，约 12–15 分钟',
          time: '12:30 — 14:15',
          badge: '海滨午餐 · 双路线可选',
          title: '渡轮大厦周六市集 / 渔人码头午餐',
          en: 'Ferry Building Farmers Market or Fisherman\'s Wharf (Pier 39)',
          desc: '正好卡在最舒服的午饭点！本地吃货首选周六限定的渡轮大厦农夫市集；如果朋友第一次来 SF 想看海狮，选渔人码头同样顺路。',
          highlights: [
            '路线 A（强烈推荐 · 本地吃货最爱）：Ferry Building 渡轮大厦，室外周六农夫市集开到 14:00，室内美食大厅全天营业——现开 Hog Island 生蚝 + Gott\'s 汉堡 + Blue Bottle 咖啡，坐海湾大桥边吃超惬意',
            '路线 B（经典游客打卡）：Pier 39 看晒太阳的海狮群 → Boudin 喝热乎乎酸面包碗蛤蜊浓汤 → Ghirardelli 广场吃热巧克力圣代'
          ],
          tip: '🅿️ 停车建议：优先停 Embarcadero Center Garage 或 Pier 39 Garage 等有安保的室内车库，不要把任何物品留在车内可见处。',
          address: '1 Ferry Building / Pier 39, San Francisco, CA',
          mapQuery: 'Ferry Building, San Francisco, CA',
          mapPin: { x: 152, y: 84, label: '渡轮大厦/码头', day: 'd2', color: '#C84B31', order: 2, labelAnchor: 'start', labelDx: 15, labelDy: 3 }
        },
        {
          id: 'd2-city',
          transit: '🚗 往西南顺路开约 10–15 分钟（直通回程 I-280 方向）',
          time: '14:30 — 15:55',
          badge: '轻松收官 · 顺路上高速',
          title: '六姐妹彩绘屋 & 双子峰全景（或联合广场圣诞树）',
          en: 'Painted Ladies & Twin Peaks · or Union Square Holiday Tree',
          desc: '跳过拥堵排队的九曲花街，把下午最美的 1.5 小时留给不绕路的经典收官——逛完顺着西南方向直接接上 I-280 回 San Jose，丝滑不走回头路！',
          highlights: [
            '风景顺路线（最推荐）：Alamo Square「Painted Ladies 六姐妹彩绘屋」草坪拍明信片天际线（25 分钟）→ 开车 12 分钟上 Twin Peaks 双子峰，下午三点半斜阳 360° 俯瞰旧金山全景，下山 5 分钟直上 I-280 回家！',
            '圣诞城市线（备选）：离渡轮大厦 8 分钟去 Union Square 联合广场打卡 Macy\'s 巨型圣诞树与露天滑冰场，顺路看 Powell St 叮当车（停 Sutter-Stockton Garage）'
          ],
          tip: '⏰ 硬性闹钟：16:00 准时上 I-280 返回 San Jose，留足时间回家放东西、换轻便小包再去吃演前晚餐！',
          address: 'Alamo Square & Twin Peaks Blvd / 333 Post St, San Francisco, CA',
          mapQuery: 'Painted Ladies, Alamo Square, San Francisco, CA',
          mapPin: { x: 126, y: 114, label: '六姐妹/双子峰', day: 'd2', color: '#C84B31', order: 3, labelAnchor: 'end', labelDx: -14, labelDy: 4 }
        },
        {
          id: 'd2-presdinner',
          transit: '🚗 16:00 准时走 I-280 返回 San Jose（约 55–65 分钟），回家休整换小包',
          time: '17:45 — 18:50',
          badge: '演唱会最佳拍档',
          title: 'San Pedro Square Market 演前晚餐',
          en: 'San Pedro Square Market · 8-Min Walk to SAP Center',
          desc: '约 17:05 回到 San Jose 放东西换轻装，17:45 到距 SAP Center 步行仅 8–10 分钟的美食市集吃晚饭！拉面/披萨/Taco 随吃随走，完美避开场馆门口大堵车。',
          highlights: [
            '超省心停车秘籍：停在 Market & San Pedro Square Garage，看完演唱会走回来取车，比停在 SAP Center 门口少堵 20–30 分钟！',
            '市集周六营业至午夜 00:00，散场后如果想喝一杯或吃夜宵也能无缝续摊'
          ],
          address: '87 N San Pedro St, San Jose, CA 95110',
          mapQuery: 'San Pedro Square Market, San Jose, CA'
        },
        {
          id: 'd2-concert',
          transit: '🚶 步行 8–10 分钟直达场馆',
          time: '19:00 入场 · 20:00 开演',
          badge: '★ 本次旅程最高光',
          badgeType: 'fixed',
          variant: 'concert',
          title: '🎤 王力宏「最好的地方II」世界巡回演唱会',
          en: 'Wang Leehom · The Best Place II World Tour @ SAP Center',
          desc: '全场大合唱的梦幻之夜！就在 San Jose 主场馆 SAP Center，散场回 San Jose 超近超爽，尽情享受！',
          highlights: [
            '时间确认：19:00 开放入场（Doors Open），20:00 正式开演（Showtime），建议 19:15 前抵达安检',
            '电子票准备：提前在手机里把 Ticketmaster / 购票平台的电子票加入 Apple Wallet 或 Google Wallet，防止现场人多没网打不开',
            '包袋安检攻略：SAP Center 不强制透明包，但强烈建议背 5"×9"×2" 以内小包走「免 X 光快速通道」；大包/双肩包（最大 20"×14"×11"）须排 X 光长队；场馆无存包服务！',
            '无现金场馆：场内水吧、小吃、周边仅支持刷卡 / Apple Pay（Cashless）'
          ],
          tip: '🚗 散场打车提示：如果不自驾，散场后往东多走 2 个街区到 Santa Clara St 外围叫 Uber/Lyft，好上车又省溢价！',
          address: '525 W Santa Clara St, San Jose, CA 95113',
          mapQuery: 'SAP Center at San Jose, 525 W Santa Clara St, San Jose, CA',
          mapPin: { x: 274, y: 336, label: 'SAP 演唱会', day: 'd2', color: '#5B3A82', order: 4, labelAnchor: 'start', labelDx: 15, labelDy: 4 }
        }
      ]
    },
    {
      id: 'd3',
      shortLabel: 'D3 周日',
      dateTag: 'DAY 3 · 12/20 (周日)',
      title: '睡到自然醒 · 南线 Santa Cruz 看海 · SJC 返程',
      weather: '⛅ 多云温和 6–16°C',
      color: '#C68B2C',
      summary: '避开圣诞前最后一周日的商场人潮！行李先安心放 San Jose → 吃顿早茶/Brunch → 走 CA-17 红杉山路 35 分钟直下 Capitola 彩色小镇 & Santa Cruz 海岸看 12 月帝王蝶 → 天黑前回 San Jose 拿行李，15 分钟直达 SJC 飞西雅图！',
      callout: '🌅 山路返程提醒：行李全程留 San Jose 空车看海最轻松！建议 16:00 天黑前从海边走 CA-17 返回（白天开山路视野最佳），约 16:40 回到 San Jose 拿行李再去 SJC 丝滑登机。',
      stops: [
        {
          id: 'd3-dimsum',
          time: '10:15 — 11:30',
          badge: '睡到自然醒',
          title: '南湾早茶 / 美式 Brunch（顺路上 CA-17）',
          en: 'The Breakfast Club / Cooking Papa / Koi Palace',
          desc: '前一晚嗨完演唱会，周日睡到 9:30 自然醒！行李直接放家里，在 San Jose 吃一顿超满足的早茶或 Brunch 后直接南下看海。',
          highlights: [
            '最顺路美式 Brunch：The Breakfast Club at Midtown（就在 San Jose 去 CA-17 的顺路上，华夫饼与班尼迪克蛋本地排队王，建议提前 Yelp Waitlist）',
            '港式早茶首选：Cooking Papa 灶王爷（Santa Clara，烧腊点心性价比之王，距 CA-17 仅 10 分钟）或 Koi Palace 鲤鱼门（Milpitas，周日 10:00 开门，需提前 Yelp 取号）'
          ],
          address: '1432 W San Carlos St, San Jose / 2830 Homestead Rd, Santa Clara, CA',
          mapQuery: 'The Breakfast Club at Midtown, San Jose, CA',
          mapPin: { x: 258, y: 302, label: '南湾早茶', day: 'd3', color: '#C68B2C', order: 1, labelAnchor: 'start', labelDx: 15, labelDy: 4 }
        },
        {
          id: 'd3-capitola',
          transit: '🚗 走 CA-17 穿越圣克鲁兹红杉山谷直下海边，约 35–40 分钟',
          time: '12:10 — 13:45',
          badge: '加州版五渔村',
          title: 'Capitola 彩色海滨小镇 & 精品咖啡',
          en: 'Capitola Village · Venetian Beach & Verve Coffee',
          desc: '穿过红杉林豁然开朗见到太平洋！Capitola 拥有一排紧贴沙滩的马卡龙彩色滨海小屋，像极了意大利五渔村，圣诞季温馨又不拥挤，拍照超治愈。',
          highlights: [
            '必拍机位：Capitola Beach 沙滩 & 彩虹色 Venetian Hotel 排屋、全新重修的 Capitola Wharf 海上木栈桥',
            '咖啡 & 甜点：去海边前顺路在 41st Ave 喝一杯发源于 Santa Cruz 的传奇精品咖啡 Verve Coffee Roasters（每日 7:00–18:00），或在 Capitola 老字号 Gayle\'s Bakery 买手工可颂/蛋糕带去沙滩吃'
          ],
          address: 'Capitola Village, 209 Esplanade, Capitola, CA 95010',
          mapQuery: 'Capitola Village, Capitola, CA',
          mapPin: { x: 206, y: 456, label: 'Capitola 彩色小镇', day: 'd3', color: '#C68B2C', order: 2, labelAnchor: 'start', labelDx: 15, labelDy: 4 }
        },
        {
          id: 'd3-santacruz',
          transit: '🚗 沿海岸线往西慢开约 15 分钟',
          time: '14:00 — 15:50',
          badge: '12月限定 · 帝王蝶奇观',
          title: 'Santa Cruz 海崖步道 & Natural Bridges 帝王蝶',
          en: 'West Cliff Drive · Natural Bridges State Beach (+ Shark Fin Cove)',
          desc: '沿着 Santa Cruz 最美海崖公路 West Cliff Drive 看冲浪与灯塔，再到 Natural Bridges 看海蚀天然拱门——12 月正值成千上万只金色帝王蝶来此桉树林越冬的黄金季！',
          highlights: [
            'West Cliff Drive & Steamer Lane：把车停在灯塔旁，沿悬崖步道看太平洋巨浪和冬日冲浪高手',
            '12月独家奇观：Natural Bridges State Beach 帝王蝶保护区（停车 $10，下午阳光温和时蝴蝶最活跃飞舞，海滩上的巨型海蚀拱门也超壮观）',
            '时间充裕彩蛋：如果航班偏晚且意犹未尽，可沿 1 号公路再往北开 12 分钟打卡网红「Shark Fin Cove 鲨鱼鳍海湾」再返程'
          ],
          tip: '🧥 海边午后风微凉，套上防风外套；记得 16:00 左右启程走 CA-17 回 San Jose，趁天亮开山路最轻松！',
          address: '2531 W Cliff Dr, Santa Cruz, CA 95060',
          mapQuery: 'Natural Bridges State Beach, Santa Cruz, CA',
          mapPin: { x: 156, y: 442, label: 'Santa Cruz 海岸', day: 'd3', color: '#C68B2C', order: 3, labelAnchor: 'end', labelDx: -14, labelDy: 4 }
        },
        {
          id: 'd3-fly',
          transit: '🚗 16:00 走 CA-17 回 San Jose 拿行李（约 35–40 分钟）→ 去 SJC 仅 12 分钟',
          time: '17:00 — 晚间',
          badge: 'SJC 平安返程 ✈️',
          badgeType: 'fixed',
          title: '回 San Jose 取行李 → SJC 圣何塞机场飞回西雅图',
          en: 'San Jose Mineta International Airport (SJC) → Seattle (SEA)',
          desc: '结束 4 天 3 晚超充实的硅谷 × 旧金山 × 演唱会 × 太平洋看海之旅！SJC 离家近、安检快，一路顺风，欢迎下次再来玩～',
          highlights: [
            'SJC 圣何塞机场距 San Jose 仅 10–15 分钟，通常起飞前 1.5–2 小时从家出发就非常充裕',
            '回 San Jose 取行李时如还没吃晚饭，可在机场周边顺路解决或在 SJC 航站楼内简单垫肚子'
          ],
          address: '1701 Airport Blvd, San Jose, CA 95110 (SJC)',
          mapQuery: 'San Jose Mineta International Airport, CA'
        }
      ]
    }
  ],

  foods: [
    {
      name: 'The Breakfast Club at Midtown',
      cat: 'brunch',
      area: 'San Jose · 上 CA-17 超顺路',
      hours: '每日 07:00–15:00（周末建议提前 Yelp Waitlist）',
      must: 'Churro Waffles 肉桂华夫饼、Crab Cake Benedict、鲜榨橙汁',
      note: 'San Jose 本地人气最旺的美式 Brunch 之一，吃完直接 3 分钟上 CA-17 南下去 Santa Cruz 看海，路线完美衔接！',
      address: '1432 W San Carlos St, San Jose, CA 95126',
      mapQuery: 'The Breakfast Club at Midtown, San Jose, CA'
    },
    {
      name: 'Cooking Papa 灶王爷',
      cat: 'brunch',
      area: 'Santa Clara · 距 San Jose 10分钟',
      hours: '每日 11:00–21:30',
      must: '明炉烧鸭、脆皮烧肉、干炒牛河、港式奶茶、菠萝油',
      note: '本地人高频回购的港式烧腊茶餐厅，不用像大早茶楼那样排长队，周日出发前吃一顿零踩雷。',
      address: '2830 Homestead Rd, Santa Clara, CA 95051',
      mapQuery: 'Cooking Papa, Santa Clara, CA'
    },
    {
      name: 'Koi Palace 鲤鱼门',
      cat: 'brunch',
      area: 'Milpitas · 南湾',
      hours: '周日 10:00–15:00（早茶强烈建议 Yelp 提前取号）',
      must: '冰烧三层肉、流沙包、鲜虾肠粉、蟹籽烧卖、脆皮烤鸭',
      note: '湾区名声最响的老牌粤式早茶之一，水准极稳，如果特别想吃正宗推车级早茶选这家！',
      address: '768 Barber Ln, Milpitas, CA 95035',
      mapQuery: 'Koi Palace, 768 Barber Ln, Milpitas, CA'
    },
    {
      name: 'San Pedro Square Market',
      cat: 'dinner',
      area: 'Downtown San Jose · 步行去演唱会',
      hours: '周六 11:00–00:00（散场也能吃！）',
      must: '手工窑烤披萨、日式拉面、现炸 Churros、精酿啤酒',
      note: '周六王力宏演唱会前晚餐的最优解！距 SAP Center 走路 8 分钟，吃喝选择多且无需苦等正餐位。',
      address: '87 N San Pedro St, San Jose, CA 95110',
      mapQuery: 'San Pedro Square Market, San Jose, CA'
    },
    {
      name: 'Dan Izakaya 居酒屋',
      cat: 'dinner',
      area: 'San Jose / Cupertino 交界',
      hours: '周二至周日 17:00–22:00',
      must: '炭烤鸡肉串 Yakitori、烤牛舌、海胆刺身、明太子意面',
      note: '南湾口碑极高的地道日式居酒屋，周五逛完硅谷和斯坦福回南湾吃一顿热腾腾烤串超治愈！',
      address: '1306 Saratoga Ave, San Jose, CA 95129',
      mapQuery: 'Dan Izakaya Restaurant, San Jose, CA'
    },
    {
      name: 'Gayle\'s Bakery & Rosticceria',
      cat: 'coast',
      area: 'Capitola · 彩色小镇旁',
      hours: '每日 06:30–19:30',
      must: '手工羊角包、现烤法式咸派、烤鸡三明治、水果塔/甜点蛋糕',
      note: 'Capitola 经营几十年的传奇宝藏烘焙美食店！周日去海边时买点热烤面包和甜点带到沙滩晒太阳吃绝配。',
      address: '504 Bay Ave, Capitola, CA 95010',
      mapQuery: 'Gayle\'s Bakery & Rosticceria, Capitola, CA'
    },
    {
      name: 'Verve Coffee Roasters (41st Ave)',
      cat: 'coffee',
      area: 'Santa Cruz / Capitola · 咖啡发源地',
      hours: '每日 07:00–18:00',
      must: 'Honey Lavender Latte、手冲单品豆、Bowl of Soul、招牌咖啡豆伴手礼',
      note: '风靡全美的精品咖啡 Verve 就发源于 Santa Cruz！41st Ave 旗舰店就在 Capitola 开往 Santa Cruz 海岸的必经路上，买包豆子带回西雅图超有格调。',
      address: '816 41st Ave, Santa Cruz, CA 95062',
      mapQuery: 'Verve Coffee Roasters, 816 41st Ave, Santa Cruz, CA'
    },
    {
      name: 'Hog Island Oyster Co. @ 渡轮大厦',
      cat: 'coast',
      area: 'San Francisco · Ferry Building',
      hours: '每日 11:30–20:00（周六早上有农夫市集）',
      must: '加州本地现开生蚝拼盘、烤芝士三明治、蛤蜊浓汤',
      note: '周六在旧金山强烈推荐！坐在海湾大桥景观位吃新鲜 Tomales Bay 生蚝。',
      address: '1 Ferry Building #11A, San Francisco, CA 94111',
      mapQuery: 'Hog Island Oyster Co, Ferry Building, San Francisco, CA'
    },
    {
      name: 'Boudin Bakery 酸面包工坊',
      cat: 'coast',
      area: 'San Francisco · 渔人码头',
      hours: '每日 08:00–20:00',
      must: 'Sourdough 酸面包碗装蛤蜊浓汤、现烤动物造型酸面包',
      note: '旧金山百年老字号，第一次逛渔人码头吹着海风喝一碗热浓汤非常经典。',
      address: '160 Jefferson St, San Francisco, CA 94133',
      mapQuery: 'Boudin Bakery Fisherman\'s Wharf, San Francisco, CA'
    },
    {
      name: 'Philz Coffee',
      cat: 'coffee',
      area: 'Palo Alto · 距斯坦福 5 分钟',
      hours: '每日 06:00–18:00',
      must: 'Iced Mint Mojito（冰薄荷莫吉托拿铁，选 medium sweet & creamy）、Tesora',
      note: '湾区头号招牌咖啡！周五下午逛完斯坦福顺路来一杯手冲现调冰薄荷拿铁，顺便错开南向晚高峰。',
      address: '101 Forest Ave, Palo Alto, CA 94301',
      mapQuery: 'Philz Coffee, 101 Forest Ave, Palo Alto, CA'
    },
    {
      name: 'Salt & Straw 手工冰淇淋',
      cat: 'coffee',
      area: 'Santana Row · San Jose',
      hours: '每日 11:00–23:00',
      must: 'Sea Salt with Caramel Ribbons、Honey Lavender、12月圣诞限定口味',
      note: '可以无限免费试吃新奇口味！周五晚饭后逛 Santana Row 圣诞灯海时来一球超有氛围。',
      address: '378 Santana Row, San Jose, CA 95128',
      mapQuery: 'Salt & Straw Santana Row, San Jose, CA'
    },
    {
      name: 'In-N-Out Burger',
      cat: 'latenight',
      area: 'San Jose · 近 SJC 机场',
      hours: '周日至周四至 01:00 AM · 周五周六至 01:30 AM',
      must: 'Double-Double Animal Style、Animal Style Fries、Neapolitan 奶昔',
      note: '周四晚 11 点落地加州后的完美深夜补给，热乎又平价！',
      address: '550 Newhall Dr, San Jose, CA 95110',
      mapQuery: 'In-N-Out Burger, 550 Newhall Dr, San Jose, CA'
    },
    {
      name: 'La Victoria Taqueria',
      cat: 'latenight',
      area: 'Downtown San Jose',
      hours: '营业至凌晨 02:00–03:00（San Jose 宵夜图腾）',
      must: 'Super Burrito（Carne Asada）+ 灵魂橘色辣酱 Orange Sauce',
      note: '圣何塞大学生与本地夜猫子的精神食堂，那个神秘橘色酱汁巨上头，周四深夜或周六演唱会散场都能吃！',
      address: '140 E San Carlos St, San Jose, CA 95112',
      mapQuery: 'La Victoria Taqueria, 140 E San Carlos St, San Jose, CA'
    }
  ],

  tips: [
    {
      type: 'warning',
      icon: '🚨',
      title: '旧金山市区防砸车红线（Bipping 铁律）',
      items: [
        '<strong>周六空车进城最安全</strong>：把所有行李箱留在 San Jose，绝对不要拉着行李逛旧金山市区。',
        '<strong>车内零可见物</strong>：离开车时，座椅、脚垫、中控台上连充电线、空购物袋、外套都别留，后备箱也不要在停车场当场打开塞贵重包。',
        '<strong>停车首选室内车库</strong>：在旧金山尽量停有管理员/闸机的室内停车楼（如 Embarcadero Center Garage、Sutter-Stockton Garage、Pier 39 Garage），避开偏僻路边。'
      ]
    },
    {
      type: 'concert',
      icon: '🎤',
      title: '王力宏演唱会 @ SAP Center 实战攻略',
      items: [
        '<strong>时间</strong>：2026/12/19（周六）<strong>19:00 入场</strong>，<strong>20:00 正式开演</strong>。地址：525 W Santa Clara St, San Jose。',
        '<strong>包袋尺寸规则</strong>：SAP Center 不强制透明包，但<strong>强烈建议只背 5"×9"×2" 以内的小包/斜挎包</strong>，可走免 X 光快速通道；大包或双肩包（上限 20"×14"×11"）必须走 X 光安检长队，且<strong>场馆没有存包处</strong>！',
        '<strong>门票与支付</strong>：电子票提前存入 Apple/Google Wallet；全场为<strong>无现金场馆（Cashless）</strong>，买水与周边仅收卡/手机支付。',
        '<strong>停车/散场省 30 分钟秘籍</strong>：停在步行 8 分钟的 Market & San Pedro Square Garage，演前吃晚饭、散场直接绕开场馆出口大堵车；若打 Uber，散场往东走 2 个街区再叫车。'
      ]
    },
    {
      type: 'normal',
      icon: '🧥',
      title: '12 月湾区天气 & 穿衣法则',
      items: [
        '<strong>温差大（洋葱穿衣法）</strong>：南湾 San Jose 白天 15–18°C 晒太阳很暖，但日落后掉到 6–8°C；旧金山与 Santa Cruz 海边风大，体感会凉 3–5°C。',
        '<strong>穿搭推荐</strong>：内搭卫衣/针织衫 + 轻羽绒或防风夹克；12 月比西雅图晴很多，但周五有一点点小雨概率，带把折叠伞或带帽防风衣更安心。',
        '<strong>墨镜别忘带</strong>：加州冬日正午太阳低角度刺眼，开车和逛斯坦福、Santa Cruz 海滩都很实用。'
      ]
    },
    {
      type: 'normal',
      icon: '🛣️',
      title: 'San Jose 出发自驾 & SJC 返程贴士',
      items: [
        '<strong>周六北上旧金山首选 I-280</strong>：比 US-101 车少、路况好，沿途水晶湖风光极美，周末单程约 55 分钟。',
        '<strong>金门大桥过桥费</strong>：只在<strong>南向进城方向</strong>自动感应收费（无现金收费亭，约 $9–$10）；只想免费拍金门大桥选南岸 Crissy Field 即可！',
        '<strong>周日 CA-17 山路提醒</strong>：San Jose 往返 Santa Cruz 走 CA-17 仅 35–40 分钟，弯道较多，建议 <strong>16:00 天黑前</strong>启程回 San Jose，视野最舒服。',
        '<strong>SJC 圣何塞机场返程</strong>：行李放 San Jose，看完海顺路回来取行李再去 SJC 仅 <strong>10–15 分钟</strong>，起飞前 1.5–2 小时出发即可。'
      ]
    }
  ],

  checklist: [
    { id: 'chk-id', label: '有效 Photo ID（驾照 / 护照）', hint: '周五进 Google 园区换访客 Badge & 坐飞机必带！' },
    { id: 'chk-ticket', label: '王力宏演唱会电子票存入 Apple / Google Wallet', hint: '提前离线保存，防止 SAP Center 门口信号拥堵' },
    { id: 'chk-bag', label: '一只轻便小包（≤ 5"×9"×2"）', hint: '周六进 SAP Center 走免 X 光极速通道神器' },
    { id: 'chk-jacket', label: '防风外套 / 轻羽绒 + 围巾', hint: '金门大桥、Santa Cruz 海风与晚间回程保暖' },
    { id: 'chk-sunglasses', label: '墨镜 & 舒适好走的运动鞋', hint: '加州冬日阳光充足；斯坦福、旧金山与海崖步道步数较足' },
    { id: 'chk-power', label: '充电宝 + 车载手机支架/充电线', hint: '拍照、录像演唱会、全天导航刚需' },
    { id: 'chk-umbrella', label: '轻便折叠伞（以防周五偶发小雨）', hint: '西雅图选手自带防雨技能，备着更稳妥' },
    { id: 'chk-google', label: '提前确认周五 Google 访客登记信息', hint: '确认和东道主约好的园区大楼与集合时间' }
  ]
};
