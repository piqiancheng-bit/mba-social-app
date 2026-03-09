const usersData = [
    {
        id: 1,
        name: "张明远",
        age: 35,
        title: "智子星源 | 销售总监",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
        school: "中欧国际工商学院",
        program: "EMBA 2023级",
        class: "长青班",
        verified: true,
        verifyCount: 28,
        tags: ["人工智能", "芯片行业", "投资人"],
        aiSummary: "正在寻找华为910系列芯片的央国企客户，擅长模型适配与算子优化，可提供 AI 基础设施解决方案。",
        posts: [
            { text: "刚参加完大湾区AI峰会，华为昇腾910B的生态越来越成熟了，机会很多！有兴趣的同学欢迎交流。", time: "2小时前", likes: 36, comments: 8 },
            { text: "分享一个案例：我们用昇腾310P帮某央企做了大模型推理优化，推理速度提升40%，成本降低60%。国产芯片真的在崛起。", time: "1天前", likes: 52, comments: 15 },
            { text: "今晚羽毛球局，被学弟连扳10个球，体力不如从前了，有没有球友推荐好的体能训练课程？", time: "3天前", likes: 28, comments: 12 }
        ],
        agents: [
            { type: "secretary", name: "商务秘书", status: "在线" },
            { type: "sports", name: "羽毛球搭子", status: "4.0级" }
        ],
        connectionWeight: 85
    },
    {
        id: 2,
        name: "李雨桐",
        age: 32,
        title: "红杉资本 | 合伙人",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop",
        school: "北京大学光华管理学院",
        program: "MBA 2022级",
        class: "全日制班",
        verified: true,
        verifyCount: 42,
        tags: ["投资人", "消费科技", "新能源"],
        aiSummary: "关注新能源与消费科技赛道，正在寻找A轮优质标的。偏好有技术壁垒的硬科技项目。",
        posts: [
            { text: "今天看了三个新能源项目，有一个固态电池团队非常亮眼，技术壁垒很深。持续跟进中…", time: "5小时前", likes: 41, comments: 6 },
            { text: "红杉内部分享：2025年我们最看好的三个赛道——AI基础设施、合成生物、商业航天。欢迎交流。", time: "2天前", likes: 89, comments: 23 }
        ],
        agents: [
            { type: "secretary", name: "投资助手", status: "在线" }
        ],
        connectionWeight: 72
    },
    {
        id: 3,
        name: "王海峰",
        age: 38,
        title: "字节跳动 | 技术副总裁",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
        school: "清华大学经管学院",
        program: "EMBA 2021级",
        class: "科技班",
        verified: true,
        verifyCount: 56,
        tags: ["大数据", "推荐算法", "团队管理"],
        aiSummary: "擅长大规模推荐系统架构，有跨国团队管理经验。对技术创业感兴趣。",
        posts: [
            { text: "分享一下我们团队在推荐算法上的新突破，CTR提升了12%。技术细节整理了一篇文章，感兴趣的可以私聊。", time: "1天前", likes: 67, comments: 19 },
            { text: "最近在思考技术创业的方向，AI+教育和AI+医疗都很有想象空间。有没有同学在这两个领域的？", time: "4天前", likes: 45, comments: 11 }
        ],
        agents: [
            { type: "secretary", name: "技术顾问", status: "在线" },
            { type: "sports", name: "网球搭子", status: "3.5级" }
        ],
        connectionWeight: 91
    },
    {
        id: 4,
        name: "陈晓晨",
        age: 33,
        title: "安永会计师事务所 | 合伙人",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop",
        school: "香港中文大学（深圳）",
        program: "MBA 2023级",
        class: "周末班",
        verified: true,
        verifyCount: 31,
        tags: ["财务管理", "IPO", "税务策划"],
        aiSummary: "专注中小企业IPO辅导，熟悉港美两地上市流程。正在拓展科技行业客户。",
        posts: [
            { text: "港股IPO新规解读：18C章对科技公司的利好远超预期，尤其是AI和生物科技赛道。欢迎私聊交流。", time: "6小时前", likes: 38, comments: 9 },
            { text: "帮客户完成了今年第三个港股上市项目，过程虽然曲折但结果很好。科技行业的朋友们，现在是上市的好时机。", time: "3天前", likes: 55, comments: 14 }
        ],
        agents: [
            { type: "secretary", name: "财税助手", status: "在线" }
        ],
        connectionWeight: 68
    },
    {
        id: 5,
        name: "刘子杰",
        age: 36,
        title: "大疆集团 | 战略总监",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop",
        school: "长江商学院",
        program: "EMBA 2022级",
        class: "深圳班",
        verified: true,
        verifyCount: 45,
        tags: ["地产开发", "产业园区", "政府关系"],
        aiSummary: "负责大湾区产业园区项目，对接政府资源丰富。寻找优质企业入驻。",
        posts: [
            { text: "周末打了场18洞，差点破百！有没有深圳的球友组队打场球？", time: "1天前", likes: 33, comments: 16 },
            { text: "大湾区产业园区招商进展顺利，已引进12家企业。欢迎有入驻需求的朋友联系我，政策优惠多多。", time: "5天前", likes: 27, comments: 7 }
        ],
        agents: [
            { type: "secretary", name: "商务秘书", status: "在线" },
            { type: "sports", name: "高尔夫球友", status: "差点16" }
        ],
        connectionWeight: 79
    }
];

const mbaProgramsData = {
    '中欧国际工商学院': {
        fullName: '中欧国际工商学院 (CEIBS)',
        logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=200&h=200&fit=crop',
        ranking: '全球 MBA Top 10（FT 2024）',
        programs: [
            { name: 'EMBA', duration: '20个月', tuition: '¥838,000', language: '中文授课' },
            { name: 'MBA', duration: '18个月', tuition: '¥498,000', language: '英文授课' },
            { name: 'FMBA', duration: '24个月', tuition: '¥598,000', language: '中英双语' }
        ],
        highlights: ['亚洲第1商学院', '校友网络 26000+', '全球 5 大校区'],
        applyUrl: 'https://www.ceibs.edu/programmes'
    },
    '北京大学光华管理学院': {
        fullName: '北京大学光华管理学院',
        logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=200&h=200&fit=crop',
        ranking: '中国大陆 MBA Top 3（FT 2024）',
        programs: [
            { name: 'MBA 全日制', duration: '24个月', tuition: '¥318,000', language: '中英双语' },
            { name: 'MBA 非全日制', duration: '24个月', tuition: '¥398,000', language: '中文授课' },
            { name: 'EMBA', duration: '20个月', tuition: '¥728,000', language: '中文授课' }
        ],
        highlights: ['北大核心资源', '产学研深度融合', '校友网络 30000+'],
        applyUrl: 'https://www.gsm.pku.edu.cn/'
    },
    '清华大学经管学院': {
        fullName: '清华大学经济管理学院',
        logo: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=200&h=200&fit=crop',
        ranking: '中国大陆 EMBA Top 1（FT 2024）',
        programs: [
            { name: 'EMBA', duration: '20个月', tuition: '¥680,000', language: '中文授课' },
            { name: 'MBA', duration: '24个月', tuition: '¥368,000', language: '中英双语' },
            { name: 'MBA-MIT', duration: '24个月', tuition: '¥198,000', language: '英文授课' }
        ],
        highlights: ['清华品牌背书', '科技+管理复合培养', '校友网络 40000+'],
        applyUrl: 'https://www.sem.tsinghua.edu.cn/'
    },
    '香港中文大学（深圳）': {
        fullName: '香港中文大学（深圳）管理学院',
        logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c8f1?w=200&h=200&fit=crop',
        ranking: '大湾区新锐商学院',
        programs: [
            { name: 'MBA 周末班', duration: '24个月', tuition: '¥298,000', language: '中英双语' },
            { name: 'MBA 全日制', duration: '16个月', tuition: '¥258,000', language: '英文授课' }
        ],
        highlights: ['港中深品牌', '大湾区产业资源', '国际化师资'],
        applyUrl: 'https://sme.cuhk.edu.cn/'
    },
    '长江商学院': {
        fullName: '长江商学院 (CKGSB)',
        logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&h=200&fit=crop',
        ranking: '全球 EMBA Top 5（FT 2024）',
        programs: [
            { name: 'EMBA', duration: '14个月', tuition: '¥768,000', language: '中文授课' },
            { name: 'MBA', duration: '14个月', tuition: '¥448,000', language: '英文授课' },
            { name: 'DBA', duration: '36个月', tuition: '¥1,580,000', language: '中文授课' }
        ],
        highlights: ['中国企业家第一平台', '校友企业市值占 A股 30%+', '全球校友 18000+'],
        applyUrl: 'https://www.ckgsb.edu.cn/'
    }
};

const circlesData = [
    {
        id: 1,
        name: "GBA商羽联",
        description: "大湾区商学院羽毛球联盟",
        icon: "🏸",
        memberCount: 328,
        schools: ["中欧", "清华", "北大", "港中深", "长江"],
        recentActivity: "5小时前",
        type: "sports",
        joined: true,
        detail: "汇聚大湾区五大商学院羽毛球爱好者，每周组织友谊赛和训练营。不定期举办跨校联赛和社交活动。",
        nextEvent: "周六 14:00 深圳南山文体中心"
    },
    {
        id: 2,
        name: "中欧EMBA 23级",
        description: "中欧国际工商学院EMBA 2023级官方圈子",
        icon: "🎓",
        memberCount: 86,
        schools: ["中欧"],
        recentActivity: "1小时前",
        type: "class",
        joined: true,
        detail: "中欧EMBA 2023级长青班官方交流圈，课程讨论、资源共享、班级活动组织。",
        nextEvent: "下周三 19:00 班级月度聚会"
    },
    {
        id: 3,
        name: "AI创业者联盟",
        description: "关注AI领域的MBA创业者社群",
        icon: "🤖",
        memberCount: 156,
        schools: ["清华", "北大", "复旦", "交大"],
        recentActivity: "2小时前",
        type: "interest",
        joined: true,
        detail: "聚焦AI赛道的MBA创业者，分享行业洞察、对接投资人、组织路演活动。",
        nextEvent: "周四 19:00 AI创业项目路演会"
    },
    {
        id: 4,
        name: "港中深MBA车友会",
        description: "香港中文大学（深圳）MBA汽车爱好者",
        icon: "🚗",
        memberCount: 72,
        schools: ["港中深"],
        recentActivity: "1天前",
        type: "interest",
        joined: false,
        detail: "港中深MBA汽车爱好者俱乐部，自驾游、车展、改装交流，享受驾驶乐趣。",
        nextEvent: "本周日 珠海自驾一日游"
    },
    {
        id: 5,
        name: "女性领导力论坛",
        description: "商学院女性高管交流平台",
        icon: "✨",
        memberCount: 234,
        schools: ["全国"],
        recentActivity: "3小时前",
        type: "interest",
        joined: false,
        detail: "汇聚全国商学院女性高管，探讨领导力发展、职业成长与工作生活平衡。",
        nextEvent: "下周六 女性领导力年度峰会"
    },
    {
        id: 6,
        name: "商学院高尔夫球会",
        description: "大湾区商学院高尔夫爱好者俱乐部",
        icon: "⛳",
        memberCount: 156,
        schools: ["中欧", "长江", "清华"],
        recentActivity: "6小时前",
        type: "sports",
        joined: false,
        detail: "面向大湾区商学院高尔夫球友，定期组织球叙和锦标赛，以球会友。",
        nextEvent: "周日 8:00 深圳观澜湖球场"
    },
    {
        id: 7,
        name: "清华经管EMBA 21级",
        description: "清华大学经管学院EMBA 2021级科技班",
        icon: "🎓",
        memberCount: 62,
        schools: ["清华"],
        recentActivity: "4小时前",
        type: "class",
        joined: false,
        detail: "清华经管EMBA 2021级科技班同学圈，课后交流与项目合作。",
        nextEvent: "本周五 毕业论文讨论会"
    },
    {
        id: 8,
        name: "北大光华MBA 22级",
        description: "北京大学光华管理学院MBA 2022级全日制班",
        icon: "🎓",
        memberCount: 95,
        schools: ["北大"],
        recentActivity: "2小时前",
        type: "class",
        joined: false,
        detail: "光华MBA 2022级全日制班同学圈，共享求职信息与班级动态。",
        nextEvent: "下周一 校友企业参访"
    },
    {
        id: 9,
        name: "MBA投资俱乐部",
        description: "商学院投资人与创业者对接平台",
        icon: "💰",
        memberCount: 189,
        schools: ["中欧", "北大", "清华", "长江"],
        recentActivity: "1小时前",
        type: "business",
        joined: true,
        detail: "汇聚商学院背景的投资人与创业者，定期举办项目路演、投资分享和行业研讨。",
        nextEvent: "周三 20:00 月度项目路演"
    },
    {
        id: 10,
        name: "跨境电商交流群",
        description: "商学院跨境电商从业者交流圈",
        icon: "🌏",
        memberCount: 98,
        schools: ["港中深", "中欧", "长江"],
        recentActivity: "8小时前",
        type: "business",
        joined: false,
        detail: "面向商学院跨境电商从业者，分享平台运营经验、供应链资源和海外市场洞察。",
        nextEvent: "下周四 跨境电商实战分享"
    },
    {
        id: 11,
        name: "MBA网球俱乐部",
        description: "商学院网球爱好者联盟",
        icon: "🎾",
        memberCount: 112,
        schools: ["清华", "北大", "中欧"],
        recentActivity: "12小时前",
        type: "sports",
        joined: false,
        detail: "商学院网球爱好者交流切磋，按水平分组对练，定期举办双打联赛。",
        nextEvent: "周六 10:00 网球友谊赛"
    },
    {
        id: 12,
        name: "科技企业家联盟",
        description: "聚焦硬科技创业的MBA社群",
        icon: "🚀",
        memberCount: 143,
        schools: ["清华", "北大", "交大"],
        recentActivity: "3小时前",
        type: "business",
        joined: false,
        detail: "面向硬科技领域创业者，分享技术趋势、政策解读和融资经验。",
        nextEvent: "下周二 硬科技创业沙龙"
    }
];

const activitiesData = [
    {
        id: 1,
        circleId: 1,
        title: "周末羽毛球友谊赛",
        date: "2024-01-20",
        time: "14:00-18:00",
        location: "深圳南山文体中心",
        participants: 24,
        maxParticipants: 32,
        status: "recruiting"
    },
    {
        id: 2,
        circleId: 3,
        title: "AI创业项目路演会",
        date: "2024-01-25",
        time: "19:00-21:30",
        location: "深圳科兴科学园",
        participants: 45,
        maxParticipants: 60,
        status: "recruiting"
    }
];

const messagesData = [
    {
        id: 1,
        type: "ai_match",
        title: "AI 匹配推荐",
        content: "您的秘书Agent与李雨桐的投资助手进行了3轮对话，发现你们在AI芯片领域可能有合作机会。",
        time: "10分钟前",
        read: false,
        user: null
    },
    {
        id: 2,
        type: "circle_activity",
        title: "GBA商羽联",
        content: "新活动发布：周末羽毛球友谊赛，还制8个名额",
        time: "1小时前",
        read: false,
        circle: null
    },
    {
        id: 3,
        type: "connection",
        title: "新连接",
        content: "王海峰与您在「AI创业者联盟」产生了连接",
        time: "3小时前",
        read: true,
        user: null
    }
];
