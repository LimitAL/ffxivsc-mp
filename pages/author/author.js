// pages/author/author.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
Page({
  data: {
    uid: ''
  },
  userElement: null,
  loadInit: false,
  interval: null,

  onLoad: function (options) {
    this.setData({
      uid: options.id
    }, () => {
      this.userElement = this.selectComponent('#user');
      this.userComponentInit();
    });
  },

  onShow() {
    if (this.loadInit && !this.userElement) {
      this.userComponentInit();
    }
  },

  onHide() {
    this.loadInit = true;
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
      return this.userElement.init();
    } else {
      this.userElement = this.selectComponent('#user');
    }
    this.interval = setInterval(() => {
      if (this.userElement) {
        this.userElement.init();
        clearInterval(this.interval);
        this.interval = null;
      } else {
        this.userElement = this.selectComponent('#user');
      }
      console.log('interval');
    }, 500);
  },

  onShareAppMessage,
  onShareTimeline,
})