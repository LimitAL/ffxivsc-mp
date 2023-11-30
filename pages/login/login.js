// pages/login/login.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();

Page({
  data: {
    theme: 'light',
    account: '',
    password: '',
    checked: false
  },

  onLoad() {
    // if (APP.globalData.envVersion === 'develop') {
    //   this.setData({
    //     account: 'ffxivsc',
    //     password: 'ffxivsc',
    //     checked: true
    //   });
    // }
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  handleSubmit() {
    if (!this.data.checked) {
      return wx.showToast({
        title: '请先查看并同意用户协议',
        icon: 'none'
      });
    }
    api({
      url: 'user/login',
      method: 'POST',
      data: {
        account: this.data.account,
        password: this.data.password
      }
    }).then(res => {
      APP.updateUserInfo(Object.assign(APP.globalData.userInfo, {
        uid: res.data.uid,
        token: res.data.token
      }));
      wx.switchTab({
        url: '/pages/index/index'
      });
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

  // 输入账号
  handleInputAccount(e) {
    this.setData({
      account: e.detail.value
    });
  },

  // 输入密码
  handleInputPassword(e) {
    this.setData({
      password: e.detail.value
    });
  },

  onShareAppMessage,
  onShareTimeline,
})