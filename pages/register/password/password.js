// pages/register/password/password.js
import { api } from "../../../utils/http";

Page({

  /**
   * 页面的初始数据
   */
  data: {
    pwd: '',
    pwdConfirm: '',
    loading: false
  },
  email: '',
  code: '',

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.email = options.email;
    this.code = options.code;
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
      title: '正在注册',
    });
    this.setData({
      loading: true
    });
    api({
      url: 'user/register',
      method: 'POST',
      data: {
        email: this.email,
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
          wx.navigateTo({
            url: '/pages/login/login',
          });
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