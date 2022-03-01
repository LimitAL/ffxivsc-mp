// pages/videoList/videoList.js
import { api } from "../../utils/http";
import { dec } from "../../utils/bilibili";

const APP = getApp();

Page({

  data: {
    ready: false,
    headHeight: 0,
    list: [],
    finished: false,
    empty: false,
  },

  onLoad() {
    this.setData({
      ready: true
    });
  },

  handleGetData(e) {
    api({
      url: 'video/getVideoList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        typeId: this.options.typeId,
        sortType: 0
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
  handleTapVideo(e) {
    const BVID = e.currentTarget.dataset.id;
    const timestamp = new Date().getTime();
    wx.navigateToMiniProgram({
      appId: 'wx7564fd5313d24844',
      path: `/pages/video/video?__preload_=${timestamp*10+3}&__key_=${timestamp*10+4}&avid=${dec(BVID)}`
    });
  }
})