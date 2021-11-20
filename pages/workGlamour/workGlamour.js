// pages/workGlamour/workGlamour.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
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
    isVisibleOnly: 0,
    AD_SPACE: 0,
    loadFailADID: []
  },
  ad: 0,

  onLoad: function (options) {
    this.setData({
      authorId: options.authorId,
      isVisibleOnly: options.isVisibleOnly ? parseInt(options.isVisibleOnly) : 0,
      ready: true,
      AD_SPACE: options.authorId ? 12 : 18
    });
  },

  handleGetData(e) {
    let url, data = Object.assign({
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token,
      isVisibleOnly: this.data.isVisibleOnly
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
      const LIST = [];
      res.data.list.forEach(item => {
        this.ad++;
        if (this.ad > this.data.AD_SPACE) {
          LIST.push(null);
          this.ad = 0;
        }
        LIST.push(item);
      });
      this.setData({
        list: e.detail.page === 1 ? LIST : this.data.list.concat(LIST),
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

  handleTapItem(e) {
    const ID = e.currentTarget.dataset.id;
    if (this.data.isVisibleOnly === 1) {
      const PAGES = getCurrentPages();
      const PrevPage = PAGES[PAGES.length - 2];
      const ITEM = this.data.list.find(item => item.glamourId === ID);
      let list = PrevPage.data.list;
      let ids = PrevPage.data.ids;
      if (ids.indexOf(ID) > -1) {
        return wx.showModal({
          content: '这个作品已经在关联列表了',
          showCancel: false
        });
      }
      list.push(ITEM);
      ids.push(ID);
      PrevPage.setData({ list, ids });
      wx.navigateBack();
    } else {
      wx.navigateTo({
        url: '/pages/detail/detail?id=' + ID,
      });
    }
  },
  adLoadError(e) {
    const adid = e.currentTarget.dataset.adid;
    let loadFailADID = this.data.loadFailADID;
    loadFailADID.push(adid);
    this.setData({ loadFailADID });
  },
  onShareAppMessage,
  onShareTimeline,
})