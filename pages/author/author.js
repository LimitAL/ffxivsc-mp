// pages/author/author.js
Page({
  data: {
    uid: ''
  },

  onLoad: function (options) {
    this.setData({
      uid: options.id
    });
    this.selectComponent('#user').init();
  },

  onShow() {
    const COM = this.selectComponent('#user');
    if (COM) {
      COM.init();
    }
  }
})