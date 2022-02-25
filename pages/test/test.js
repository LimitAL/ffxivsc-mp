// pages/test/test.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },

  handleTapButton() {
    wx.navigateToMiniProgram({ // 4737876862178528 pages/index/index.html?blog_id=4740691236749842
      appId: 'wx9074de28009e1111', // LgsXjtHPV?type=comment%3Ftype%3Dcomment&jumpfrom=weibocom&display=0&retcode=6102
      path: '/pages/index/index?blog_id=LgsXjtHPV'
    });
  }
})