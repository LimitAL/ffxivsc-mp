
// pages/trend/list/collectionsMsgList/collectionsMsgList.js
import { api } from "../../../../utils/http";
const APP = getApp();

Page({
  data: {
    headHeight: 0,
    list: [],
    finished: false,
    empty: false
  },

  onLoad: function (options) {
    // this.handleGetData();
  },

  handleGetData(e) {
    api({
      url: 'message/collectionMessageList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token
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
  }
})