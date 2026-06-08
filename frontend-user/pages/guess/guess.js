/**
 * guess.js - 台词猜猜猜游戏逻辑
 * 展示一句台词，玩家从候选角色中选出说话者
 * 答对加分并有机会获得虚拟徽章
 */
/**
 * guess.js - 台词猜猜猜游戏逻辑
 * 展示一句台词，玩家从候选角色中选出说话者
 * 答对加分并有机会获得虚拟徽章
 */
const api = require('../../utils/api.js');
var util = require('../../utils/util.js');
var app = getApp();

Page({
  data: {
    gameStarted: false,
    gameOver: false,
    currentRound: 0,         // 当前第几题
    totalRounds: 5,          // 每局总共几题
    currentQuote: null,      // 当前台词
    candidates: [],          // 候选角色列表（4个选项）
    selectedCandidate: '',   // 玩家选中的角色
    answered: false,         // 是否已作答
    isCorrect: false,        // 是否答对
    roundScore: 0,           // 本局得分
    showHint: false,         // 是否显示提示
    totalScore: 0,           // 历史总分
    newBadge: '',            // 新获得的徽章
    quotesData: null         // 台词数据
  },

  onLoad: function () {
    this.setData({ totalScore: app.globalData.userScore });
    api.getQuotes().then(data => {
        this.setData({ quotesData: data });
    }).catch(err => {
        console.error('Failed to load quotes', err);
    });
  },

  // 开始游戏
  onStartGame: function () {
    if (!this.data.quotesData) return;
    
    // 随机打乱台词，取前5条
    var shuffled = util.shuffleArray(this.data.quotesData.list);
    this.gameQuotes = shuffled.slice(0, this.data.totalRounds);
    this.setData({
      gameStarted: true, gameOver: false,
      currentRound: 1, roundScore: 0,
      newBadge: '', answered: false, showHint: false
    });
    this.loadQuestion(0);
  },

  // 加载某道题
  loadQuestion: function (index) {
    var quote = this.gameQuotes[index];
    // 生成4个候选角色：正确答案 + 3个干扰项
    var allChars = this.data.quotesData.candidateCharacters;
    var wrong = util.shuffleArray(
      allChars.filter(function (c) { return c.id !== quote.speaker; })
    ).slice(0, 3);
    var correct = allChars.find(function (c) { return c.id === quote.speaker; });
    var candidates = util.shuffleArray(wrong.concat([correct]));

    this.setData({
      currentQuote: quote,
      candidates: candidates,
      selectedCandidate: '',
      answered: false,
      isCorrect: false,
      showHint: false
    });
  },

  // 选择候选角色
  onSelectCandidate: function (e) {
    var id = e.currentTarget.dataset.id;
    var isCorrect = id === this.data.currentQuote.speaker;
    var newScore = this.data.roundScore + (isCorrect ? 1 : 0);

    if (isCorrect) app.addScore(10); // 答对加10分

    this.setData({
      selectedCandidate: id,
      answered: true,
      isCorrect: isCorrect,
      roundScore: newScore,
      totalScore: app.globalData.userScore
    });
  },

  // 下一题
  onNextRound: function () {
    if (this.data.currentRound >= this.data.totalRounds) {
      // 游戏结束，根据成绩发放徽章
      var badge = '';
      var score = this.data.roundScore;
      if (score === this.data.totalRounds) {
        badge = '台词大师'; app.addBadge('台词大师');
      } else if (score >= 3) {
        badge = '台词达人'; app.addBadge('台词达人');
      }
      this.setData({ gameOver: true, newBadge: badge });
    } else {
      var next = this.data.currentRound;
      this.setData({ currentRound: next + 1 });
      this.loadQuestion(next);
    }
  },

  // 显示提示
  onShowHint: function () { this.setData({ showHint: true }); },

  // 返回首页
  onGoBack: function () { wx.switchTab({ url: '/pages/index/index' }); },

  // 页面分享
  onShareAppMessage: function () {
    return { title: '我在台词猜猜猜中获得了' + this.data.roundScore + '分！', path: '/pages/guess/guess' };
  }
});
