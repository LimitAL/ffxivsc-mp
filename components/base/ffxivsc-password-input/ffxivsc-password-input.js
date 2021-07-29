// components/base/ffxivsc-password-input/ffxivsc-password-input.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {},

  /**
   * 组件的初始数据
   */
  data: {
    key: [1, 2, 3, 4, 5],
    cursor: 0,
    value: '',
    selection: 0,
    focus: true,
    error: true,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 数字输入
    handleInputNumber(e) {
      const NUM = e.detail.value;
      this.setData({
        error: false,
        value: NUM,
        focus: NUM.length !== 5,
        cursor: e.detail.cursor,
        selection: e.detail.cursor
      });
      if (NUM.length === 5) {
        // 触发下一步
        this.triggerEvent('submit', this.data.value);
        // this.handleSubmit()
      }
    },

    // 点击数字盒
    handleTapNumberBox() {
      // const INDEX = e.currentTarget.dataset.index;
      this.setData({
        value: '',
        focus: true,
        cursor: 0,
        selection: 0
      });
    },

    handleBlur() {
      this.setData({
        focus: false
      });
    },
  }
})