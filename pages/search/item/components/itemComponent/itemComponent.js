// pages/search/item/components/itemComponent/itemComponent.js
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
    authorId: '',
    headHeight: 40,
    list: [],
    finished: false,
    empty: false,
  },

  methods: {
    handleGetData(e) {
      api({
        url: 'search/searchItemList',
        data: Object.assign({
          uid: APP.globalData.userInfo.uid,
          keyword: this.data.key,
          searchType: -1
        }, e.detail)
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