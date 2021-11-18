// pages/workTag/workTag.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();

Page({
  data: {
    authorId: null,
    ready: false,
    headHeight: 64,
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
  needRefresh: false,
  scroll: null,

  onLoad: function (options) {
    this.setData({
      authorId: options.authorId,
      ready: true
    });
    this.scroll = this.selectComponent('.scroll-view');
  },

  onShow() {
    if (this.needRefresh) {
      this.scroll.customRefresh();
    }
  },

  handleGetData(e) {
    let url, data = Object.assign({
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }, e.detail, this.data.sceneQuery);
    if (this.data.authorId) {
      url = 'works/authorTagList';
      data.authorId = this.data.authorId;
    } else {
      url = 'works/myTagList';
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
        this.scroll.loadingFinished();
        this.needRefresh = false;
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
    this.scroll.customRefresh();
  },

  handleTapCreateTag() {
    wx.navigateTo({
      url: '/pages/createChakaTag/createChakaTag'
    });
  },
  
  onShareAppMessage,
  onShareTimeline,
})