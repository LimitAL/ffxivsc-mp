// pages/index/components/Activity/Activity.js
import {
  api
} from "../../../../utils/http";
const APP = getApp();

Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  properties: {
    headHeight: { // 导航高度，凭此计算剩余可用空间
      type: Number,
      value: 0
    },
  },
  data: {
    globalEmpty: false,
    active: 1,
    swipers: [],
    recommendEventList: [null, null, null],
    recommendEventSkeleton: true,
    recommendEventEmpty: false,
    eventList: [null, null, null],
    eventSkeleton: true,
    eventEmpty: false,
  },
  methods: {
    // 加载页面数据
    async initData() {
      try {
        await this.getSwiperBanner();
        await this.getRecommendEventList();
        await this.getEventList();
        if (this.data.swipers.length === 0 && this.data.recommendEventEmpty && this.data.eventEmpty) {
          this.setData({
            globalEmpty: true
          });
        }
      } catch (e) {
        console.error(e);
      }
      const scroll = this.selectComponent('.scroll-view');
      scroll.loadingFinished();
    },
    // 获取全站轮播
    getSwiperBanner() {
      return new Promise((reslove, reject) => {
        api({
          url: 'index/indexBanner'
        }).then(res => {
          this.setData({
            swipers: res.data
          });
          reslove(res);
        }).catch(reject);
      });
    },
    // 获取推荐活动列表
    getRecommendEventList() {
      return new Promise((reslove, reject) => {
        api({
          url: 'event/recommendEventList'
        }).then(res => {
          this.setData({
            recommendEventList: res.data.list,
            recommendEventSkeleton: false,
            recommendEventEmpty: res.data.list.length === 0
          });
          reslove(res);
        }).catch(reject);
      });
    },
    // 获取活动列表
    getEventList() {
      return new Promise((reslove, reject) => {
        api({
          url: 'event/eventList',
          data: {
            uid: APP.globalData.userInfo.uid,
            type: this.data.active
          }
        }).then(res => {
          this.setData({
            eventList: res.data.list,
            eventSkeleton: false,
            eventEmpty: res.data.list.length === 0
          });
          wx.hideLoading();
          reslove(res);
        }).catch(e => {
          wx.hideLoading();
          reject(e);
        });
      });
    },
    // Tabs切换
    onTabChange(e) {
      wx.showLoading({
        title: '正在获取',
      });
      this.setData({
        active: e.detail.name,
      });
      this.getEventList();
    },
    // 点击查看活动详情
    handleTapActivity() {
      wx.navigateTo({
        url: '/pages/activityDetail/activityDetail'
      });
    }
  }
})