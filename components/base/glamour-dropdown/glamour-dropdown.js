// components/base/glamour-dropdown/glamour-dropdown.js
import {
  JOB,
  RACE,
  SEX,
  TIME,
  SORT
} from '../../../configs/options';

Component({
  properties: {
    glamourQuery: {
      type: Object
    }
  },

  data: {
    /* TreeSelect */
    jobOptions: JOB,
    mainActiveIndex: 0,
    mainActiveName: '职业',
    /* DropDown */
    raceOptions: RACE.map((item, index) => {
      return {
        text: item,
        value: index
      };
    }),
    sexOptions: SEX.map((item, index) => {
      return {
        text: item,
        value: index
      };
    }),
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
    onClickNav({
      detail = {}
    }) {
      this.setData({
        mainActiveIndex: detail.index || 0,
      });
    },

    onClickItem({
      detail = {}
    }) {
      this.setData({
        mainActiveName: detail.id === 0 && detail.type === 0 ? '职业' : detail.text
      });
      const COMPONENT = this.selectComponent('#dropdown-item');
      COMPONENT.toggle(false);
      this.handleSubmit({
        jobId: detail.id,
        jobType: detail.type,
      });
    },

    // 种族变更
    handleRaceChange(e) {
      this.handleSubmit({
        raceId: e.detail
      });
    },

    // 性别变更
    handleSexChange(e) {
      this.handleSubmit({
        sexId: e.detail
      });
    },

    // 排序变更
    handleSortChange(e) {
      this.handleSubmit({
        sortType: e.detail
      });
    },

    // 时间变更
    handleTimeChange(e) {
      this.handleSubmit({
        timeType: e.detail
      });
    },

    // 触发提交
    handleSubmit(obj) {
      this.triggerEvent('change', Object.assign({}, this.properties.glamourQuery, obj));
    }
  }
})