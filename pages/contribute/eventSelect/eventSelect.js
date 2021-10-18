// pages/contribute/eventSelect/eventSelect.js

import {
  api
} from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    list: [],
    desc: [],
    skeleton: true,
    current: -1
  },
  page: 1,
  pageSize: 20,

  onLoad: function (options) {
    this.getEventList();
  },

  // 获取活动列表
  getEventList() {
    api({
      url: 'event/eventList',
      data: {
        uid: APP.globalData.userInfo.uid,
        type: this.options.type,
        isSelectEvent: 1,
        page: this.page,
        pageSize: this.pageSize
      }
    }).then(res => {
      this.setData({
        list: res.data.list,
        skeleton: false
      });
    }).catch(() => {
      this.setData({
        skeleton: false
      });
    });
  },

  // 点击查看活动详情
  handleTapEvent(e) {
    this.setData({
      current: e.currentTarget.dataset.index,
      desc: this.data.list[e.currentTarget.dataset.index].eventRequire.split('\\n')
    });
  },

  // 确认参与活动
  handleTapConfirm() {
    const PAGES = getCurrentPages();
    const PrevPage = PAGES[PAGES.length - 2];
    PrevPage.setData({
      eventId: this.data.list[this.data.current].eventId,
      eventTitle: this.data.list[this.data.current].eventTitle
    });
    wx.navigateBack();
  }
});