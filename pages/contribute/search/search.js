// pages/contribute/search/search.js
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    keyword: '',
    list: [],
    finished: false,
    empty: true,
  },
  currentOpretion: null, // 当前操作的部位
  classJob: null, // 当前职业
  prevPage: null, // 搭配页面实例

  onLoad(options) {
    this.setData({ keyword: options.keyword });
    const PAGES = getCurrentPages();
    this.prevPage = PAGES[PAGES.length - 2];
    this.currentOpretion = this.prevPage.data.currentOpretion;
    this.classJob = this.prevPage.data.jobClassJob;
  },

  // 触发搜索
  handleTapSearch(e) {
    this.setData({ keyword: e.detail });
    this.triggerRefresh();
  },

  // 搜索道具
  handleGetData(e) {
    this.setData({
      loading: true
    });
    wx.showLoading({
      title: '正在搜索',
    });
    api({
      url: 'search/searchItemList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        keyword: this.data.keyword,
        category: this.currentOpretion,
        classJob: this.classJob,
        searchType: 1,
      }, e.detail)
    }).then(res => {
      this.setData({
        list: e.detail.page === 1 ? res.data.list : this.data.list.concat(res.data.list),
        finished: res.data.isLastPage,
        loading: false,
        empty: res.data.size === 0 && res.data.pageNum === 1
      });
      if (this.data.empty) {
        wx.showToast({
          title: '没有搜索到符合条件的道具',
          icon: 'none'
        });
      }
      wx.hideLoading();
    }).catch(() => {
      wx.hideLoading();
    });
  },

  // 选定道具
  handleTapItem(e) {
    const SEARCH = this.prevPage.data.search;
    const DATASET = e.currentTarget.dataset;
    let items = this.prevPage.data.items;
    items[this.currentOpretion] = {
      itemId: DATASET.id,
      iconUrl: DATASET.icon,
      name: DATASET.name,
      color: SEARCH.color,
      colorId: SEARCH.colorId
    };
    this.prevPage.setData({
      items,
      'search.itemId': DATASET.id,
      'search.iconUrl': DATASET.icon,
      'search.item': DATASET.name
    });
    wx.navigateBack();
  },

  triggerRefresh() {
    const scroll = this.selectComponent('.scroll-view');
    scroll.customRefresh();
  },
})