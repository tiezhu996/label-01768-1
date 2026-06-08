/**
 * episodes.js - 剧集百科页面逻辑
 */
/**
 * episodes.js - 剧集百科页面逻辑
 */
const api = require('../../utils/api.js');

Page({
  data: {
    seasons: [],              // 季数列表（用于Tab栏）
    currentSeason: 1,         // 当前选中的季数
    currentSeasonData: null,  // 当前季的详细数据
    seasonCharacters: [],     // 当前季的角色列表
    allCharacters: []         // 所有角色数据
  },
  onLoad: function () {
    // 同时获取剧集和角色数据
    Promise.all([api.getEpisodes(), api.getCharacters()])
      .then(([seasons, characters]) => {
        this.setData({
          seasons: seasons,
          allCharacters: characters,
          currentSeasonData: seasons[0]
        });
        this.loadCharacters(seasons[0].characters);
      })
      .catch(err => {
        console.error('Failed to load data', err);
      });
  },
  // 切换季数
  onTabTap: function (e) {
    var id = e.currentTarget.dataset.id;
    var seasonData = this.data.seasons.find(function(s) { return s.id === id; });
    this.setData({ currentSeason: id, currentSeasonData: seasonData });
    this.loadCharacters(seasonData.characters);
  },
  // 加载对应季的角色数据
  loadCharacters: function (charIds) {
    if (!this.data.allCharacters.length) return;
    
    var chars = this.data.allCharacters.filter(function(c) {
      return charIds.indexOf(c.id) !== -1;
    });
    this.setData({ seasonCharacters: chars });
  },
  // 跳转角色详情
  onCharacterTap: function (e) {
    var id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/character-detail/character-detail?id=' + id });
  }
});
