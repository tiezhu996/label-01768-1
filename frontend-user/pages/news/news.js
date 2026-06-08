/**
 * news.js - 最新动态页面逻辑
 */
/**
 * news.js - 最新动态页面逻辑
 */
const api = require('../../utils/api.js');

Page({
  data: {
    newsList: [],        // 动态列表
    selectedNews: null   // 当前查看的动态详情（null时显示列表）
  },

  onLoad: function (options) {
    api.getNews().then(data => {
        this.setData({ newsList: data });
        // 如果从首页点击某条动态进入，直接显示详情
        if (options.id) {
          var news = data.find(function (n) { return n.id === options.id; });
          if (news) this.setData({ selectedNews: news });
        }
    }).catch(err => {
        console.error('Failed to load news', err);
    });
  },

  // 点击动态查看详情
  onNewsTap: function (e) {
    var index = e.currentTarget.dataset.index;
    this.setData({ selectedNews: this.data.newsList[index] });
  },

  // 返回列表
  onBack: function () {
    this.setData({ selectedNews: null });
  }
});
