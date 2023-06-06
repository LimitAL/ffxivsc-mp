// pages/setting/setting.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
const APP = getApp();

Page({
  data: {
    show: false,
    value: true,
    actions: [{ name: '开启', value: true }, { name: '关闭', value: false }],
    version: APP.globalData.version || APP.globalData.envVersion
  },

  onShow() {
    this.setData({ value: APP.globalData.localSetting.setting.useOriginalInWiFi });
  },

  handleTapText() {
    wx.showToast({
      title: '还没有开通的功能',
      icon: 'none'
    });
  },

  // 退出系统
  handleTapExit() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: res => {
        if (res.confirm) {
          APP.resetUserInfo();
          wx.clearStorage({
            success: () => {
              wx.reLaunch({
                url: '/pages/index/index',
              });
            },
          });
        }
      }
    });
  },

  onSelect(e) {
    this.setData({ value: !e.detail.value });
    APP.globalData.localSetting.updateOriginalInWiFi(e.detail.value);
  },

  handleTapImageLoadSwitch() {
    this.setData({ show: true });
  },

  onClose() {
    this.setData({ show: false });
  },

  handleTapContact() {
    wx.navigateToMiniProgram({
      appId: 'wx9074de28009e1111',
      path: 'pages/profile/profile?nickname=光之收藏幻化站'
    });
  },

  handleTapCopyGroupNo() {
    wx.setClipboardData({
      data: '538931770',
      success: e => {
        if (e.errMsg.indexOf('ok') > -1) {
          wx.showToast({
            title: '已复制',
            icon: 'success'
          });
        }
      }
    })
  },

  onShareAppMessage,
  onShareTimeline,
})