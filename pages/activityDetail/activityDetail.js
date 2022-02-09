// pages/activityDetail/activityDetail.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";

const APP = getApp();
const API_URL = [
  '',
  'event/eventGlamourList',
  'event/eventChakaList'
];
Page({
  data: {
    loading: true,
    data: null,
    list: [],
    time: 30 * 60 * 60 * 1000,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    eventRequire: [], // 活动要求（处理后）
    description: [], // 活动规则（处理后）
  },
  onLoad: function (options) {
    if (options.type === '3') {
      return wx.showModal({
        content: '这是一个来自站外的活动，暂时无法在小程序查看详情',
        confirmText: '返回',
        showCancel: false,
        success: wx.navigateBack.bind(this)
      });
    }
    this.getData();
    this.getWorkData();
    let resizableRPX = true;
    if (APP.globalData.deviceInfo.windowWidth >= 768) {
      resizableRPX = false;
      this.data.resizableRPX = false;
      this.data.span = APP.globalData.deviceInfo.span;
    };
    this.setData({
      resizableRPX,
      span: APP.globalData.deviceInfo.span
    });
  },

  // 获取活动基础数据
  getData() {
    api({
      url: 'event/eventInfo',
      data: {
        uid: APP.globalData.userInfo.uid,
        eventId: this.options.id,
        sortType: 1,
        page: 1,
        pageSize: 20
      }
    }).then(res => {
      this.setData({
        data: res.data,
        eventRequire: res.data.eventRequire.split(/\n/),
        description: res.data.description.split(/\n/),
        time: res.data.endTime ? (res.data.endTime * 1000) - new Date().getTime() : 0
      });
    });
  },

  // 获取活动作品数据
  getWorkData() {
    api({
      url: API_URL[this.options.type],
      data: {
        uid: APP.globalData.userInfo.uid,
        eventId: this.options.id,
        sortType: 1,
        page: 1,
        pageSize: 20
      }
    }).then(res => {
      // ! 需要做图片链接是否缩略处理，getImageUrl
      this.setData({
        list: res.data.list,
        finished: res.data.isLastPage,
        loading: false
      });
    });
  },

  onClickLeft() {
    wx.navigateBack();
  },

  onShareAppMessage,
  onShareTimeline,
});