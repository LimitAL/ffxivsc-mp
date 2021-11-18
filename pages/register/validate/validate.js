// pages/register/validate/validate.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    theme: 'light',
    email: '',
    loading: true
  },
  interval: null,

  onLoad: function (options) {
    this.setData({
      email: options.email
    });
    this.sendSms();
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  sendSms() {
    wx.showLoading({
      title: '正在发送',
    });
    api({
      url: 'sms/sendEmailCode',
      method: 'POST',
      data: {
        email: this.data.email
      }
    }).then(res => {
      wx.showToast({
        title: res.message
      });
      this.setData({
        loading: false
      });
    }).catch(() => {
      this.setData({
        loading: false
      });
      wx.hideLoading();
    });
  },

  handleSubmit(e) {
    wx.navigateTo({
      url: '../password/password?email=' + this.data.email + '&code=' + e.detail,
    });
  },

  onShareAppMessage,
  onShareTimeline,
})