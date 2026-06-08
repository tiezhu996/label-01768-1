/**
 * characters.js - 角色详细数据
 * 
 * 包含《怪奇物语》中所有主要角色的详细信息
 * 每个角色包含：ID、姓名、演员、简介、经典台词、超能力等
 * 
 * 如需添加新角色，按照相同的格式在 list 数组中添加即可
 */

module.exports = {
  // 角色列表
  list: [
    {
      id: 'eleven',                         // 角色唯一标识（英文，用于程序内部标识）
      name: '十一 (Eleven)',                  // 角色名称（中文显示）
      realName: '简·霍普 (Jane Hopper)',     // 角色真名
      actor: '米莉·波比·布朗 (Millie Bobby Brown)', // 扮演者
      // 角色简介
      description: '原名简·艾弗斯，在霍金斯国家实验室长大的超能力少女。她拥有心灵感应和念动力等超能力，是对抗逆世界怪物的关键人物。从实验室逃出后，被迈克等人收留，逐渐学会了爱与友情的含义。',
      // 标志性特征
      features: ['超能力', '光头造型', '喜欢华夫饼', '编号011'],
      // 经典台词列表
      quotes: [
        '朋友不会说谎。',
        '我选择我自己的方向。',
        '我不是怪物。',
        '我能做到。'
      ],
      // 首次出现的季数
      firstSeason: 1,
      // 角色状态
      status: '存活'
    },
    {
      id: 'mike',
      name: '迈克·惠勒 (Mike Wheeler)',
      realName: '迈克尔·惠勒',
      actor: '菲恩·伍法德 (Finn Wolfhard)',
      description: 'D&D游戏小组的领导者，威尔的好朋友。他是第一个发现并接纳十一的人，也是少年们中最有领导力的角色。对十一有着深厚的感情。',
      features: ['龙与地下城迷', '领导者', '忠诚', '地下室'],
      quotes: [
        '她不是什么怪物，她是我的朋友。',
        '我们绝不会停下来。',
        '我发誓，会找到你的。'
      ],
      firstSeason: 1,
      status: '存活'
    },
    {
      id: 'dustin',
      name: '达斯汀·亨德森 (Dustin Henderson)',
      realName: '达斯汀·亨德森',
      actor: '盖滕·马塔拉佐 (Gaten Matarazzo)',
      description: '聪明幽默、知识渊博的科学迷，也是小组中的气氛担当。他的无厘头幽默和科学知识经常在关键时刻发挥作用。在第二季养了一只来自逆世界的"宠物"达特。',
      features: ['科学迷', '幽默感', '标志性帽子', '招牌笑容'],
      quotes: [
        '我们是疯子中最好的那种。',
        '她在这里！就在这里！',
        '你听说过好奇心害死猫吗？'
      ],
      firstSeason: 1,
      status: '存活'
    },
    {
      id: 'lucas',
      name: '卢卡斯·辛克莱 (Lucas Sinclair)',
      realName: '卢卡斯·辛克莱',
      actor: '卡勒布·麦克劳林 (Caleb McLaughlin)',
      description: '小组中最务实谨慎的成员，擅长使用弹弓。一开始对十一抱有怀疑，但后来成为了忠实的伙伴。在第二季与新来的麦克斯发展出感情线。',
      features: ['弹弓手', '现实主义', '护目镜', '忠诚'],
      quotes: [
        '我们需要一个计划。',
        '我只是想保护大家。',
        '准备战斗吧。'
      ],
      firstSeason: 1,
      status: '存活'
    },
    {
      id: 'will',
      name: '威尔·拜尔斯 (Will Byers)',
      realName: '威尔·拜尔斯',
      actor: '诺亚·施纳普 (Noah Schnapp)',
      description: '第一季的核心人物，神秘失踪引发了整个故事。在逆世界中被困一个多月后获救，但因此与逆世界产生了奇特的联系。是个安静、敏感且热爱绘画的男孩。',
      features: ['逆世界联系', '画家', '城堡拜尔斯', '敏感'],
      quotes: [
        '有时候我还能感觉到它，那个地方。',
        '他在找我，我能感觉到。',
        '我只是想做个正常人。'
      ],
      firstSeason: 1,
      status: '存活'
    },
    {
      id: 'joyce',
      name: '乔伊斯·拜尔斯 (Joyce Byers)',
      realName: '乔伊斯·拜尔斯',
      actor: '薇诺娜·瑞德 (Winona Ryder)',
      description: '威尔和乔纳森的母亲，在梅尔代超市工作的单亲妈妈。当威尔失踪后，她坚信儿子还活着，不惜一切代价寻找。她的母爱和坚韧是贯穿全剧的重要力量。',
      features: ['坚强母亲', '圣诞灯', '永不放弃', '直觉敏锐'],
      quotes: [
        '我的孩子还在这里，我不会放弃！',
        '这不是什么精神梦，他在和我说话。',
        '我知道这听起来很疯狂，但相信我。'
      ],
      firstSeason: 1,
      status: '存活'
    },
    {
      id: 'hopper',
      name: '吉姆·霍普 (Jim Hopper)',
      realName: '詹姆斯·霍普',
      actor: '大卫·哈伯 (David Harbour)',
      description: '霍金斯小镇的警长，表面粗犷但内心柔软。女儿萨拉因患病去世后一直活在悲痛中，直到遇见十一。他收养了十一，成为了她的守护者和父亲。',
      features: ['警长', '养父', '蓝色手环', '暴脾气'],
      quotes: [
        '我不想让你受伤。',
        '小事情才是最重要的。',
        '门要开着三英寸！'
      ],
      firstSeason: 1,
      status: '存活'
    },
    {
      id: 'max',
      name: '麦克斯·梅菲尔德 (Max Mayfield)',
      realName: '马克辛·梅菲尔德',
      actor: '萨迪·辛克 (Sadie Sink)',
      description: '第二季加入的新角色，从加州搬来霍金斯。她勇敢独立、热爱滑板，逐渐融入了少年们的小组。在第四季中成为维克纳的目标，经历了最惊心动魄的逃脱。',
      features: ['滑板高手', '红头发', '独立坚强', '游戏达人'],
      quotes: [
        '我不需要任何人的保护。',
        '我不害怕你。',
        '那首歌，一直在播放那首歌……'
      ],
      firstSeason: 2,
      status: '昏迷'
    },
    {
      id: 'robin',
      name: '罗宾·巴克利 (Robin Buckley)',
      realName: '罗宾·巴克利',
      actor: '玛雅·霍克 (Maya Hawke)',
      description: '第三季加入的角色，在Scoops Ahoy冰淇淋店与史蒂夫一起工作。她聪慧机智，通晓多种语言，是破译苏联密码的关键人物。与史蒂夫的友情是剧中的一大亮点。',
      features: ['语言天才', '冰淇淋店', '机智', '幽默'],
      quotes: [
        '我好像在这方面挺擅长的。',
        '别小看冰淇淋店员。',
        '这是我做过的最疯狂的事。'
      ],
      firstSeason: 3,
      status: '存活'
    },
    {
      id: 'eddie',
      name: '艾迪·芒森 (Eddie Munson)',
      realName: '爱德华·芒森',
      actor: '约瑟夫·奎因 (Joseph Quinn)',
      description: '第四季的重要角色，地狱火俱乐部（D&D社团）的领袖。他热爱金属乐，外表叛逆但内心善良。最终为了掩护朋友而英勇牺牲，成为了真正的英雄。',
      features: ['金属乐', '地狱火俱乐部', '吉他手', '叛逆'],
      quotes: [
        '这是给你的，韩德森。永远不要改变。',
        '我不是英雄，但今天我可以是。',
        '最棒的演奏永远是最后一场。'
      ],
      firstSeason: 4,
      status: '牺牲'
    },
    {
      id: 'nancy',
      name: '南希·惠勒 (Nancy Wheeler)',
      realName: '南希·惠勒',
      actor: '娜塔莉娅·戴尔 (Natalia Dyer)',
      description: '迈克的姐姐，从普通的高中女生成长为勇敢的调查者。她对真相的执着让她不断深入霍金斯的秘密，成为对抗黑暗势力的重要力量。',
      features: ['记者志向', '勇敢', '射击高手', '调查者'],
      quotes: [
        '音乐，音乐可以拯救她！',
        '我不会停止追查真相。',
        '有些事情必须有人去做。'
      ],
      firstSeason: 1,
      status: '存活'
    },
    {
      id: 'bob',
      name: '鲍勃·纽比 (Bob Newby)',
      realName: '鲍勃·纽比',
      actor: '肖恩·奥斯汀 (Sean Astin)',
      description: '第二季中乔伊斯的男朋友，在电器店工作的善良好人。他温暖可靠，用自己的编程知识帮助大家逃出实验室，最终壮烈牺牲。',
      features: ['编程爱好者', '善良可靠', '超级英雄鲍勃', 'RadioShack'],
      quotes: [
        '如果你只是做常人做的事，那你就只是个常人。',
        '让我来解决这个问题。',
        '超级英雄鲍勃来拯救世界了！'
      ],
      firstSeason: 2,
      status: '牺牲'
    }
  ]
};
