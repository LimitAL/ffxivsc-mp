// pages/user/user.js
const APP = getApp();

Page({
  data: {
    uid: ''
  },
  onShow: function () {
    this.setData({
      uid: APP.globalData.userInfo.uid
    });
    APP.getGlobalData().then(res => {
      this.setData({
        uid: res.uid
      });
      this.selectComponent('#user').init();
    }).catch(e => {
      console.log('fail', e);
    });
  },
})