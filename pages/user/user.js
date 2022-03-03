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

  onLoad() {
    // this.setData({
    //   uid: APP.globalData.userInfo.uid
    // });
    APP.getGlobalData().then(res => {
      this.setData({ uid: res.uid });
      this.userElement = this.selectComponent('#user');
      this.userElement.init(this.getAppRefreshFlagToArray());
      this.isLoad = false;
    }).catch(e => {
      console.log('fail', e);
      this.isLoad = false;
    });
  },
  onShow: function () {
    this.setData({ uid: APP.globalData.userInfo.uid });
    if (!this.isLoad && this.data.uid) {
      if (this.userElement) {
        this.userElement.init(this.getAppRefreshFlagToArray());
      } else {
        this.userElement = this.selectComponent('#user');
        this.userElement.init(this.getAppRefreshFlagToArray());
      }
    }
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