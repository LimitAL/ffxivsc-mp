// components/base/ffxivsc-scroll-view/ffxivsc-scroll-view.js
Component({
  properties: {
    headHeight: { // 导航高度，本组件根据此高度计算剩余可用高度
      type: Number,
      value: 0
    }
  },
  data: {
    threshold: 80, // 下拉阈值
    refresherTriggered: false, // ! 临时使用，实际开发应将此属性改由properties传入
    status: false, // 控件状态 [0:等待][1:到达刷新阈值][2:刷新中]
  },
  methods: {
    refresherpulling(e) { // 下拉开始
      this.setData({
        status: e.detail.dy >= this.data.threshold ? 1 : 0
      });
    },
    refresherrefresh(e) { // 下拉刷新触发
      this.setData({
        refresherTriggered: true,
        status: 2
      });
      setTimeout(() => {
        this.setData({
          refresherTriggered: false
        });
      }, 1500);
    }
  }
})