// pages/search/item/item.js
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
  },

  onLoad: function (options) {
    wx.setNavigationBarTitle({
      title: options.key,
    });
    this.setData({
      key: options.key,
      ready: true
    });
  },

  handleGetData(e) {
    api({
      url: 'search/searchItemList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        keyword: this.data.key,
        searchType: -1
      }, e.detail)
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