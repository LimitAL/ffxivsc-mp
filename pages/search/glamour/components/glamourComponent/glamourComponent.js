// pages/search/glamour/glamourComponent/glamourComponent.js
import { api } from "../../../../../utils/http";
import log from "../../../../../utils/log";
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
    list: [],
    finished: false,
    empty: false,
    glamourQuery: {
      jobId: 0, // 职业ID
      jobType: 0, // 职业类型
      raceId: 0, // 种族ID
      sexId: 0, // 性别ID
      timeType: 0, // 时间排序方式 1二十四小时 2本周 3本月 默认0
      sortType: 0, // 排序方式 0时间 1收藏 2点赞 默认0
    },
  },

  methods: {
    handleGetData(e) {
      api({
        url: 'search/searchGlamourList',
        data: Object.assign({
          uid: APP.globalData.userInfo.uid,
          keyword: this.data.key
        }, e.detail, this.data.glamourQuery)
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
      if (!scroll) {
        wx.showModal({
          title: '刷新失败',
          content: '无法正常刷新数据，请返回首页重试',
          showCancel: false,
        });
        log.error('[搜索刷新故障]triggerRefresh', this.properties.key, JSON.stringify(this.data));
      } else {
        scroll.customRefresh();
      }
    },
  }
})