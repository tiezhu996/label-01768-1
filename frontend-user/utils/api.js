const BASE_URL = 'http://localhost:8000/api';

// 获取/生成本地匿名用户ID（用于点赞等需要标识身份的操作）
const getUserId = () => {
  let userId = wx.getStorageSync('community_user_id');
  if (!userId) {
    userId = 'u_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 8);
    wx.setStorageSync('community_user_id', userId);
  }
  return userId;
};

const request = (url, method = 'GET', data = {}) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${BASE_URL}${url}`,
      method: method,
      data: data,
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          // If the server returns a specific error structure, handle it here
          // For now, reject with the response
          reject(res);
        }
      },
      fail: (err) => {
        console.error('API Request Failed:', err);
        wx.showToast({
            title: '网络请求失败',
            icon: 'none'
        });
        reject(err);
      }
    });
  });
};

module.exports = {
  BASE_URL,
  getUserId,
  getEpisodes: () => request('/episodes'),
  getCharacters: () => request('/characters'),
  getScenes: () => request('/scenes'),
  getNews: () => request('/news'),
  getQuiz: () => request('/quiz'),
  getQuotes: () => request('/quotes'),
  checkContent: (content) => request('/check-content', 'POST', { content }),
  getWallpapers: () => request('/wallpapers'),
  // Community
  getMessages: () => request('/messages', 'GET', { userId: getUserId() }),
  postMessage: (nickname, content) => request('/messages', 'POST', { nickname, content }),
  likeMessage: (id, liked) => request(`/messages/${id}/like`, 'POST', { liked, userId: getUserId() })
};
