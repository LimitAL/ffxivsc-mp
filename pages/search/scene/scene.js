// pages/search/scene/scene.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';

Page({
  data: {
    key: '',
  },

  onLoad: function (options) {
    wx.setNavigationBarTitle({
      title: options.key,
    });
    this.setData({
      key: options.key
    });
  },

  onShareAppMessage,
  onShareTimeline,
})