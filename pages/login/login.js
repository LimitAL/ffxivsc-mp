// pages/login/login.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    checked: false
  },

  // 切换协议许可状态
  onProtocolChange(e) {
    this.setData({
      checked: e.detail
    });
  }
})