// pages/author/author.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
Page({
  data: {
    uid: ''
  },
  userElement: null,
  loadInit: false,

  onLoad: function (options) {
    this.setData({
      uid: options.id
    }, () => {
      this.userElement = this.selectComponent('#user');
      this.userComponentInit();
    });
  },

  onHide() {
    this.loadInit = true;
  },

  onShow() {
    if (this.loadInit && this.userElement) {
      this.userComponentInit();
    }
  },

  userComponentInit() {
    if (this.userElement) {
      this.userElement.init();
    } else {
      setTimeout(() => {
        this.userElement = this.selectComponent('#user');
        this.userElement.init();
      }, 500);
    }
  },

  onShareAppMessage,
  onShareTimeline,
})