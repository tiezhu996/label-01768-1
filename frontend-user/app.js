/**
 * app.js - 小程序入口文件
 * 这是整个小程序最先执行的文件，负责：
 * 1. 小程序启动时的初始化操作
 * 2. 定义全局数据（所有页面都可以访问）
 * 3. 提供全局方法（如收藏操作）
 */

// App() 函数用来注册一个小程序，接受一个对象参数，指定小程序的生命周期回调等
App({
  /**
   * onLaunch - 小程序初始化时触发（全局只触发一次）
   * 适合做一些启动时的准备工作
   */
  onLaunch: function () {
    console.log("怪奇物语小程序已启动");

    var favorites = wx.getStorageSync("favorites") || [];
    this.globalData.favorites = favorites;

    var messages = wx.getStorageSync("community_messages") || [];
    this.globalData.communityMessages = messages;

    var badges = wx.getStorageSync("user_badges") || [];
    this.globalData.userBadges = badges;

    var score = wx.getStorageSync("user_score") || 0;
    this.globalData.userScore = score;

    var userId = wx.getStorageSync("user_id");
    if (!userId) {
      userId = this.generateUserId();
      wx.setStorageSync("user_id", userId);
    }
    this.globalData.userId = userId;
  },

  generateUserId: function () {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  },

  getUserId: function () {
    return this.globalData.userId;
  },

  /**
   * globalData - 全局数据对象
   * 存放所有页面都可能用到的共享数据
   * 在任何页面中，可以通过 getApp().globalData 来访问
   */
  globalData: {
    // 收藏列表，存储用户收藏的角色、台词、壁纸等
    // 每个收藏项的格式：{ type: '类型', id: '编号', data: {具体数据} }
    favorites: [],

    // 社区留言列表
    communityMessages: [],

    // 用户获得的虚拟徽章列表
    userBadges: [],

    // 用户积分（通过猜台词等互动获取）
    userScore: 0,

    // 小程序名称
    appName: "怪奇物语",
  },

  /**
   * addFavorite - 添加收藏的全局方法
   * @param {string} type - 收藏类型（character/quote/wallpaper）
   * @param {string} id - 收藏项的唯一标识
   * @param {object} data - 收藏项的具体数据
   */
  addFavorite: function (type, id, data) {
    // 获取当前收藏列表
    var favorites = this.globalData.favorites;

    // 检查是否已经收藏过（避免重复收藏）
    // some() 方法会遍历数组，如果有任何一项满足条件就返回 true
    var exists = favorites.some(function (item) {
      return item.type === type && item.id === id;
    });

    // 如果没有收藏过，则添加到收藏列表
    if (!exists) {
      favorites.push({
        type: type, // 收藏类型
        id: id, // 唯一标识
        data: data, // 具体数据
        time: new Date().getTime(), // 收藏时间（时间戳格式）
      });

      // 更新全局数据
      this.globalData.favorites = favorites;

      // 同步保存到本地缓存，这样下次打开小程序还能保留
      wx.setStorageSync("favorites", favorites);

      // 显示成功提示
      wx.showToast({
        title: "收藏成功", // 提示文字
        icon: "success", // 显示成功图标
        duration: 1500, // 提示显示1.5秒后自动消失
      });
    } else {
      // 如果已经收藏过，提示用户
      wx.showToast({
        title: "已经收藏过了",
        icon: "none", // 不显示图标
        duration: 1500,
      });
    }
  },

  /**
   * removeFavorite - 取消收藏的全局方法
   * @param {string} type - 收藏类型
   * @param {string} id - 收藏项的唯一标识
   */
  removeFavorite: function (type, id) {
    // 使用 filter() 过滤掉要取消的那一项，保留其余的
    var favorites = this.globalData.favorites.filter(function (item) {
      return !(item.type === type && item.id === id);
    });

    // 更新全局数据和本地缓存
    this.globalData.favorites = favorites;
    wx.setStorageSync("favorites", favorites);

    // 显示提示
    wx.showToast({
      title: "已取消收藏",
      icon: "success",
      duration: 1500,
    });
  },

  /**
   * isFavorited - 检查某项是否已收藏
   * @param {string} type - 收藏类型
   * @param {string} id - 收藏项的唯一标识
   * @returns {boolean} 如果已收藏返回true，否则返回false
   */
  isFavorited: function (type, id) {
    return this.globalData.favorites.some(function (item) {
      return item.type === type && item.id === id;
    });
  },

  /**
   * addScore - 增加用户积分
   * @param {number} points - 要增加的分数
   */
  addScore: function (points) {
    this.globalData.userScore += points;
    wx.setStorageSync("user_score", this.globalData.userScore);
  },

  /**
   * addBadge - 给用户添加虚拟徽章
   * @param {string} badge - 徽章名称
   */
  addBadge: function (badge) {
    // 检查是否已经有这个徽章
    if (this.globalData.userBadges.indexOf(badge) === -1) {
      this.globalData.userBadges.push(badge);
      wx.setStorageSync("user_badges", this.globalData.userBadges);

      // 显示获得徽章的提示
      wx.showToast({
        title: "获得徽章：" + badge,
        icon: "none",
        duration: 2000,
      });
    }
  },
});
