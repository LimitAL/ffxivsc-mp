// pages/auditRules/auditRules.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";

Page({
  data: {
    list: []
  },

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

  onShareAppMessage,
  onShareTimeline,
})