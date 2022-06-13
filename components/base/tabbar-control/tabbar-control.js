// components/base/tabbar-control/tabbar-control.js
const APP = getApp();
Component({
  properties: {

  },

  data: {
    appPlatform: '',
    actived: true
  },

  lifetimes: {
    attached() {
      this.setData({
        appPlatform: APP.globalData.appPlatform
      });
    }
  },

  methods: {
    handleTapSwitchTabBar() {
      this.data.actived ? wx.hideTabBar() : wx.showTabBar();
      this.setData({
        actived: !this.data.actived
      });
    }
  }
});