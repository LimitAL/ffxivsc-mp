import { api } from "../../../../utils/http";
const APP = getApp();

// pages/trend/list/appMsgList/appMsgList.js
Page({
  data: {
    list: [],
    finished: false,
    empty: false,
    skeleton: true
  },

  onLoad: function (options) {

  },

  handleGetData(e) {
    api({
      url: 'message/appMessageList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
      }, e.detail)
    }).then(res => {
      this.setData({
        list: e.detail.page === 1 ? res.data.list : this.data.list.concat(res.data.list),
        finished: res.data.isLastPage,
        empty: e.detail.page === 1 && res.data.list.length === 0,
        skeleton: false
      }, () => {
        const scroll = this.selectComponent('.scroll-view');
        scroll.loadingFinished();
      });
    });
  }
})