// pages/search/user/user.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    theme: 'light',
    key: '',
    list: [],
    finished: false,
    empty: false,
  },
  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },
  onSearch(e) {
    this.setData({
      key: e.detail
    });
    this.triggerRefresh();
  },
  handleGetData(e) {
    api({
      url: 'search/searchUserList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        name: this.data.key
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

  triggerRefresh() {
    const scroll = this.selectComponent('.scroll-view');
    scroll.customRefresh();
  },

  onShareAppMessage,
  onShareTimeline,

})