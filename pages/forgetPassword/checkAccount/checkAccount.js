// pages/forgetPassword/checkAccount/checkAccount.js
import { api } from "../../../utils/http";
const APP = getApp();

Page({

  data: {
    theme: 'light',
    loading: false,
    account: ''
  },
  source: {
    email: '',
    fullEmail: '',
    fullMobile: '',
    mobile: '',
    uid: '',
  },

  onShow: function () {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  handleClickBtn() {
    if (!/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(this.data.account) && !/1\d{10}/.test(this.data.account)) {
      return wx.showToast({
        title: '账号格式似乎不正确',
        icon: 'none',
      });
    }
    wx.showLoading({
      title: '正在校验'
    });
    this.setData({
      loading: true,
    });
    api({
      url: 'user/forgetCheckAccount',
      data: {
        account: this.data.account
      }
    }).then((res) => {
      wx.hideLoading();
      this.setData({
        loading: false,
      });
      this.source = res.data;
      wx.navigateTo({
        url: '/pages/forgetPassword/selectChannel/selectChannel',
      });
    }).catch(() => {
      this.setData({
        loading: false,
      });
      wx.hideLoading();
    });
  },

  handleFieldInput(e) {
    this.setData({
      account: e.detail.value
    });
  },
})