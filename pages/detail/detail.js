// pages/detail/detail.js
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    glamourId: 0,
    type: 'glamour',
    favorite: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    console.log('run', options);
    this.setData({
      glamourId: options.id,
      type: options.type || 'glamour'
    });
    if (APP.globalData.userInfo.uid) {
      APP.getCollection(this.data.type === 'glamour' ? 1 : 2).then(res => {
        this.setData({
          favorite: res
        });
      });
    }
  },
  handleCollectionChange() {
    APP.resetCollection(this.data.type);
  }

})