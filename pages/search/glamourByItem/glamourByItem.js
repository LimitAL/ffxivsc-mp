// pages/search/glamourByItem/glamourByItem.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    key: '',
    ready: false,
    authorId: '',
    headHeight: 40,
    list: [],
    finished: false,
    empty: false,
    glamourQuery: {
      jobId: 0, // 职业ID
      jobType: 0, // 职业类型
      raceId: 0, // 种族ID
      sexId: 0, // 性别ID
      timeType: 0, // 时间排序方式 1二十四小时 2本周 3本月 默认0
      sortType: 0, // 排序方式 0时间 1收藏 2点赞 默认0
    },
  },
  customItemId: 0,

  onLoad: function (options) {
    wx.setNavigationBarTitle({
      title: options.key,
    });
    this.customItemId = options.id;
    this.setData({
      key: options.key,
      ready: true
    });
  },

  handleGetData(e) {
    api({
      url: 'search/searchItemGlamourList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        itemId: this.customItemId
      }, e.detail, this.data.glamourQuery)
    }).then(res => {
      this.setData({
        list: e.detail.page === 1 ? res.data.list : this.data.list.concat(res.data.list),
        finished: res.data.isLastPage,
        empty: e.detail.page === 1 && res.data.list.length === 0
      }, () => {
        const scroll = this.selectComponent('.scroll-view');
        scroll.loadingFinished();
      });
    });
  },

  handleGlamourDropdownChange(e) {
    this.setData({
      glamourQuery: e.detail
    });
    this.triggerRefresh();
  },

  triggerRefresh() {
    const scroll = this.selectComponent('.scroll-view');
    scroll.customRefresh();
  },

  onShareAppMessage,
  onShareTimeline,
})