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
    active: 0,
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
    initData() {
      const scroll = this.selectComponent('.scroll-view');
      this.getActivityState().then(async () => {
        try {
          await this.getSwiperBanner();
          await this.getRecommendEventList();
          await this.getEventList();
        } catch (e) {
          console.log('活动接口列表异常', e);
          this.setData({
            globalEmpty: true
          });
        }
        scroll.loadingFinished();
      }).catch(e => {
        this.setData({
          globalEmpty: true
        });
        scroll.loadingFinished();
      });

    },
    // 获取全站活动状态
    getActivityState() {
      return new Promise((reslove, reject) => {
        api({
          url: 'event/hasEvent'
        }, false).then(res => {
          console.log(res);
          reslove(res);
        }).catch(reject);
      });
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
    handleTapActivity(e) {
      const DATASET = e.currentTarget.dataset;
      if (DATASET.type === 3 && DATASET.platform === 'weibo') {
        wx.navigateToMiniProgram({
          appId: 'wx9074de28009e1111',
          path: '/pages/index/index?blog_id=' + DATASET.launchparams
        });
      } else if (DATASET.type === 3 && DATASET.platform === 'web') {
        wx.navigateTo({
          url: '/pages/webview/webview?link=' + encodeURIComponent(DATASET.link) + '&title=' + encodeURIComponent(DATASET.eventTitle),
        });
      } else {
        wx.navigateTo({
          url: `/pages/activityDetail/activityDetail?id=${ DATASET.eventid }&type=${ DATASET.type }`
        });
      }
    },
  }
})