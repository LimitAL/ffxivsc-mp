// pages/search/recommendRaceRanking/recommendRaceRanking.js
Page({
  data: {
    label: '',
    id: 0,
    navHeight: 0
  },

  onLoad(options) {
    wx.setNavigationBarTitle({
      title: decodeURIComponent(options.label),
    });
    this.setData({
      options: decodeURIComponent(options.label),
      id: options.id
    });
  },

  onTabChange(e) {
    this.setData({
      active: e.detail.name
    });
  }
})