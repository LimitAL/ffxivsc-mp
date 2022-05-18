// pages/search/recommend/recommend.js
Page({
  data: {
    navHeight: 66,
    active: 1
  },

  onShow() {
    const VAN_NAV_BAR = this.selectComponent('#van-nav-bar');
    this.setData({
      navHeight: VAN_NAV_BAR.data.height
    });
  },

  onTabChange(e) {
    this.setData({
      active: e.detail.name
    });
  }
})