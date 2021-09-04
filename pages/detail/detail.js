// pages/detail/detail.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    glamourId: 0,
    type: 'glamour'
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      glamourId: options.id,
      type: options.type || 'glamour'
    });
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

})