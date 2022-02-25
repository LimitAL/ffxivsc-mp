// pages/forgetPassword/password/password.js
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    theme: 'light',
    pwd: '',
    pwdConfirm: '',
    loading: false
  },
  source: {
    email: '',
    fullEmail: '',
    fullMobile: '',
    mobile: '',
    uid: '',
  },
  code: '',

  onLoad: function (options) {
    const PAGES = getCurrentPages();
    const PrevPage = PAGES[PAGES.length - 2];
    this.source = PrevPage.source;
    this.code = options.code;
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  handleSubmit() {
    if (this.data.pwd.length < 6 || this.data.pwdConfirm.length < 6) {
      return wx.showToast({
        title: '密码不足6位',
        icon: 'none'
      });
    }
    if (this.data.pwd !== this.data.pwdConfirm) {
      return wx.showToast({
        title: '两次输入的密码不一致',
        icon: 'none'
      });
    }
    wx.showLoading({
      title: '正在处理',
    });
    this.setData({
      loading: true
    });
    api({
      url: 'user/forgetSetPassword',
      method: 'POST',
      data: {
        uid: this.source.uid,
        formText: this.options.type === '1' ? this.source.fullMobile : this.source.fullEmail,
        forgetType: this.options.type,
        code: this.code,
        password: this.data.pwd,
        repeatPassword: this.data.pwdConfirm
      }
    }).then(res => {
      wx.hideLoading();
      this.setData({
        loading: false
      });
      wx.showModal({
        content: res.message,
        showCancel: false,
        success: () => {
          wx.navigateBack({ delta: 3 });
        }
      });
    }).catch(() => {
      wx.hideLoading();
      this.setData({
        loading: false
      });
    });
  },

  handleEmailInputPwd(e) {
    this.setData({
      pwd: e.detail.value
    });
  },
  handleEmailInputPwdConfirm(e) {
    this.setData({
      pwdConfirm: e.detail.value
    });
  },
})