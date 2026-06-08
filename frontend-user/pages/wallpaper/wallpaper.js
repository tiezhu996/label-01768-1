/**
 * wallpaper.js - 壁纸下载页面逻辑
 * 展示高清壁纸，支持预览和保存到相册
 */
const api = require('../../utils/api.js');
var app = getApp();

Page({
  data: {
    wallpapers: []
  },

  onLoad: function () {
    this.loadWallpapers();
  },

  loadWallpapers: function() {
    api.getWallpapers().then(data => {
        // Check favorited status
        const wallpapers = data.map(wp => ({
            ...wp,
            // Construct full URL using the same domain/port as API
            // api.BASE_URL is usually http://localhost:8000/api
            // We need http://localhost:8000 + /public/...
            url: api.BASE_URL.replace('/api', '') + wp.url,
            thumbnail: api.BASE_URL.replace('/api', '') + wp.thumbnail,
            favorited: app.isFavorited('wallpaper', wp.id),
            // Use defaults if backend doesn't provide title/desc
            title: wp.title || '怪奇物语壁纸',
            desc: wp.desc || '高清原图'
        }));
        this.setData({ wallpapers: wallpapers });
    }).catch(err => {
        console.error('Failed to load wallpapers', err);
        wx.showToast({ title: '加载失败', icon: 'none' });
    });
  },

  // 预览壁纸
  onPreview: function (e) {
    var index = e.currentTarget.dataset.index;
    var urls = this.data.wallpapers.map(w => w.url);
    wx.previewImage({
      current: urls[index],
      urls: urls
    });
  },

  // 长按保存
  onSave: function (e) {
    var index = e.currentTarget.dataset.index;
    var wp = this.data.wallpapers[index];
    
    wx.showActionSheet({
      itemList: ['保存到相册'],
      success: (res) => {
        if (res.tapIndex === 0) {
          this.downloadAndSave(wp.url);
        }
      }
    });
  },

  downloadAndSave: function(url) {
    wx.showLoading({ title: '保存中...' });
    wx.downloadFile({
      url: url,
      success: (res) => {
        if (res.statusCode === 200) {
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => {
              wx.hideLoading();
              wx.showToast({ title: '已保存', icon: 'success' });
            },
            fail: (err) => {
              wx.hideLoading();
              console.error('Save failed', err);
              // Handle permission denied
              if (err.errMsg.indexOf('auth deny') >= 0) {
                wx.showModal({
                  title: '提示',
                  content: '需要在设置中授权保存图片到相册',
                  success: (modalRes) => {
                    if (modalRes.confirm) {
                      wx.openSetting();
                    }
                  }
                });
              } else {
                wx.showToast({ title: '保存失败', icon: 'none' });
              }
            }
          });
        } else {
            wx.hideLoading();
            wx.showToast({ title: '下载失败', icon: 'none' });
        }
      },
      fail: () => {
        wx.hideLoading();
        wx.showToast({ title: '下载出错', icon: 'none' });
      }
    });
  },

  // 收藏壁纸
  onFavWallpaper: function (e) {
    var index = e.currentTarget.dataset.index;
    var wp = this.data.wallpapers[index];
    if (wp.favorited) {
      app.removeFavorite('wallpaper', wp.id);
    } else {
      app.addFavorite('wallpaper', wp.id, { title: wp.title, desc: wp.desc, url: wp.url });
    }
    var key = 'wallpapers[' + index + '].favorited';
    this.setData({ [key]: !wp.favorited });
  }
});
