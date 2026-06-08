/**
 * index.js - 首页逻辑文件
 * 
 * 负责首页的数据加载和用户交互处理
 * Page() 是微信小程序注册页面的方法
 */

const api = require('../../utils/api.js');

// 注册首页
Page({
  /**
   * data - 页面数据
   * 这里定义的数据可以在 WXML 模板中通过 {{变量名}} 使用
   * 修改 data 里的数据需要使用 this.setData() 方法
   */
  data: {
    // 功能入口列表
    // 每个功能包含：id、图标(emoji)、名称、简介、跳转路径
    features: [
      { id: 'episodes', icon: '📺', name: '剧集百科', desc: '四季剧情全解析', url: '/pages/episodes/episodes' },
      { id: 'scenes', icon: '🌌', name: '经典场景', desc: '标志性元素介绍', url: '/pages/scenes/scenes' },
      { id: 'quiz', icon: '🎭', name: '角色测试', desc: '测测你是谁', url: '/pages/quiz/quiz' },
      { id: 'guess', icon: '💬', name: '台词猜猜猜', desc: '猜猜谁说的', url: '/pages/guess/guess' },
      { id: 'quote', icon: '✍️', name: '台词生成', desc: '制作你的台词', url: '/pages/quote-generator/quote-generator' },
      { id: 'community', icon: '👥', name: '粉丝社区', desc: '一起聊剧情', url: '/pages/community/community' },
      { id: 'wallpaper', icon: '🖼️', name: '壁纸下载', desc: '高清壁纸集', url: '/pages/wallpaper/wallpaper' },
      { id: 'guide', icon: '🗺️', name: '观影指南', desc: '推荐观看顺序', url: '/pages/guide/guide' },
      { id: 'news', icon: '📰', name: '最新动态', desc: '资讯抢先看', url: '/pages/news/news' }
    ],
    // 最新动态列表（只取前3条显示在首页）
    newsList: []
  },

  /**
   * onLoad - 页面加载时触发
   * 适合做数据初始化
   */
  onLoad: function () {
    // 从后端API获取动态数据
    api.getNews().then(data => {
      // 假设API返回的是数组，取前3条
      // 注意：news.js 中是 { list: [...] }，server 返回的是 newsData.list (Array)
      // 所以 data 直接就是数组
      this.setData({
        newsList: data.slice(0, 3)
      });
    }).catch(err => {
      console.error('Failed to load news', err);
    });
  },

  /**
   * onFeatureTap - 功能入口点击事件
   * 用户点击功能图标时，跳转到对应页面
   * @param {Object} e - 事件对象，包含点击时传递的数据
   * 
   * 注意：TabBar 页面（首页、剧集、互动、我的）必须用 wx.switchTab 跳转
   * 非 TabBar 页面用 wx.navigateTo 跳转
   */
  onFeatureTap: function (e) {
    // e.currentTarget.dataset.url 取出 WXML 中 data-url 绑定的路径
    var url = e.currentTarget.dataset.url;
    // TabBar 页面列表（在 app.json 的 tabBar.list 中配置的页面）
    var tabBarPages = [
      '/pages/index/index',
      '/pages/episodes/episodes',
      '/pages/quiz/quiz',
      '/pages/favorites/favorites'
    ];
    // 判断目标页面是否是 TabBar 页面
    var isTabBar = tabBarPages.indexOf(url) !== -1;
    if (isTabBar) {
      // TabBar 页面必须使用 switchTab 跳转
      wx.switchTab({ url: url });
    } else {
      // 非 TabBar 页面使用 navigateTo 跳转（保留当前页面，可以返回）
      wx.navigateTo({ url: url });
    }
  },

  /**
   * onNewsTap - 动态项点击事件
   * 点击某条动态，跳转到动态详情
   */
  onNewsTap: function (e) {
    var id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/pages/news/news?id=' + id
    });
  },

  /**
   * goToNews - 跳转到全部动态页面
   */
  goToNews: function () {
    wx.navigateTo({
      url: '/pages/news/news'
    });
  }
});
