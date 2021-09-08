// pages/search/main/main.js

import { api } from "../../../utils/http";
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    key: '',
    chakaList: [],
    glamourList: [],
    itemList: [],
    globalEmpty: true
  },

  handleSearch() {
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
        chakaList: res.data.chakaList,
        glamourList: res.data.glamourList,
        itemList: res.data.itemList,
        globalEmpty: false
      });
      wx.hideLoading();
    }).catch(() => {
      wx.hideLoading();
    });
  },

  handleSearchChange(e) {
    this.setData({
      key: e.detail
    })
  }
})