// components/base/chaka-dropdown/chaka-dropdown.js
import {
  TIME,
  SORT,
  CHAKA_STYLE
} from '../../../configs/options';

const STYLE_OPTIONS = CHAKA_STYLE.map(item => {
  return {
    text: item.name,
    value: item.value
  }
});
STYLE_OPTIONS.unshift({
  text: '全部',
  value: 0
});
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    sceneQuery: {
      type: Object
    },
    tagLabel: {
      type: String,
      value: '标签'
    },
    hiddenTag: {
      type: String,
      value: ''
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    timeOptions: TIME.map((item, index) => {
      return {
        text: item,
        value: index
      };
    }),
    sortOptions: SORT.map((item, index) => {
      return {
        text: item,
        value: index
      };
    }),
    styleOption: STYLE_OPTIONS,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    // 标签变更（摄影）提交到上一级处理
    onTapSelectTag() {
      this.triggerEvent('tapSelectTag');
    },

    // 标签变更（摄影）提交到上一级处理
    handleClearTag() {
      this.triggerEvent('clearTag');
    },

    // 分类变更（摄影）
    handleSceneStyleChange(e) {
      this.handleSubmit({
        styleId: e.detail
      });
    },

    // 排序变更（摄影）
    handleSceneSortChange(e) {
      this.handleSubmit({
        sortType: e.detail
      });
    },

    // 时间变更（摄影）
    handleSceneTimeChange(e) {
      this.handleSubmit({
        timeType: e.detail
      });
    },

    // 触发提交
    handleSubmit(obj) {
      this.triggerEvent('change', Object.assign({}, this.properties.sceneQuery, obj));
    }
  }
})