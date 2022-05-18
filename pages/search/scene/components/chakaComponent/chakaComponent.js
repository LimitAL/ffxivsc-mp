// pages/search/scene/components/chakaComponent/chakaComponent.js
import { api } from "../../../../../utils/http";
const APP = getApp();

Component({
  options: {
    styleIsolation: 'apply-shared'
  },

  properties: {
    key: {
      type: String,
      value: ''
    },
    headHeight: {
      type: Number,
      value: 0
    }
  },

  data: {
    list: [],
    finished: false,
    empty: false,
    sceneQuery: {
      tagId: 0, // 标签ID
      styleId: 0, // 主题ID
      timeType: 0,
      sortType: 0,
    },
  },

  methods: {
    handleGetData(e) {
      api({
        url: 'search/searchChakaList',
        data: Object.assign({
          uid: APP.globalData.userInfo.uid,
          keyword: this.data.key
        }, e.detail, this.data.sceneQuery)
      }).then(res => {
        this.setData({
          list: e.detail.page === 1 ? res.data.list : this.data.list.concat(res.data.list),
          finished: res.data.isLastPage,
          empty: e.detail.page === 1 && res.data.list.length === 0
        }, () => {
          const scroll = this.selectComponent('.scroll-view');
          scroll.loadingFinished();
        });
      });
    },

    handleGlamourDropdownChange(e) {
      this.setData({
        glamourQuery: e.detail
      });
      this.triggerRefresh();
    },

    triggerRefresh() {
      const scroll = this.selectComponent('.scroll-view');
      scroll.customRefresh();
    },
  }
})