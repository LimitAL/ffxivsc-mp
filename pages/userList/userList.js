// pages/userList/userList.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    headHeight: 30,
    uid: '',
    page: 1,
    isSelf: false,
    fork: {
      list: [],
      finished: false,
      empty: false
    },
    fans: {
      list: [],
      finished: false,
      empty: false
    },
    black: {
      list: [],
      finished: false,
      empty: false
    }
  },

  onLoad: function (options) {
    this.setData({
      page: parseInt(options.page),
      uid: options.id || APP.globalData.userInfo.uid,
      isSelf: options.id ? false : true
    });
  },

  onShow() {
    const tabs = this.selectComponent('.van-tabs');
    tabs.resize();
  },

  onUnload() {
    clearTimeout();
  },

  handleGetDataFork(e) {
    api({
      url: 'user/forkList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        authorId: this.data.uid
      }, e.detail)
    }).then(res => {
      this.setData({
        'fork.list': e.detail.page === 1 ? res.data.list : this.data.fork.list.concat(res.data.list),
        'fork.finished': res.data.isLastPage,
        'fork.empty': e.detail.page === 1 && res.data.list.length === 0
      }, () => {
        const scroll = this.selectComponent('.scroll-view-fork');
        scroll.loadingFinished();
      });
    });
  },
  handleGetDataFans(e) {
    api({
      url: 'user/fansList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        authorId: this.data.uid
      }, e.detail)
    }).then(res => {
      this.setData({
        'fans.list': e.detail.page === 1 ? res.data.list : this.data.fans.list.concat(res.data.list),
        'fans.finished': res.data.isLastPage,
        'fans.empty': e.detail.page === 1 && res.data.list.length === 0
      }, () => {
        const scroll = this.selectComponent('.scroll-view-fans');
        scroll.loadingFinished();
      });
    });
  },
  handleGetDataBlack(e) {
    api({
      url: 'user/blackList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        authorId: this.data.uid
      }, e.detail)
    }).then(res => {
      this.setData({
        'black.list': e.detail.page === 1 ? res.data.list : this.data.black.list.concat(res.data.list),
        'black.finished': res.data.isLastPage,
        'black.empty': e.detail.page === 1 && res.data.list.length === 0
      }, () => {
        const scroll = this.selectComponent('.scroll-view-black');
        scroll.loadingFinished();
      });
    });
  },

  // Tabs切换
  onTabChange(e) {
    this.setData({
      page: e.detail.name,
    });
  },

  // Swiper切换
  handleSwiperChange(e) {
    this.onTabChange({ detail: { name: e.detail.current + 1 } });
  },

  onShareAppMessage,
  onShareTimeline,

})