/**
 * community.js - 粉丝社区留言板逻辑
 * 使用本地存储模拟留言数据
 */
const api = require('../../utils/api.js');
var util = require('../../utils/util.js');
var app = getApp();

// 预设的随机昵称列表（模拟不同用户）
var nicknames = ['霍金斯居民', '逆世界探险家', '十一的粉丝', '达斯汀的帽子', '地狱火成员', '对讲机少年'];

Page({
  data: {
    messages: [],     // 留言列表
    inputText: ''     // 输入框内容
  },

  onLoad: function () {
    // 加载已有留言（从后端API）
    this.loadMessages();
  },

  // 每次显示页面时刷新留言列表
  onShow: function () {
    this.loadMessages();
  },

  // 加载留言数据
  loadMessages: function () {
    wx.showLoading({ title: '加载中...' });
    api.getMessages().then(messages => {
        wx.hideLoading();
        // 为每条留言生成显示用的时间字符串
        messages.forEach(function (msg) {
            msg.timeStr = util.formatTime(new Date(msg.time));
            // liked 状态由后端按 userId 返回，前端不再写死 false
            msg.liked = !!msg.liked;
        });
        this.setData({ messages: messages });
    }).catch(err => {
        wx.hideLoading();
        console.error('Load messages failed', err);
        wx.showToast({ title: '加载失败', icon: 'none' });
    });
  },

  // 监听输入框内容变化
  onInput: function (e) {
    this.setData({ inputText: e.detail.value });
  },

  // 发表留言
  onPost: function () {
    var text = this.data.inputText.trim();
    if (!text) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '正在发送...' });

    // 1. 内容安全检查
    api.checkContent(text).then(res => {
        if (res.errCode !== 0) {
            wx.hideLoading();
            wx.showModal({
                title: '内容违规',
                content: '您的留言包含敏感内容，请修改后重试。',
                showCancel: false
            });
            return;
        }

        // 2. 检查通过，发送留言
        // 随机昵称
        const nickname = nicknames[Math.floor(Math.random() * nicknames.length)];
        
        return api.postMessage(nickname, text);
    }).then(res => {
        if (!res) return; // checkContent failed handled above
        
        wx.hideLoading();
        if (res.errCode === 0) {
            this.setData({ inputText: '' });
            this.loadMessages(); // Refresh list
            wx.showToast({ title: '发表成功', icon: 'success' });
        } else {
            wx.showToast({ title: '发表失败', icon: 'none' });
        }
    }).catch(err => {
        wx.hideLoading();
        console.error('Post failed', err);
        wx.showToast({ title: '网络错误', icon: 'none' });
    });
  },

  // 点赞功能 - 调用后端接口持久化点赞数据
  onLike: function (e) {
    var index = e.currentTarget.dataset.index;
    var messages = this.data.messages;
    var msg = messages[index];
    var msgId = msg._id || msg.id;

    if (!msgId) {
      wx.showToast({ title: '点赞失败', icon: 'none' });
      return;
    }

    // 计算切换后的目标状态，发送给后端
    var targetLiked = !msg.liked;

    api.likeMessage(msgId, targetLiked).then(res => {
      if (res.errCode === 0) {
        // 用后端返回的最新 likes 数量更新本地，保证跨设备一致
        var newLikes = res.data && typeof res.data.likes === 'number'
          ? res.data.likes
          : (targetLiked ? msg.likes + 1 : Math.max(0, msg.likes - 1));

        var key = 'messages[' + index + '].liked';
        var likesKey = 'messages[' + index + '].likes';
        var update = {};
        update[key] = targetLiked;
        update[likesKey] = newLikes;
        this.setData(update);
      } else {
        wx.showToast({ title: '点赞失败', icon: 'none' });
      }
    }).catch(err => {
      console.error('Like failed', err);
      wx.showToast({ title: '网络错误', icon: 'none' });
    });
  }
});
