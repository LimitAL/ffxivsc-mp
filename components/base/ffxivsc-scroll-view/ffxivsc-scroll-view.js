// components/base/ffxivsc-scroll-view/ffxivsc-scroll-view.js
import { apiError } from "../../../utils/monitor";
const APP = getApp();

Component({
  properties: {
    headHeight: { // 导航高度，本组件根据此高度计算剩余可用高度
      type: Number,
      value: 0
    },
    finished: { // 数据是否已结束
      type: Boolean,
      value: false
    },
    empty: { // 数据为空
      type: Boolean,
      value: false
    },
    immediateLoad: { // 是否在插入页面时立即出发一次load事件
      type: Boolean,
      value: true
    },
    pageSize: { // 每页数据量
      type: Number,
      value: 20
    }
  },
  data: {
    appPlatform: APP.globalData.appPlatform,
    threshold: 80, // 下拉阈值
    status: 0, // 控件状态 [0:等待][1:到达刷新阈值][2:刷新中]
    loading: true, // 加载状态
    refresherTriggered: false, // 下拉刷新状态 [0:等待] [1:正在下拉] [2:刷新中]
    error: false,
    _page: 1, // 页码
    _total: 0, // 总数据量
    _customLoadingToast: false,
    scrollToElementName: '',
    scrollToElement: '',
  },
  lifetimes: {
    attached() {
      this.setData({
        scrollToElementName: 'scroll-top-element-' + this.__wxExparserNodeId__
      });
      if (this.properties.immediateLoad) {
        this.triggerEvent('onload', {
          page: this.data._page,
          pageSize: this.properties.pageSize
        });
      } else {
        this.setData({ loading: false });
      }
    }
  },
  methods: {
    scrolltolower() { // 上拉触底
      if (!this.properties.finished && !this.data.loading) {
        this.setData({
          _page: ++this.data._page,
          loading: true,
        });
        this.triggerEvent('onload', {
          page: this.data._page,
          pageSize: this.properties.pageSize
        });
      }
    },
    refresherpulling(e) { // 下拉开始
      this.setData({
        status: e.detail.dy >= this.data.threshold ? 1 : 0
      });
    },
    refresherrefresh() { // 下拉刷新触发
      this.setData({
        _page: 1,
        refresherTriggered: true,
        status: 2
      });
      this.triggerEvent('onload', {
        page: this.data._page,
        pageSize: this.properties.pageSize
      });
    },
    customRefresh() { // 自定义刷新触发 ！需由上级组件触发
      // console.log('custom start');
      wx.showLoading({
        title: '正在获取'
      });
      this.setData({
        _page: 1,
        _customLoadingToast: true
      });
      this.triggerEvent('onload', {
        page: this.data._page,
        pageSize: this.properties.pageSize
      });
    },
    loadingFinished() { // 加载结束 ! 需由上级组件主动触发
      // console.log('finished custom');
      if (this.data._customLoadingToast) {
        wx.hideLoading();
      }
      this.setData({
        status: 0,
        loading: false,
        error: false,
        refresherTriggered: false,
        _customLoadingToast: false
      }, () => {
        if (this.data._page === 1) {
          this.setData({
            scrollToElement: this.data.scrollToElementName
          });
        }
      });
    },
    loadErrorTrigger(e) { // 加载出现错误 ! 需由上级组件主动触发
      this.setData({
        error: true,
        refresherTriggered: false,
        loading: false,
        _page: --this.data._page
      });
      apiError(e);
    }
  }
})