const BASE_URL = 'http://localhost:8000/api';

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
  getEpisodes: () => request('/episodes'),
  getCharacters: () => request('/characters'),
  getScenes: () => request('/scenes'),
  getNews: () => request('/news'),
  getQuiz: () => request('/quiz'),
  getQuotes: () => request('/quotes'),
  checkContent: (content) => request('/check-content', 'POST', { content }),
  getWallpapers: () => request('/wallpapers'),
  // Community
  getMessages: (userId) => request('/messages' + (userId ? '?userId=' + userId : '')),
  postMessage: (nickname, content) => request('/messages', 'POST', { nickname, content }),
  likeMessage: (messageId, userId) => request('/messages/' + messageId + '/like', 'POST', { userId })
};
