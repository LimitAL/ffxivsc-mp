// pages/index/components/Home/Home.js
Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  /**
   * 组件的属性列表
   */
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
    hotItemSkeleton: false
  },

  /**
   * 组件的方法列表
   */
  methods: {

  }
})