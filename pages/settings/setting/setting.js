// pages/setting/setting.js
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {},
  handleTapText() {
    wx.showToast({
      title: '还没有开通的功能',
      icon: 'none'
    });
  },

  // 退出系统
  handleTapExit() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: res => {
        if (res.confirm) {
          APP.updateUserInfo({
            token: '',
            uid: '',
            email: '',
            phone: '',
            avatar: '',
            beCollectionNum: 0,
            beGreatNum: 0,
            collectionNum: 0,
            fansNum: 0,
            forkNum: 0,
            worksNum: 0,
            headImageUrl: 'http://static.arinsinfinity.com/ffxiv/ffxivsc/H87b0eeeb4c3344d6a908bda4947f578cg.jpg',
            name: '',
            nickname: '',
            homePage: '',
            worldId: 0,
            characterName: '',
            signature: '',
            isDownload: 0
          });
          wx.clearStorage({
            success: () => {
              wx.switchTab({
                url: '/pages/index/index',
              });
            },
          });
        }
      }
    });
  }
})