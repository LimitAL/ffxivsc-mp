// pages/trend/trend.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
import { getElemHeight } from '../../utils/util';
const APP = getApp();

Page({
  data: {
    uid: '',
    active: 1,
    actived: [1], // 已被激活的标签
    headHeight: 91,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
  },
  messageElement: null,
  onShow: function () {
    this.setData({
      uid: APP.globalData.userInfo.uid
    });
    if (APP.globalData.userInfo.uid) {
      let resizableRPX = true;
      if (APP.globalData.deviceInfo.windowWidth >= 768) {
        resizableRPX = false;
        this.data.resizableRPX = false;
        this.data.span = APP.globalData.deviceInfo.span;
      };
      // 获取导航高度
      getElemHeight('#ffxivsc-custom-header', this).then(height => {
        this.setData({
          headHeight: height,
          resizableRPX,
          span: APP.globalData.deviceInfo.span
        });
      });
      this.messageElement = this.selectComponent('#message');
      this.messageElement.getData();
    }
  },
  // Tabs切换
  onTabChange(e) {
    let actived = new Set(this.data.actived);
    actived.add(e.detail.name);
    this.setData({
      active: e.detail.name,
      actived: [...actived]
    });
  },
  // 清空已读消息
  handleClickClear() {
    wx.showLoading({
      title: '正在处理',
    });
    api({
      url: 'message/clearMessage',
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
      }
    }).then(res => {
      wx.showToast({
        title: res.message,
        icon: 'none'
      });
      this.messageElement.getData();
    }).catch(() => {
      wx.hideLoading();
    });
  },

  onShareAppMessage,
  onShareTimeline,
})