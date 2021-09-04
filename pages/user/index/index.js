// pages/user/index/index.js
const APP = getApp();

Page({
  data: {
    avatar: '',
    name: '',
    signature: '',
  },
  onShow: function () {
    APP.getGlobalData().then(res => {
      console.log('show', res);
      this.setData({
        avatar: res.avatar,
        name: res.name,
        signature: res.signature,
      });
    });
  },
  handleTapTest() {
    wx.showToast({
      title: '施工中……',
      icon: 'none'
    });
  }
})