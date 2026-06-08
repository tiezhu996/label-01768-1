const api = require('../../utils/api.js');
var util = require('../../utils/util.js');
var app = getApp();

var nicknames = ['霍金斯居民', '逆世界探险家', '十一的粉丝', '达斯汀的帽子', '地狱火成员', '对讲机少年'];

Page({
  data: {
    messages: [],
    inputText: '',
    userId: ''
  },

  onLoad: function () {
    this.setData({ userId: app.globalData.userId });
    this.loadMessages();
  },

  onShow: function () {
    this.loadMessages();
  },

  loadMessages: function () {
    wx.showLoading({ title: '加载中...' });
    api.getMessages(this.data.userId).then(messages => {
        wx.hideLoading();
        messages.forEach(function (msg) {
            msg.timeStr = util.formatTime(new Date(msg.time));
        });
        this.setData({ messages: messages });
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
    var text = this.data.inputText.trim();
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
            this.setData({ inputText: '' });
            this.loadMessages();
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
    var index = e.currentTarget.dataset.index;
    var messages = this.data.messages;
    var msg = messages[index];
    var originalLiked = msg.liked;
    var originalLikes = msg.likes;

    msg.liked = !msg.liked;
    msg.likes = msg.liked ? msg.likes + 1 : Math.max(0, msg.likes - 1);
    this.setData({ messages: messages });

    api.likeMessage(msg._id, this.data.userId).then(res => {
        if (res.errCode === 0) {
            msg.likes = res.data.likes;
            msg.liked = res.data.liked;
            this.setData({ messages: messages });
        } else {
            msg.liked = originalLiked;
            msg.likes = originalLikes;
            this.setData({ messages: messages });
            wx.showToast({ title: '操作失败', icon: 'none' });
        }
    }).catch(err => {
        msg.liked = originalLiked;
        msg.likes = originalLikes;
        this.setData({ messages: messages });
        wx.showToast({ title: '网络错误', icon: 'none' });
    });
  }
});
