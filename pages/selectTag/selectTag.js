// pages/selectTag/selectTag.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    theme: 'light',
    showCreateBtn: false,
    isSearch: false,
    key: '',
    hotTags: [],
    hotLoading: true,
    hotEmpty: false,
    hotFinished: false,
    myTags: [],
    myLoading: true,
    myEmpty: false,
    myFinished: false,
    searchTags: [],
    searchLoading: true,
    searchEmpty: false,
    searchFinished: false
  },

  hotPage: 1,

  onLoad: function (options) {
    if (options.showBtn) {
      this.setData({ showCreateBtn: true });
    }
    this.getHotTags();
  },

  onShow() {
    this.getMyTags();
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  // 获取我创建的标签
  getMyTags() {
    api({
      url: 'chaka/myTagList',
      data: {
        sortType: 2,
        tagContent: this.data.key,
        uid: APP.globalData.userInfo.token,
        page: 1,
        pageSize: 9
      }
    }).then(res => {
      this.setData({
        myTags: res.data.list,
        myLoading: false,
        myEmpty: res.data.total === 0,
        myFinished: res.data.isLastPage
      });
    });
  },

  // 获取热门标签
  getHotTags() {
    wx.showLoading({
      title: '正在获取',
    });
    api({
      url: 'chaka/chakaTagList',
      data: {
        sortType: 2,
        tagContent: this.data.key,
        uid: APP.globalData.userInfo.token,
        page: this.hotPage,
        pageSize: 9
      }
    }).then(res => {
      this.setData({
        hotTags: res.data.list,
        hotLoading: false,
        hotEmpty: res.data.total === 0,
        hotFinished: res.data.isLastPage
      }, () => {
        wx.hideLoading();
      });
    }).catch(() => {
      wx.hideLoading();
    });
  },

  // 刷新热门标签
  handleRefresh() {
    if (this.data.hotFinished) {
      this.hotPage = 1;
    } else {
      this.hotPage++;
    }
    this.getHotTags();
  },

  handleKeyChange(e) {
    this.setData({
      key: e.detail
    });
  },

  handleTapSearch() {
    this.hotPage = 1;
    this.getHotTags();
    this.getMyTags();
    this.setData({
      isSearch: true
    });
  },

  handleSearch(e) {
    this.setData({
      key: e.detail,
    });
    this.handleTapSearch();
  },

  handleTapTag(e) {
    const ID = e.currentTarget.dataset.id;
    const NAME = e.currentTarget.dataset.name;
    const PAGES = getCurrentPages();
    const PrevPage = PAGES[PAGES.length - 2];
    if (PrevPage.setTag) {
      PrevPage.setTag(ID, NAME);
    } else {
      PrevPage.setData({
        tagId: ID,
        tagLabel: NAME
      });
    }
    wx.navigateBack();
  },

  handleClear() {
    const PAGES = getCurrentPages();
    const PrevPage = PAGES[PAGES.length - 2];
    PrevPage.setTag(0, '标签');
    wx.navigateBack();
  },

  handleCreateTag() {
    wx.navigateTo({
      url: '/pages/createChakaTag/createChakaTag'
    });
  },

  onShareAppMessage,
  onShareTimeline,
})