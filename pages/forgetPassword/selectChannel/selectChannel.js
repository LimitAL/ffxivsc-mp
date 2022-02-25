// pages/forgetPassword/selectChannel/selectChannel.js
const APP = getApp();

Page({
  data: {
    theme: 'light',
    loading: false,
    email: '',
    mobile: '',
    current: ''
  },
  source: {
    email: '',
    fullEmail: '',
    fullMobile: '',
    mobile: '',
    uid: '',
  },

  onLoad: function (options) {
    const PAGES = getCurrentPages();
    const PrevPage = PAGES[PAGES.length - 2];
    this.source = PrevPage.source;
    this.setData({
      email: PrevPage.source.email,
      mobile: PrevPage.source.mobile
    });
  },

  onShow: function () {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  handleTapChannel(e) {
    this.setData({
      current: e.currentTarget.dataset.type
    });
  },

  handleClickBtn() {
    wx.navigateTo({
      url: '/pages/forgetPassword/validate/validate?type=' + (this.data.current === 'mobile' ? '1' : '2'),
    });
  }
})