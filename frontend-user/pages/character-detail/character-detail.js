/**
 * character-detail.js - 角色详情页逻辑
 */
var charactersData = require('../../data/characters.js');
var app = getApp(); // 获取全局App实例，使用收藏功能

Page({
  data: {
    character: null,
    isFavorited: false
  },
  onLoad: function (options) {
    // options.id 是从上一个页面传递来的角色ID
    var id = options.id;
    var char = charactersData.list.find(function(c) { return c.id === id; });
    if (char) {
      this.setData({
        character: char,
        isFavorited: app.isFavorited('character', id)
      });
      // 设置页面标题为角色名
      wx.setNavigationBarTitle({ title: char.name });
    }
  },
  // 切换收藏状态
  onToggleFav: function () {
    var char = this.data.character;
    if (this.data.isFavorited) {
      app.removeFavorite('character', char.id);
    } else {
      app.addFavorite('character', char.id, { name: char.name, actor: char.actor });
    }
    this.setData({ isFavorited: !this.data.isFavorited });
  },
  // 收藏台词
  onFavQuote: function (e) {
    var quote = e.currentTarget.dataset.quote;
    var char = this.data.character;
    app.addFavorite('quote', quote, { text: quote, speaker: char.name });
  }
});
