import {
  api
} from "../../../../utils/http";
const APP = getApp();

// pages/index/components/Activity/Activity.js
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
    active: 1,
    swipers: [],
    recommendEventList: [null, null, null],
    recommendEventSkeleton: true,
    eventList: [null, null, null],
    eventSkeleton: true,
  },
  lifetimes: {
    attached() {
      this.getSwiperBanner();
      this.getRecommendEventList();
      this.getEventList();
    }
  },
  methods: {
    // 获取全站轮播
    getSwiperBanner() {
      api({
        url: 'index/indexBanner'
      }).then(res => {
        this.setData({
          swipers: res.data
        });
      });
    },
    // 获取推荐活动列表
    getRecommendEventList() {
      api({
        url: 'event/recommendEventList'
      }).then(res => {
        this.setData({
          recommendEventList: res.data.list,
          recommendEventSkeleton: false
        });
      });
    },
    // 获取活动列表
    getEventList() {
      api({
        url: 'event/eventList',
        data: {
          uid: APP.globalData.userInfo.uid,
          type: this.data.active
        }
      }).then(res => {
        this.setData({
          eventList: res.data.list,
          eventSkeleton: false
        });
        wx.hideLoading();
      }).catch(() => {
        wx.hideLoading();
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