// pages/report/report.js
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    type: '1',
    targetId: '',
    list: []
  },
  onLoad: function (options) {
    this.setData({
      type: options.type || '1',
      targetId: options.targetId,
    });
    this.getList();
  },

  getList() {
    wx.showLoading({
      title: '正在获取',
    });
    api({
      url: 'report/reportReasonList',
      data: {
        type: this.data.type,
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token
      }
    }).then(res => {
      const DATA = {};
      const LIST = res.data.list;
      LIST.forEach(item => {
        if (DATA[item.label]) {
          DATA[item.label].push(item);
        } else {
          DATA[item.label] = [item];
        }
      });
      this.setData({
        list: Object.keys(DATA).map(key => {
          return {
            label: key,
            list: DATA[key]
          }
        })
      });
      wx.hideLoading();
    }).catch(() => {
      wx.hideLoading();
    });
  }
})