/**
 * quiz.js - 角色测试页面逻辑
 * 实现"测测你是哪个角色"趣味测试
 * 根据用户选择最多的角色类型给出结果
 */
/**
 * quiz.js - 角色测试页面逻辑
 * 实现"测测你是哪个角色"趣味测试
 * 根据用户选择最多的角色类型给出结果
 */
const api = require('../../utils/api.js');
var util = require('../../utils/util.js');

Page({
  data: {
    started: false,           // 是否已开始测试
    finished: false,          // 是否已完成测试
    currentIndex: 0,          // 当前题目索引
    totalQuestions: 0,        // 总题数
    currentQuestion: null,    // 当前题目数据
    selectedOption: -1,       // 当前选中的选项索引（-1=未选）
    letters: ['A', 'B', 'C', 'D'],  // 选项字母
    answers: [],              // 用户的全部答案
    result: null,              // 测试结果
    quizData: null            // 完整的测试数据（题目+结果描述）
  },

  onLoad: function () {
    api.getQuiz().then(data => {
        this.setData({ 
            quizData: data,
            totalQuestions: data.questions.length 
        });
    }).catch(err => {
        console.error('Failed to load quiz', err);
    });
  },

  // 开始测试
  onStart: function () {
    if (!this.data.quizData) return;
    
    // 随机打乱题目顺序，每次测试体验不同
    var shuffled = util.shuffleArray(this.data.quizData.questions);
    this.shuffledQuestions = shuffled;
    this.setData({
      started: true,
      currentIndex: 0,
      currentQuestion: shuffled[0],
      selectedOption: -1,
      answers: []
    });
  },

  // 选择选项
  onSelectOption: function (e) {
    this.setData({ selectedOption: e.currentTarget.dataset.index });
  },

  // 下一题 / 查看结果
  onNext: function () {
    // 记录本题答案（选中的角色类型）
    var answers = this.data.answers;
    var selected = this.data.currentQuestion.options[this.data.selectedOption];
    answers.push(selected.character);

    // 判断是否是最后一题
    if (this.data.currentIndex >= this.data.totalQuestions - 1) {
      // 计算结果
      this.calculateResult(answers);
    } else {
      // 进入下一题
      var nextIndex = this.data.currentIndex + 1;
      this.setData({
        currentIndex: nextIndex,
        currentQuestion: this.shuffledQuestions[nextIndex],
        selectedOption: -1,
        answers: answers
      });
    }
  },

  /**
   * calculateResult - 计算测试结果
   * 统计用户选择最多的角色类型，作为结果
   */
  calculateResult: function (answers) {
    // 统计每个角色被选中的次数
    var counts = {};
    answers.forEach(function (char) {
      counts[char] = (counts[char] || 0) + 1;
    });

    // 找出被选中次数最多的角色
    var maxChar = '';
    var maxCount = 0;
    for (var char in counts) {
      if (counts[char] > maxCount) {
        maxCount = counts[char];
        maxChar = char;
      }
    }

    // 从结果数据中找到对应描述
    var result = this.data.quizData.results[maxChar] || this.data.quizData.results['eleven'];

    this.setData({
      finished: true,
      result: result
    });
  },

  // 重新测试
  onRestart: function () {
    this.setData({
      started: false,
      finished: false,
      currentIndex: 0,
      selectedOption: -1,
      answers: [],
      result: null
    });
  },

  // 分享给朋友
  onShare: function () {
    wx.showToast({ title: '点击右上角可分享', icon: 'none' });
  },

  // 配置页面分享内容（用户点右上角"分享"时触发）
  onShareAppMessage: function () {
    var result = this.data.result;
    return {
      title: '我在《怪奇物语》中是' + (result ? result.name : '？') + '，你呢？',
      path: '/pages/quiz/quiz'
    };
  }
});
