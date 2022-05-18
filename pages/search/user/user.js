// pages/search/user/user.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
const APP = getApp();

Page({
  data: {
    theme: 'light',
    key: '',
  },
  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },
  onSearch(e) {
    this.setData({
      key: e.detail
    });
    const user = this.selectComponent('#user');
    user.triggerRefresh();
  },

  onShareAppMessage,
  onShareTimeline,
})