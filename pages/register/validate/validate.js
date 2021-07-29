// pages/register/validate/validate.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      email: options.email
    });
  },

  handleSubmit() {
    wx.navigateTo({
      url: '../password/password',
    });
  }
})