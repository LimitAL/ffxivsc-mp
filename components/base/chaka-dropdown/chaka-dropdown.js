// components/base/chaka-dropdown/chaka-dropdown.js
import {
  TIME,
  SORT
} from '../../../configs/options';
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    sceneQuery: {
      type: Object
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
    })
  },

  /**
   * 组件的方法列表
   */
  methods: {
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