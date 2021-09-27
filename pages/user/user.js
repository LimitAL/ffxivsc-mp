// pages/user/user.js
const APP = getApp();

Page({
  data: {
    uid: ''
  },
  userElement: null,
  isLoad: true,

  onLoad() {
    this.setData({
      uid: APP.globalData.userInfo.uid
    });
    APP.getGlobalData().then(res => {
      this.setData({
        uid: res.uid
      });
      this.userElement = this.selectComponent('#user');
      this.userElement.init(Object.keys(APP.globalData.refreshFlag).filter(name => APP.globalData.refreshFlag[name]));
      this.isLoad = false;
    }).catch(e => {
      console.log('fail', e);
    });
  },
  onShow: function () {
    !this.isLoad && this.userElement.init(Object.keys(APP.globalData.refreshFlag).filter(name => APP.globalData.refreshFlag[name]));
    // this.setData({
    //   uid: APP.globalData.userInfo.uid
    // });
    // APP.getGlobalData().then(res => {
    //   this.setData({
    //     uid: res.uid
    //   });
    //   this.userElement.init();
    // }).catch(e => {
    //   console.log('fail', e);
    // });
  },
})