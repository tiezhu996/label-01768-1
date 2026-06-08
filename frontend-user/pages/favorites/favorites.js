/**
 * favorites.js - 收藏夹 / 我的页面逻辑
 * 展示用户积分、徽章、收藏内容，支持分类筛选和取消收藏
 */
var app = getApp();

Page({
  data: {
    totalScore: 0,           // 用户总积分
    badges: [],              // 用户获得的徽章
    favorites: [],           // 收藏列表
    filteredFavorites: [],   // 筛选后的收藏
    favFilter: 'all'         // 当前筛选类型
  },

  // 每次显示页面时刷新数据（因为可能在其他页面有收藏操作）
  onShow: function () {
    this.loadData();
  },

  // 加载用户数据
  loadData: function () {
    var favorites = app.globalData.favorites || [];
    this.setData({
      totalScore: app.globalData.userScore,
      badges: app.globalData.userBadges,
      favorites: favorites,
      filteredFavorites: this.data.favFilter === 'all'
        ? favorites
        : favorites.filter(function (f) { return f.type === this.data.favFilter; }.bind(this))
    });
  },

  // 分类筛选收藏
  onFavFilter: function (e) {
    var type = e.currentTarget.dataset.type;
    var filtered = type === 'all'
      ? this.data.favorites
      : this.data.favorites.filter(function (f) { return f.type === type; });
    this.setData({ favFilter: type, filteredFavorites: filtered });
  },

  // 取消收藏
  onRemoveFav: function (e) {
    var type = e.currentTarget.dataset.type;
    var id = e.currentTarget.dataset.id;
    app.removeFavorite(type, id);
    this.loadData(); // 刷新列表
  },

  // 跳转功能页
  // 注意：TabBar 页面必须用 wx.switchTab，否则跳转无效
  goTo: function (e) {
    var url = e.currentTarget.dataset.url;
    var tabBarPages = [
      '/pages/index/index',
      '/pages/episodes/episodes',
      '/pages/quiz/quiz',
      '/pages/favorites/favorites'
    ];
    if (tabBarPages.indexOf(url) !== -1) {
      wx.switchTab({ url: url });
    } else {
      wx.navigateTo({ url: url });
    }
  },

  // 清除所有本地数据
  onClearData: function () {
    wx.showModal({
      title: '确认清除',
      content: '将清除所有收藏、积分、徽章和社区留言数据，此操作不可恢复。',
      confirmColor: '#e23636',
      success: function (res) {
        if (res.confirm) {
          // 清空本地缓存
          wx.clearStorageSync();
          // 重置全局数据
          app.globalData.favorites = [];
          app.globalData.userBadges = [];
          app.globalData.userScore = 0;
          app.globalData.communityMessages = [];
          // 刷新页面
          this.loadData();
          wx.showToast({ title: '已清除', icon: 'success' });
        }
      }.bind(this)
    });
  }
});
