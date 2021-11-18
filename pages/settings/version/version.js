// pages/settings/version/version.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
const APP = getApp();

Page({
  data: {
    version: APP.globalData.version || APP.globalData.envVersion,
    loading: false
  },

  handleTapUpdate() {
    this.setData({
      loading: true
    });
    const self = this;
    const updateManager = wx.getUpdateManager();

    updateManager.onCheckForUpdate(function (res) {
      // 请求完新版本信息的回调
      if (!res.hasUpdate) {
        wx.showToast({
          title: '没有新的版本',
          icon: 'none'
        });
        self.setData({
          loading: false
        });
      }
    });

    updateManager.onUpdateReady(function () {
      wx.showModal({
        title: '更新提示',
        content: '新版本已经准备好，是否重启应用？',
        success: function (res) {
          if (res.confirm) {
            // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
            updateManager.applyUpdate()
          } else {
            self.setData({
              loading: false
            });
          }
        },
        fail: () => {
          wx.showToast({
            title: '新版本下载失败',
            icon: 'none'
          });
          self.setData({
            loading: false
          });
        }
      });
    });

    updateManager.onUpdateFailed(function () {
      // 新版本下载失败
      wx.showToast({
        title: '新版本下载失败',
        icon: 'none'
      });
      self.setData({
        loading: false
      });
    });
  },

  onShareAppMessage,
  onShareTimeline,
})