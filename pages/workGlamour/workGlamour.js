// pages/workGlamour/workGlamour.js
import { api } from "../../utils/http";
const APP = getApp();

Page({
  data: {
    authorId: null,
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

  onLoad: function (options) {
    this.setData({
      authorId: options.authorId,
      ready: true
    });
  },

  handleGetData(e) {
    let url, data = Object.assign({
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }, e.detail, this.data.glamourQuery);
    if (this.data.authorId) {
      url = 'works/authorGlamourList';
      data.authorId = this.data.authorId;
    } else {
      url = 'works/myGlamourList';
    }
    api({
      url,
      data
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
  }
})