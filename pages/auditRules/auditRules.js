// pages/auditRules/auditRules.js
import { api } from "../../utils/http"

Page({

  /**
   * 页面的初始数据
   */
  data: {
    list: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.showLoading({
      title: '正在获取',
    });
    api({
      url: 'cms/getRoleMenu',
      data: {
        type: options.type
      }
    }).then(res => {
      this.setData({
        list: res.data
      });
      wx.hideLoading();
    }).catch(() => {
      wx.hideLoading();
    })
  },

})