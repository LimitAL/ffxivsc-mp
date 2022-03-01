// components/base/glamour-dropdown/glamour-dropdown.js
import {
  JOB,
  RACE,
  SEX,
  TIME_TEXT_VALUE,
  SORT
} from '../../../configs/options';
const APP = getApp();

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
    timeOptions: TIME_TEXT_VALUE,
    sortOptions: SORT.map((item, index) => {
      return {
        text: item,
        value: index
      };
    })
  },

  lifetimes: {
    attached() {
      this.setData({
        jobOptions: APP.globalData.config.glamourFormConfig.getSearchOptions(),
        raceOptions: APP.globalData.config.glamourFormConfig.getSearchOptionsForRace(),
        sexOptions: APP.globalData.config.glamourFormConfig.getSearchOptionsForSex(),
        sortOptions: APP.globalData.config.glamourFormConfig.getSearchOptionsForSort(),
        timeOptions: APP.globalData.config.glamourFormConfig.getSearchOptionsForTime(),
      });
    }
  },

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