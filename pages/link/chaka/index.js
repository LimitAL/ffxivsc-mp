// pages/link/chaka/index.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
const APP = getApp();

Page({
  data: {
    headHeight: 0,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    sceneQuery: {
      glamourId: null,
      tagId: 0, // 标签ID
      styleId: 0, // 主题ID
      timeType: 0,
      sortType: 0,
    },
  },

  onLoad: function (options) {
    let resizableRPX = true;
    if (APP.globalData.deviceInfo.windowWidth >= 768) {
      resizableRPX = false;
      this.data.resizableRPX = false;
      this.data.span = APP.globalData.deviceInfo.span;
    };
    this.setData({
      'sceneQuery.glamourId': parseInt(options.id),
      resizableRPX
    });
    wx.setNavigationBarTitle({
      title: decodeURIComponent(options.title),
    });
  },

  onShareAppMessage,
  onShareTimeline,
})