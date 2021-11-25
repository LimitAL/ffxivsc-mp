// pages/reportAdditions/reportAdditions.js
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    content: '',
    remark: '',
    loading: false
  },

  onLoad: function (options) {
    this.setData({
      content: options.content
    });
  },

  handleSubmit() {
    this.setData({
      loading: true,
    });
    wx.showLoading({
      title: '正在提交'
    });
    api({
      url: 'report/sendReport',
      method: 'POST',
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        type: this.options.type,
        targetId: this.options.targetId,
        reasonId: this.options.reasonId,
        remark: this.data.remark,
      }
    }).then(() => {
      wx.showToast({
        title: '举报成功',
        icon: 'success'
      });
      setTimeout(() => {
        wx.navigateBack({
          delta: 3,
        });
      }, 1500);
    }).catch(() => {
      wx.hideLoading();
      this.setData({
        loading: true
      });
    });
  },

  onChange(e) {
    this.setData({
      remark: e.detail
    });
  },
})