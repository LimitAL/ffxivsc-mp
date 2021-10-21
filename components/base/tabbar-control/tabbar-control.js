// components/base/tabbar-control/tabbar-control.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    actived: true
  },

  /**
   * 组件的方法列表
   */
  methods: {
    handleTapSwitchTabBar() {
      this.data.actived ? wx.hideTabBar() : wx.showTabBar();
      this.setData({
        actived: !this.data.actived
      });
    }
  }
});