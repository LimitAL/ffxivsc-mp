// pages/detail/detail.js

import { api } from "../../utils/http";
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    glamourId: 0,
    type: 'glamour',
    favorite: [],
    subject: null,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    console.log('run', options);
    this.setData({
      glamourId: options.id,
      type: options.type || 'glamour'
    });
    if (APP.globalData.userInfo.uid) {
      APP.getCollection(this.data.type === 'glamour' ? 1 : 2).then(res => {
        this.setData({
          favorite: res
        });
      });
    }
  },
  handleCollectionChange() {
    APP.resetCollection(this.data.type);
  },

  handleSubmitSubject(e) {
    this.setData({
      subject: e.detail
    });
  },

  // 转发
  onShareAppMessage(e) {
    return {
      title: this.data.subject.title,
      path: '/pages/detail/detail?id=' + this.options.id + '&type=' + this.data.type,
    };
  },

  // 转发到朋友圈
  onShareTimeline(e) {
    return {
      title: this.data.subject.title,
      path: '/pages/detail/detail?id=' + this.options.id + '&type=' + this.data.type,
    };
  },

  // 转发成功回调
  onUserOpStatistic: function (e) {
    if (e.op == 'share' && APP.globalData.userInfo.uid) {
      api({
        url: 'glamour/glamourShare',
        method: 'POST',
        data: {
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          glamourId: this.data.subject.glamourId
        }
      });
    }
  }

})