// pages/forgetPassword/validate/validate.js
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    theme: 'light',
    account: '',
    loading: true
  },
  source: {
    email: '',
    fullEmail: '',
    fullMobile: '',
    mobile: '',
    uid: '',
  },
  interval: null,

  onLoad: function (options) {
    const PAGES = getCurrentPages();
    const PrevPage = PAGES[PAGES.length - 2];
    this.source = PrevPage.source;
    this.setData({
      account: options.type === '1' ? PrevPage.source.mobile : PrevPage.source.email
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
    let url, data;
    if (this.options.type === '1') {
      url = 'sms/sendMobileCode';
      data = {
        mobile: this.source.fullMobile
      };
    } else {
      url = 'sms/sendEmailCode';
      data = {
        email: this.source.fullEmail
      };
    }
    api({
      url,
      method: 'POST',
      data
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
    wx.redirectTo({
      url: '../password/password?code=' + e.detail + '&type=' + this.options.type,
    });
  }
})