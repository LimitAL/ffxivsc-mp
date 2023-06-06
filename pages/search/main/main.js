// pages/search/main/main.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    active: 1,
    resizableRPX: 1,
    pwidth: APP.globalData.deviceInfo.windowWidth,
    theme: 'light',
    numberSearchDialog: false,
    key: '',
    chakaList: [],
    glamourList: [],
    itemList: [],
    globalEmpty: true
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme,
    });
  },

  handleSearch() {
    if (this.data.key.trim().length === 0) {
      return wx.showToast({
        title: '至少输入一个字符',
        icon: 'none'
      });
    }
    if (/^\d+$/.test(this.data.key)) {
      this.setData({
        numberSearchDialog: true
      });
    } else {
      this.actionSearch();
    }
  },
  actionSearch() {
    wx.showLoading({
      title: '正在搜索',
    });
    api({
      url: 'search/search',
      data: {
        keyword: this.data.key,
        uid: APP.globalData.userInfo.uid
      }
    }).then(res => {
      this.setData({
        active: 1,
        chakaList: res.data.chakaList,
        glamourList: res.data.glamourList,
        itemList: res.data.itemList,
        globalEmpty: false,
        numberSearchDialog: false
      });
      wx.hideLoading();
    }).catch(() => {
      this.setData({
        numberSearchDialog: false
      });
      wx.hideLoading();
    });
  },

  // 快速前往指定投稿
  handleNavigator(e) {
    const TYPE = e.currentTarget.dataset.type;
    wx.navigateTo({
      url: '/pages/detail/detail?id=' + this.data.key + '&type=' + TYPE,
    });
  },

  handleSearchChange(e) {
    this.setData({
      key: e.detail.trim(),
      // chakaList: [],
      // glamourList: [],
      // itemList: [],
      // globalEmpty: true
    });
  },

  handleCloseDirectDialog() {
    this.setData({
      numberSearchDialog: false
    });
  },

  onTabsChange(e) {
    this.setData({
      active: e.detail.name
    });
  },

  onShareAppMessage,
  onShareTimeline,
})