// pages/settings/mobile/mobile.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
import { api } from "../../../utils/http";

const APP = getApp();

Page({
  data: {
    type: 'mobile', // 类型[mobile:手机号][email:邮箱]
    step: 0, // 当前状态 [0:展示状态][1:旧信息验证状态][2:新信息输入状态][3:新信息验证状态][4:变更完成状态]
    error: false,
    value: '',
    loading: false,
    cd: 60
  },
  interval: null,
  onLoad: function (options) {
    this.setData({
      type: options.type,
      value: APP.globalData.userInfo[options.type]
    });
  },
  onUnload() {
    clearInterval(this.interval);
  },
  // 转换到Step 1：发送旧设备验证请求，并切换到旧信息验证状态
  onTapChangeDevice() {
    // return wx.showToast({
    //   title: '暂时未开放',
    //   icon: 'none'
    // });
    this.setData({
      step: 2
    });
  },

  // 转换到Step 2：旧设备验证请求发送，成功后转换为新信息输入状态
  onTapDeviceValidate(e) {
    console.log('用户输入的验证码为：', e.detail);
    this.setData({
      loading: true,
      error: false
    });
    let url, params = {
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token,
      code: e.detail
    };
    if (this.data.type === 'mobile') {
      url = 'user/bindMobile';
      params.mobile = this.data.value;
    } else {
      url = 'user/bindEmail';
      params.email = this.data.value;
    }
    api({
      url,
      method: 'POST',
      data: params
    }).then(() => {
      let updated = {};
      updated[this.data.type] = this.data.value;
      APP.updateUserInfo(updated);
      this.setData({
        step: ++this.data.step,
        loading: false
      });
    }).catch(() => {
      this.setData({
        loading: false,
        error: true
      });
    });
  },

  // 转换到Step 3：新设备输入，转换为新设备验证码发送状态
  handleNewDeviceValidate() {
    this.setData({
      loading: true
    });
    let url, params = {
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token,
    };
    if (this.data.type === 'mobile') {
      url = 'sms/sendMobileCode';
      params.mobile = this.data.value;
      if (!/1\d{10}/.test(this.data.value)) {
        wx.showToast({
          title: '手机号格式不正确，请检查',
          icon: 'none'
        });
        return this.setData({ loading: false });
      }
    } else {
      url = 'sms/sendEmailCode';
      params.email = this.data.value;
      if (!/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(this.data.value)) {
        wx.showToast({
          title: '邮箱格式不正确，请检查',
          icon: 'none'
        });
        return this.setData({ loading: false });
      }
    }
    api({
      url,
      method: 'POST',
      data: params
    }).then(() => {
      this.setData({
        step: 3,
        loading: false
      });
      this.interval = setInterval(() => {
        if (this.data.cd > 0) {
          this.setData({
            cd: --this.data.cd
          });
        } else {
          clearInterval(this.interval);
        }
      }, 1000);
    }).catch(() => {
      this.setData({
        loading: false
      });
    });
  },

  // 字段输入
  handleValueInput(e) {
    this.setData({
      value: e.detail.value
    });
  },

  handleClickReturn() {
    wx.navigateBack({
      delta: 2,
    });
  },

  onShareAppMessage,
  onShareTimeline,
})