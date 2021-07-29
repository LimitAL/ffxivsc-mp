// pages/index/components/Glamour/Glamour.js
Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  properties: {
    headHeight: { // 导航高度，凭此计算剩余可用空间
      type: Number,
      value: 0
    },
    resizable: { // 屏幕方向[0:纵向] [1:横向]
      type: Number,
      value: 0
    },
    resizableRPX: { // RPX兼容模式
      type: Boolean,
      value: true
    }
  },
  data: {
    refresherTriggered: false, // 下拉刷新状态
  },
  methods: {
    
  }
})