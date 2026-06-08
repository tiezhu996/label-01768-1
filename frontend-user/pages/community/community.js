/**
 * community.js - 粉丝社区留言板逻辑
 */
const api = require('../../utils/api.js');
var util = require('../../utils/util.js');
var app = getApp();

var nicknames = ['霍金斯居民', '逆世界探险家', '十一的粉丝', '达斯汀的帽子', '地狱火成员', '对讲机少年'];

Page({
  data: {
    messages: [],
    inputText: ''
  },

  getUserId: function () {
    var userId = wx.getStorageSync('community_user_id');
    if (!userId) {
      userId = 'u_' + Date.now() + '_' + Math.random().toString(36).substr(2, 8);
      wx.setStorageSync('community_user_id', userId);
    }
    return userId;
  },

  onLoad: function () {
    this.loadMessages();
  },

  onShow: function () {
    this.loadMessages();
  },

  loadMessages: function () {
    var that = this;
    wx.showLoading({ title: '加载中...' });
    api.getMessages(that.getUserId()).then(messages => {
        wx.hideLoading();
        messages.forEach(function (msg) {
            msg.timeStr = util.formatTime(new Date(msg.time));
        });
        that.setData({ messages: messages });
    }).catch(err => {
        wx.hideLoading();
        console.error('Load messages failed', err);
        wx.showToast({ title: '加载失败', icon: 'none' });
    });
  },

  onInput: function (e) {
    this.setData({ inputText: e.detail.value });
  },

  onPost: function () {
    var that = this;
    var text = that.data.inputText.trim();
    if (!text) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '正在发送...' });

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

        const nickname = nicknames[Math.floor(Math.random() * nicknames.length)];
        return api.postMessage(nickname, text);
    }).then(res => {
        if (!res) return;

        wx.hideLoading();
        if (res.errCode === 0) {
            that.setData({ inputText: '' });
            that.loadMessages();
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

  onLike: function (e) {
    var that = this;
    var index = e.currentTarget.dataset.index;
    var msg = that.data.messages[index];

    api.likeMessage(msg._id, that.getUserId()).then(res => {
        if (res.errCode === 0) {
            var key = 'messages[' + index + '].liked';
            var key2 = 'messages[' + index + '].likes';
            that.setData({
                [key]: res.data.liked,
                [key2]: res.data.likes
            });
        } else {
            wx.showToast({ title: res.errMsg || '操作失败', icon: 'none' });
        }
    }).catch(err => {
        console.error('Like failed', err);
        wx.showToast({ title: '网络错误', icon: 'none' });
    });
  }
});
