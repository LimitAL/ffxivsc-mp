// components/base/ffxivsc-protocol/ffxivsc-protocol.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    checked: {
      type: Boolean,
      value: false
    }
  },

  /**
   * 组件的初始数据
   */
  data: {

  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 切换协议许可状态
    onProtocolChange(e) {
      wx.showLoading({
        title: '正在处理',
      });
      this.triggerEvent('change', e.detail);
      console.log('triggerEvent');
    }
  }
})