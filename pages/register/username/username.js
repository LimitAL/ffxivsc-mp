// pages/register/email/email.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    theme: 'light',
    checked: false,
    loading: false,
    email: ''
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  // 切换协议许可状态
  onProtocolChange(e) {
    this.setData({
      checked: e.detail
    }, () => {
      wx.hideLoading();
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
    wx.showLoading({
      title: '正在校验'
    });
    this.setData({
      loading: true,
    });
    api({
      url: 'user/emailIsRegister',
      data: {
        email: this.data.email
      }
    }).then((res) => {
      wx.hideLoading();
      this.setData({
        loading: false,
      });
      if (res.data.isRegister === 1) {
        wx.showModal({
          content: '该邮箱已被注册',
          showCancel: false,
        });
      } else {
        wx.navigateTo({
          url: '../validate/validate?email=' + this.data.email,
        });
      }
    }).catch(() => {
      this.setData({
        loading: false,
      });
      wx.hideLoading();
    });
  },

  onShareAppMessage,
  onShareTimeline,
})