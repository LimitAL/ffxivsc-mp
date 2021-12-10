// pages/workForLink/workForLink.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();

Page({
  data: {
    type: '',
    headHeight: 40,
    list: [],
    finished: false,
    empty: false,
    windowWidth: 375,
    extraNodes: [{
      type: "after",
      dragId: "plus",
      slot: "plus",
      fixed: true
    }],
    ids: [],
    loading: false
  },
  prevPage: null,
  isCreate: false,

  onLoad: function (options) {
    this.setData({
      type: options.type,
      windowWidth: APP.globalData.deviceInfo.windowWidth
    });
  },

  handleGetData(e) {
    let url, data = Object.assign({
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }, e.detail);
    const PAGES = getCurrentPages();
    this.prevPage = PAGES[PAGES.length - 2];
    this.isCreate = this.prevPage.is === 'pages/contribute/create/create';
    if (this.options.type === 'glamour') {
      url = 'glamour/linkChakaList';
      console.log(this.isCreate);
      data.glamourId = this.isCreate ? 0 : this.prevPage.data.subject.glamourId;
    } else {
      url = 'chaka/linkGlamourList';
      data.chakaId = this.isCreate ? 0 : this.prevPage.data.subject.chakaId;
    }
    data.ids = this.prevPage.data.ids ? this.prevPage.data.ids.join(',') : '';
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
        this.setData({
          ids: this.data.list.map(item => item.chakaId || item.glamourId)
        });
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

  // 添加作品到关联列表
  handleTapAdd() {
    let url;
    if (this.data.type === 'glamour') {
      url = '/pages/workChaka/workChaka?isVisibleOnly=1';
    } else {
      url = '/pages/workGlamour/workGlamour?isVisibleOnly=1';
    }
    wx.navigateTo({
      url,
    });
  },

  // 提交关联
  handleSubmit() {
    if (this.isCreate) {
      this.prevPage.setData({
        ids: this.data.ids
      });
      wx.navigateBack();
    } else {
      wx.showLoading({
        title: '正在处理',
        mask: true
      });
      this.setData({
        loading: true
      });
      let url, data = {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token
      };
      if (this.data.type === 'glamour') {
        url = 'glamour/linkChaka';
        data.glamourId = this.prevPage.data.subject.glamourId;
        data.chakaIds = this.data.ids.join(',')
      } else {
        url = 'chaka/linkGlamour';
        data.chakaId = this.prevPage.data.subject.chakaId;
        data.glamourIds = this.data.ids.join(',')
      }
      api({
        url,
        method: 'POST',
        data
      }).then(() => {
        wx.showToast({
          title: '提交成功！',
        });
        setTimeout(wx.navigateBack.bind(this, {}), 1500);
      }).catch(() => {
        this.setData({
          loading: false
        });
        wx.hideLoading();
      });
    }
  },

  handleSortEnd(e) {
    this.setData({
      ids: e.detail.listData.map(item => item.chakaId || item.glamourId)
    });
  },

  handleRemoveImage(e) {
    const KEY = e.detail.chakaId ? 'chakaId' : 'glamourId';
    const ID = e.detail[KEY];
    let ids = this.data.ids;
    let list = this.data.list;
    ids.splice(ids.findIndex(item => item === ID), 1);
    list.splice(list.findIndex(item => item[KEY] === ID), 1);
    this.setData({ ids, list });
  },

  onShareAppMessage,
  onShareTimeline,
})