// pages/link/glamour/index.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
const APP = getApp();

Page({
  data: {
    headHeight: 0,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    glamourQuery: {
      chakaId: null,
      jobId: 0, // 职业ID
      jobType: 0, // 职业类型
      raceId: 0, // 种族ID
      sexId: 0, // 性别ID
      timeType: 0, // 时间排序方式 1二十四小时 2本周 3本月 默认0
      sortType: 0, // 排序方式 0时间 1收藏 2点赞 默认0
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
      'glamourQuery.chakaId': parseInt(options.id),
      resizableRPX
    });
    wx.setNavigationBarTitle({
      title: decodeURIComponent(options.title),
    });
  },
  onShareAppMessage,
  onShareTimeline,
})