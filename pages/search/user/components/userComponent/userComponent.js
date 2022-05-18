// pages/search/user/components/userComponents/userComponents.js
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
    },
    immediateLoad: {
      type: Boolean,
      value: true
    }
  },

  data: {
    list: [],
    finished: false,
    empty: false,
  },

  methods: {
    handleGetData(e) {
      api({
        url: 'search/searchUserList',
        data: Object.assign({
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          name: this.data.key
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

    triggerRefresh() {
      const scroll = this.selectComponent('.scroll-view');
      scroll.customRefresh();
    },
  }
})