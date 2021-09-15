// pages/author/author.js
Page({
  data: {
    uid: ''
  },

  onLoad: function (options) {
    this.setData({
      uid: options.id
    });
  },

  onShow() {
    this.selectComponent('#user').init();
  }
})