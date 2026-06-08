const app = getApp();

Page({
  data: {
    text: '',
    canvasWidth: 300,
    canvasHeight: 500,
    imagePath: ''
  },

  onLoad: function() {
      // Set canvas dimensions based on screen size if needed
      const info = wx.getSystemInfoSync();
      this.setData({
          canvasWidth: info.windowWidth * 0.8,
          canvasHeight: info.windowWidth * 0.8 * 1.6 // 9:16 aspect ratio roughly
      });
  },

  onInput: function(e) {
    this.setData({ text: e.detail.value });
  },

  onGenerate: function() {
      if (!this.data.text) {
          wx.showToast({ title: '请输入文字', icon: 'none' });
          return;
      }
      this.drawCanvas();
  },

  drawCanvas: function() {
      const ctx = wx.createCanvasContext('quoteCanvas');
      const w = this.data.canvasWidth;
      const h = this.data.canvasHeight;

      // Draw Background
      ctx.setFillStyle('#1a0a0a');
      ctx.fillRect(0, 0, w, h);
      
      // Draw Border
      ctx.setStrokeStyle('#e23636');
      ctx.setLineWidth(5);
      ctx.strokeRect(10, 10, w - 20, h - 20);

      // Draw Title
      ctx.setFontSize(20);
      ctx.setFillStyle('#e23636');
      ctx.setTextAlign('center');
      ctx.fillText('Stranger Things', w / 2, 50);

      // Draw Text
      ctx.setFontSize(18);
      ctx.setFillStyle('#ffffff');
      ctx.setTextAlign('center');
      
      // Simple word wrap
      const text = this.data.text;
      const maxWidth = w - 60;
      let line = '';
      let y = h / 2 - 20;
      
      for(let i=0; i<text.length; i++) {
          const testLine = line + text[i];
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && i > 0) {
              ctx.fillText(line, w/2, y);
              line = text[i];
              y += 30;
          } else {
              line = testLine;
          }
      }
      ctx.fillText(line, w/2, y);

      ctx.draw(false, () => {
          // Provide feedback or save to temp file
          setTimeout(() => {
              wx.canvasToTempFilePath({
                  canvasId: 'quoteCanvas',
                  success: (res) => {
                      this.setData({ imagePath: res.tempFilePath });
                  }
              });
          }, 200);
      });
  },

  onSaveInfo: function() {
      if (!this.data.imagePath) {
          wx.showToast({ title: '请先生成图片', icon: 'none' });
          return;
      }
      wx.saveImageToPhotosAlbum({
          filePath: this.data.imagePath,
          success: () => {
              wx.showToast({ title: '保存成功', icon: 'success' });
          },
          fail: (err) => {
              if (err.errMsg.indexOf('auth deny') >= 0) {
                  wx.openSetting();
              } else {
                  wx.showToast({ title: '保存失败', icon: 'none' });
              }
          }
      });
  }
});
