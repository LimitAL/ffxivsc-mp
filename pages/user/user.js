// pages/user/user.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import log from "../../utils/log";
const APP = getApp();

Page({
  data: {
    uid: ''
  },
  userElement: null,
  isLoad: true, // 是否正在首次启动中
  interval: null,

  onLoad() {
    APP.getGlobalData().then(res => {
      this.setData({ uid: res.uid });
      this.userElement = this.selectComponent('#user');
      this.userComponentInit();
      this.isLoad = false;
    }).catch(e => {
      this.isLoad = false;
    });
  },

  onShow: function () {
    this.setData({ uid: APP.globalData.userInfo.uid });
    if (!this.isLoad && this.data.uid) {
      this.userComponentInit();
    }
  },

  onHide() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  },

  onUnload() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  },

  userComponentInit() {
    if (this.userElement) {
      return this.userElement.init(this.getAppRefreshFlagToArray());
    } else {
      this.userElement = this.selectComponent('#user');
    }
    this.interval = setInterval(() => {
      if (this.userElement) {
        this.userElement.init(this.getAppRefreshFlagToArray());
        clearInterval(this.interval);
        this.interval = null;
      } else {
        this.userElement = this.selectComponent('#user');
      }
      console.log('interval');
    }, 500);
  },

  // 获取全局数据中“数据更新标志位”，进行Object -> Array转换，并仅获取其中值为True的项
  getAppRefreshFlagToArray() {
    return Object.keys(APP.globalData.refreshFlag).filter(name => APP.globalData.refreshFlag[name]);
  },

  onPullDownRefresh() {
    APP.globalData.refreshFlag = {
      base: true,
      work: true,
      collection: true,
      tag: true,
    };
    if (this.userElement) {
      this.userElement.init();
    } else {
      wx.showToast({
        title: '关键组件未生成，请稍候再试',
        icon: 'none'
      });
      log.warn('[组件加载]个人中心', '关键组件未生成：userElement');
    }
  },

  onShareAppMessage,
  onShareTimeline,
})