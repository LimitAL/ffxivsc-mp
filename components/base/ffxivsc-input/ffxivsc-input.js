// components/ffxivsc-input/ffxivsc-input.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    label: {
      type: String,
      value: '标签'
    },
    placeholder: {
      type: String,
      value: ''
    },
    type: {
      type: String,
      value: 'text'
    },
    maxLength: {
      type: Number,
      value: 30
    },
    value: {
      type: String,
      value: ''
    },
    labelWidth: {
      type: Number,
      value: 50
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
    handleInput(e) {
      this.triggerEvent('input', e.detail);
    }
  }
})