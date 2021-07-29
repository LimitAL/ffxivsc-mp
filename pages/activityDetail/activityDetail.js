// pages/activityDetail/activityDetail.js
const APP = getApp();
Page({
  data: {
    time: 30 * 60 * 60 * 1000,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
  },
  onLoad: function (options) {
    let resizableRPX = true;
    if (APP.globalData.deviceInfo.windowWidth >= 768) {
      resizableRPX = false;
      this.data.resizableRPX = false;
      this.data.span = APP.globalData.deviceInfo.span;
    };
    this.setData({
      resizableRPX,
      span: APP.globalData.deviceInfo.span
    });
  },

  onClickLeft() {
    wx.navigateBack();
  }
});