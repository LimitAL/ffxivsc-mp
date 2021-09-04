// pages/workChaka/workChaka.js
import { api } from "../../utils/http";
const APP = getApp();

Page({
  data: {
    headHeight: 40,
    list: [],
    finished: false,
    empty: false,
    sceneQuery: {
      tagId: 0, // 标签ID
      styleId: 0, // 主题ID
      timeType: 0,
      sortType: 0,
    },
  },

  onLoad: function (options) {

  },

  handleGetData(e) {
    api({
      url: 'works/myChakaList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token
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
  }
})