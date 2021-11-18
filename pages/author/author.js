// pages/author/author.js
Page({
  data: {
    uid: ''
  },
  userElement: null,

  onLoad: function (options) {
    this.setData({
      uid: options.id
    }, () => {
      this.userElement = this.selectComponent('#user');
      this.userElement.init();
    });
  },

  onShow() {
    if (this.userElement) {
      this.userElement.init();
    }
  }
})