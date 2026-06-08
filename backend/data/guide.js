/**
 * guide.js - 观影指南数据
 * 推荐观看顺序和关键剧情节点标注
 */

module.exports = {
  // 观看顺序时间线
  timeline: [
    {
      season: 1, title: '第一季：失踪', year: '2016', episodes: 8,
      summary: '威尔失踪，十一出现，逆世界首次揭示。',
      keyPoints: [
        { episode: 1, text: '威尔·拜尔斯神秘失踪', type: 'important' },
        { episode: 2, text: '少年们发现神秘女孩"十一"', type: 'important' },
        { episode: 5, text: '确认"逆世界"的存在', type: 'highlight' },
        { episode: 8, text: '十一与魔怪的终极对决', type: 'climax' }
      ]
    },
    {
      season: 2, title: '第二季：暗影', year: '2017', episodes: 9,
      summary: '威尔被夺心魔附身，十一探索身世。',
      keyPoints: [
        { episode: 1, text: '威尔开始出现可怕的幻觉', type: 'important' },
        { episode: 4, text: '十一发现自己的身世真相', type: 'highlight' },
        { episode: 8, text: '鲍勃·纽比的英勇牺牲', type: 'climax' },
        { episode: 9, text: '关闭逆世界之门', type: 'climax' }
      ]
    },
    {
      season: 3, title: '第三季：夏日', year: '2019', episodes: 8,
      summary: '苏联阴谋，购物中心大战，霍普的"牺牲"。',
      keyPoints: [
        { episode: 1, text: '星Court购物中心开业', type: 'important' },
        { episode: 4, text: '发现苏联在霍金斯地下的秘密基地', type: 'highlight' },
        { episode: 7, text: '比利·哈格罗夫的救赎与牺牲', type: 'climax' },
        { episode: 8, text: '霍普"牺牲"，拜尔斯一家搬离', type: 'climax' }
      ]
    },
    {
      season: 4, title: '第四季：维克纳', year: '2022', episodes: 9,
      summary: '终极反派维克纳现身，十一找回超能力。',
      keyPoints: [
        { episode: 1, text: '霍金斯再现超自然命案', type: 'important' },
        { episode: 4, text: '维克纳的身份线索揭示', type: 'highlight' },
        { episode: 7, text: '十一恢复超能力（创作者至爱篇章）', type: 'climax' },
        { episode: 9, text: '艾迪·芒森英勇牺牲、终极大战', type: 'climax' }
      ]
    }
  ],
  // 观看小贴士
  tips: [
    '建议按照季数顺序观看，不要跳集！',
    '每一季的最后两集通常是高潮，做好心理准备。',
    '注意剧中的80年代文化彩蛋，会增加观看乐趣。',
    '第四季第四集揭示了大量关键信息，建议反复观看。',
    '听到 Running Up That Hill 时，请准备好纸巾。'
  ]
};
