/**
 * quiz.js - 角色测试题目数据
 * 
 * "测测你是《怪奇物语》里的哪个角色"趣味测试
 * 每道题有4个选项，每个选项对应不同角色的性格倾向
 * 最终根据用户选择最多的角色类型给出测试结果
 */

module.exports = {
  // 测试题目列表
  questions: [
    {
      id: 1,                                         // 题目编号
      question: '周末的时候，你最想做什么？',          // 题目内容
      options: [                                      // 选项列表
        { text: '和朋友们一起玩桌游或RPG游戏', character: 'mike' },
        { text: '看科学纪录片或做实验', character: 'dustin' },
        { text: '独自画画或听音乐', character: 'will' },
        { text: '去户外冒险，挑战自己', character: 'eleven' }
      ]
    },
    {
      id: 2,
      question: '遇到困难的时候，你通常会怎么做？',
      options: [
        { text: '制定计划，带领大家一起解决', character: 'mike' },
        { text: '用知识和逻辑分析问题', character: 'dustin' },
        { text: '保持警惕，做好最坏的打算', character: 'lucas' },
        { text: '相信直觉，勇敢面对', character: 'eleven' }
      ]
    },
    {
      id: 3,
      question: '你最看重朋友的什么品质？',
      options: [
        { text: '忠诚和可靠', character: 'mike' },
        { text: '幽默感和聪明才智', character: 'dustin' },
        { text: '勇气和冒险精神', character: 'max' },
        { text: '善良和真诚', character: 'will' }
      ]
    },
    {
      id: 4,
      question: '如果你有超能力，你最想拥有哪种？',
      options: [
        { text: '心灵感应（读懂别人的心思）', character: 'eleven' },
        { text: '超级智慧（瞬间解答任何问题）', character: 'dustin' },
        { text: '隐身能力（来去无踪）', character: 'will' },
        { text: '超强力量（保护重要的人）', character: 'hopper' }
      ]
    },
    {
      id: 5,
      question: '你在学校里最像哪种学生？',
      options: [
        { text: '社团领袖，组织各种活动', character: 'mike' },
        { text: '科学课代表，热爱探索', character: 'dustin' },
        { text: '独来独往的酷小孩', character: 'max' },
        { text: '安静内向但很有才华', character: 'will' }
      ]
    },
    {
      id: 6,
      question: '面对危险，你的第一反应是？',
      options: [
        { text: '保护朋友和家人', character: 'hopper' },
        { text: '分析局势找出对策', character: 'lucas' },
        { text: '不顾一切正面迎战', character: 'eleven' },
        { text: '留下来战斗到最后', character: 'eddie' }
      ]
    },
    {
      id: 7,
      question: '你最喜欢的音乐类型是？',
      options: [
        { text: '摇滚或金属乐', character: 'eddie' },
        { text: '80年代流行音乐', character: 'max' },
        { text: '古典音乐或轻音乐', character: 'will' },
        { text: '什么都听，看心情', character: 'dustin' }
      ]
    },
    {
      id: 8,
      question: '如果穿越到80年代，你最想去做什么？',
      options: [
        { text: '和朋友去游戏厅打游戏', character: 'lucas' },
        { text: '组一个乐队', character: 'eddie' },
        { text: '探索神秘的地方', character: 'eleven' },
        { text: '开一家很酷的小店', character: 'robin' }
      ]
    }
  ],

  // 测试结果：每个角色的测试结果描述
  results: {
    'eleven': {
      name: '十一 (Eleven)',
      title: '神秘的超能力者',
      description: '你和十一一样，拥有强大的内心力量。虽然有时沉默寡言，但关键时刻总能挺身而出。你重视友情，愿意为重要的人付出一切。你的直觉非常准确，相信自己的感觉。',
      superpower: '念动力——你天生就是那种能改变局势的人！'
    },
    'mike': {
      name: '迈克 (Mike)',
      title: '天生的领袖',
      description: '你和迈克一样，是一个天生的领导者。你关心身边的每一个人，总是第一个站出来制定计划。你忠诚、有责任感，愿意为正义而战。在朋友圈中，你是大家的核心。',
      superpower: '领导力——你能让所有人团结在一起！'
    },
    'dustin': {
      name: '达斯汀 (Dustin)',
      title: '智慧而幽默的科学家',
      description: '你和达斯汀一样，聪明又有趣。你有着无穷的好奇心和丰富的知识储备。在困境中，你总能用智慧找出解决方案。你的幽默感让身边的人感到轻松，是团队中不可或缺的开心果。',
      superpower: '超级大脑——没有你解不开的谜题！'
    },
    'lucas': {
      name: '卢卡斯 (Lucas)',
      title: '可靠的实干家',
      description: '你和卢卡斯一样，脚踏实地、头脑清醒。你不会被幻想冲昏头脑，总是做好现实的准备。你是朋友们最可靠的后盾，也是最好的战友。',
      superpower: '精准判断——你总能在关键时刻做出正确的选择！'
    },
    'will': {
      name: '威尔 (Will)',
      title: '敏感的艺术家',
      description: '你和威尔一样，拥有丰富的内心世界。你敏感、善良、富有创造力。虽然有时表现得内向，但你的感知能力远超常人。你用独特的方式理解和感受这个世界。',
      superpower: '超感知——你能感受到别人感受不到的东西！'
    },
    'max': {
      name: '麦克斯 (Max)',
      title: '勇敢的冒险者',
      description: '你和麦克斯一样，独立坚强、无所畏惧。你不需要任何人来定义你是谁。面对困难，你会正面迎上，用自己的方式解决问题。你的勇气感染着身边的每一个人。',
      superpower: '无畏之心——没有什么能打倒你！'
    },
    'hopper': {
      name: '霍普警长 (Hopper)',
      title: '守护者',
      description: '你和霍普一样，外表强硬但内心柔软。你有强烈的保护欲，愿意为守护重要的人做任何事。虽然有时不善表达，但你的行动说明了一切。你是最可靠的守护者。',
      superpower: '钢铁意志——你的守护之心坚不可摧！'
    },
    'eddie': {
      name: '艾迪 (Eddie)',
      title: '摇滚英雄',
      description: '你和艾迪一样，热情、真实、不随波逐流。你有自己的独特风格，不在乎别人的眼光。在关键时刻，你会挺身而出，用自己的方式书写英雄传说。',
      superpower: '摇滚之魂——你的热情能点燃整个世界！'
    },
    'robin': {
      name: '罗宾 (Robin)',
      title: '天才语言学家',
      description: '你和罗宾一样，聪慧过人且与众不同。你有独特的思维方式和出色的语言天赋。在危机中，你冷静分析，往往能发现别人忽略的关键线索。你用自己的方式定义"酷"。',
      superpower: '超级解密——没有你破不了的密码！'
    }
  }
};
