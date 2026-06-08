/**
 * guide.js - 观影指南页面逻辑
 */
var guideData = require('../../data/guide.js');

Page({
  data: {
    timeline: [],  // 时间线数据
    tips: []       // 观看小贴士
  },
  onLoad: function () {
    this.setData({
      timeline: guideData.timeline,
      tips: guideData.tips
    });
  }
});
