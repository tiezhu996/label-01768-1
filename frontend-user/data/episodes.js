/**
 * episodes.js - 剧集百科数据
 * 
 * 包含《怪奇物语》四季的详细信息：
 * - 每一季的名称、年份、剧情梗概
 * - 每一季的主要角色列表
 * - 每一季的经典台词
 * 
 * 如需修改数据，直接在这个文件中编辑即可
 * module.exports 是将数据导出给其他文件使用的语法
 */

module.exports = {
  // 所有剧集数据，按季分组
  seasons: [
    {
      id: 1,                          // 第几季
      title: '第一季',                 // 季名称
      year: '2016',                   // 播出年份
      episodes: 8,                    // 集数
      // 剧情梗概
      synopsis: '1983年，印第安纳州霍金斯小镇，12岁男孩威尔·拜尔斯神秘失踪。他的朋友们迈克、达斯汀和卢卡斯在寻找他的过程中，遇到了一个拥有超能力、头上剃光的神秘女孩"十一"。随着调查深入，他们发现了霍金斯国家实验室的黑暗秘密——一个通往"逆世界"的入口被打开了。',
      // 该季主要角色列表
      characters: ['eleven', 'mike', 'dustin', 'lucas', 'will', 'joyce', 'hopper'],
      // 经典台词
      quotes: [
        { text: '朋友不会说谎。', speaker: '十一 (Eleven)' },
        { text: '她不是什么怪物，她是我的朋友。', speaker: '迈克·惠勒 (Mike)' },
        { text: '我的孩子还在这里，我不会放弃！', speaker: '乔伊斯·拜尔斯 (Joyce)' }
      ],
      // 标签，用于分类筛选
      tags: ['逆世界', '超能力', '失踪', '友情']
    },
    {
      id: 2,
      title: '第二季',
      year: '2017',
      episodes: 9,
      synopsis: '1984年，威尔从逆世界回来后，开始出现可怕的幻觉。他看到了一个巨大的暗影怪物——夺心魔。与此同时，十一在霍普的小木屋中隐居，探索自己的身世。新角色麦克斯和比利的加入，让故事更加复杂。霍金斯实验室的秘密即将被曝光。',
      characters: ['eleven', 'mike', 'dustin', 'lucas', 'will', 'max', 'bob'],
      quotes: [
        { text: '如果你只是做常人做的事，那你就只是个常人。', speaker: '鲍勃·纽比 (Bob)' },
        { text: '我是让他们付出代价的人。', speaker: '十一 (Eleven)' },
        { text: '我们是疯子中最好的那种。', speaker: '达斯汀 (Dustin)' }
      ],
      tags: ['夺心魔', '暗影怪物', '身世', '成长']
    },
    {
      id: 3,
      title: '第三季',
      year: '2019',
      episodes: 8,
      synopsis: '1985年夏天，星Court购物中心在霍金斯小镇开业。看似平静的夏日下，苏联人在地下秘密修建设备，试图重新打开通往逆世界的大门。夺心魔通过"附身"控制小镇居民，组建怪物军团。少年们必须再次团结，阻止更大的威胁。',
      characters: ['eleven', 'mike', 'dustin', 'lucas', 'will', 'max', 'hopper', 'robin'],
      quotes: [
        { text: '我选择我自己的方向。', speaker: '十一 (Eleven)' },
        { text: '永远不要停止变得奇怪。', speaker: '乔纳森·拜尔斯 (Jonathan)' },
        { text: '这个夏天我们不会忘记。', speaker: '迈克·惠勒 (Mike)' }
      ],
      tags: ['苏联', '购物中心', '附身', '夏日']
    },
    {
      id: 4,
      title: '第四季',
      year: '2022',
      episodes: 9,
      synopsis: '1986年春天，大家分散在不同的地方——十一失去了超能力，和拜尔斯一家搬到了加州；霍金斯再次发生恐怖事件。新反派维克纳（Vecna）现身，他是逆世界最强大的存在，可以通过噩梦杀死青少年。十一必须找回力量，对抗这个终极敌人。',
      characters: ['eleven', 'mike', 'dustin', 'lucas', 'max', 'eddie', 'robin', 'nancy'],
      quotes: [
        { text: '跑吧，你跑也跑不了。你们的故事快要结束了。', speaker: '维克纳 (Vecna)' },
        { text: '音乐，音乐可以拯救她！', speaker: '南希·惠勒 (Nancy)' },
        { text: '这是给你的，韩德森。永远不要改变。', speaker: '艾迪·芒森 (Eddie)' }
      ],
      tags: ['维克纳', '加州', '超能力', '终极对决']
    }
  ]
};
