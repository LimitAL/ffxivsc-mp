// pages/user/modify/modify.js
const CONTROLS = {
  nickname: {
    title: '昵称',
    message: '请输入您的昵称，最多不超过8个字',
    maxLength: 8,
    type: 'text'
  },
  signature: {
    title: '签名',
    message: '请输入您的签名，最多不超过50个字',
    maxLength: 50,
    type: 'textarea'
  },
};
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    theme: 'light',
    value: '',
    loading: false,
    base: {
      title: '昵称',
      message: '请输入',
      maxLength: 0,
      type: 'text'
    },
    placeholder: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      base: CONTROLS[options.key],
      placeholder: APP.globalData.userInfo[options.key],
      value: APP.globalData.userInfo[options.key],
    });
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  handleInput(e) {
    this.setData({
      value: e.detail
    });
  },

  handleSubmit() {
    this.setData({
      loading: true
    });
    const PAGES = getCurrentPages();
    const Prev = PAGES[PAGES.length - 2];
    Prev.updateUserinfo({
      [this.options.key]: this.data.value
    }).then(() => {
      APP.updateUserInfo({
        [this.options.key]: this.data.value
      });
      wx.navigateBack();
    }).catch(() => {
      this.setData({
        loading: false
      });
    });
  }
})