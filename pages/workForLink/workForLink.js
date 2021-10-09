// pages/workForLink/workForLink.js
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

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      type: options.type,
      windowWidth: APP.globalData.deviceInfo.windowWidth
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  handleGetData(e) {
    let url, data = Object.assign({
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }, e.detail);
    const PAGES = getCurrentPages();
    const PrevPage = PAGES[PAGES.length - 2];
    if (this.options.type === 'glamour') {
      url = 'glamour/linkChakaList';
      data.glamourId = PrevPage.data.subject.glamourId;
    } else {
      url = 'chaka/linkGlamourList';
      data.chakaId = PrevPage.data.subject.chakaId;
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
    const PAGES = getCurrentPages();
    const PrevPage = PAGES[PAGES.length - 2];
    if (this.data.type === 'glamour') {
      url = 'glamour/linkChaka';
      data.glamourId = PrevPage.data.subject.glamourId;
      data.chakaIds = this.data.ids.join(',')
    } else {
      url = 'chaka/linkGlamour';
      data.chakaId = PrevPage.data.subject.chakaId;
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
  },

  handleSortEnd(e) {
    this.setData({
      ids: e.detail.listData.map(item => item.chakaId || item.glamourId)
    });
  }
})