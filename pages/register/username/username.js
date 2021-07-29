// pages/register/email/email.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    checked: false,
    email: ''
  },

  // 切换协议许可状态
  onProtocolChange(e) {
    this.setData({
      checked: e.detail
    });
  },

  handleEmailInput(e) {
    this.setData({
      email: e.detail.value
    });
  },

  handleClickBtn() {
    if (!/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(this.data.email)) {
      return wx.showToast({
        title: '邮箱格式似乎不正确',
        icon: 'none',
      });
    }
    if (!this.data.checked) {
      return wx.showToast({
        title: '请先查看并同意《注册协议》《隐私权政策》',
        icon: 'none'
      });
    }
    wx.navigateTo({
      url: '../validate/validate?email=' + this.data.email,
    });
  }
})