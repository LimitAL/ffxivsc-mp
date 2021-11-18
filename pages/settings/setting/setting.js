// pages/setting/setting.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
const APP = getApp();

Page({
  data: {
    version: APP.globalData.version || APP.globalData.envVersion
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
              wx.switchTab({
                url: '/pages/index/index',
              });
            },
          });
        }
      }
    });
  },

  onShareAppMessage,
  onShareTimeline,
})