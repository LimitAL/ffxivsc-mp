// components/views/User/components/ContentWrapper/ContentWrapper.js
import { imageLoadError } from '../../../../../utils/monitor';

Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  properties: {
    list: {
      type: Array,
      value: []
    },
    mkey: {
      type: String,
      value: 'glamourId'
    },
    type: {
      type: String,
      value: 'glamour'
    },
    idStr: {
      type: String,
      value: 'glamourId'
    },
    height: {
      type: String
    },
    fit: {
      type: String,
      value: 'widthFix'
    },
    title: {
      type: String,
      value: '幻化'
    },
    navigator: {
      type: String
    },
    loading: {
      type: Boolean,
      value: false
    },
    userType: {
      type: String,
      value: 'author',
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
    handleTapCreateTag() {
      wx.navigateTo({
        url: '/pages/createChakaTag/createChakaTag'
      });
    },
    imageLoadError
  }
})