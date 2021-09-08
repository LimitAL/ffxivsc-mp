// pages/user/index/index.js
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    params: {
      avatar: '',
      nickname: '',
      signature: '',
      homePage: '',
      isDownload: 0,
      worldId: 0,
      characterName: '',
    }
  },
  onShow: function () {
    APP.getGlobalData().then(res => {
      console.log('show', res);
      this.setData({
        params: {
          avatar: res.avatar,
          nickname: res.nickname,
          signature: res.signature,
          homePage: res.homePage,
          worldId: res.worldId,
          characterName: res.characterName,
          isDownload: res.isDownload
        }
      });
    });
  },
  // 修改下载许可状态
  onDownloadChange(e) {
    this.updateUserinfo({
      isDownload: e.detail ? 1 : 0
    }).then(() => {
      this.setData({
        'params.isDownload': e.detail ? 1 : 0
      });
    });
  },
  updateUserinfo(data) {
    return new Promise((reslove, reject) => {
      wx.showLoading({
        title: '正在处理',
      });
      api({
        url: 'user/updateUserInfo',
        method: 'POST',
        data: Object.assign(this.data.params, data, {
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
        })
      }).then(res => {
        wx.showToast({
          title: res.message || '操作成功',
        });
        reslove(res);
      }).catch((e) => {
        wx.hideLoading();
        reject(e);
      });
    });
  },
  handleTapTest() {
    wx.showToast({
      title: '暂未开放的功能',
      icon: 'none'
    });
  },
})