// pages/index/components/Activity/Activity.js
Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  properties: {
    headHeight: { // 导航高度，凭此计算剩余可用空间
      type: Number,
      value: 0
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    active: 1,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // Tabs切换
    onTabChange(e) {
      this.setData({
        active: e.detail.name,
      });
    },
    // 点击查看活动详情
    handleTapActivity() {
      wx.navigateTo({
        url: '/pages/activityDetail/activityDetail'
      });
    }
  }
})