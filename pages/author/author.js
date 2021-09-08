// pages/author/author.js
Page({
  data: {
    uid: ''
  },

  onLoad: function (options) {
    console.log(options);
    this.setData({
      uid: options.id
    });
  },
})