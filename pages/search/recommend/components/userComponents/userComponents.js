// pages/search/recommend/components/userComponents.js
import { api } from "../../../../../utils/http"
const APP = getApp();

Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  properties: {
    navHeight: {
      type: Number,
      value: 66
    },
    extra: {
      type: Object,
      value: () => { return {} }
    },
    url: {
      type: String,
      value: ''
    },
    label: {
      type: String,
      value: '数量'
    }
  },

  data: {
    list: [],
    finished: false,
    empty: false
  },

  lifetimes: {
    attached() {
      this.triggerRefresh();
    }
  },

  methods: {
    handleGetData(e) {
      api({
        url: this.data.url,
        data: Object.assign({
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
        }, this.data.extra, e.detail)
      }).then(res => {
        this.setData({
          list: e.detail.page === 1 ? res.data.list : this.data.list.concat(res.data.list),
          finished: res.data.isLastPage,
          empty: e.detail.page === 1 && res.data.list.length === 0
        }, () => {
          const scroll = this.selectComponent('.scroll-view');
          scroll.loadingFinished();
        });
        console.log(this.data.list);
      });
    },

    triggerRefresh() {
      const scroll = this.selectComponent('.scroll-view');
      scroll.customRefresh();
    },
  }
})