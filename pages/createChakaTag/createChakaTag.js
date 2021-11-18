// pages/createChakaTag/createChakaTag.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    theme: 'light',
    name: '',
    loading: false,
    isPrivate: 0,
    tagId: null,
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        tagId: parseInt(options.id),
        isPrivate: 1,
        name: decodeURIComponent(options.text)
      });
      wx.setNavigationBarTitle({ title: '编辑摄影标签' });
    }
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  handleClickBtn() {
    wx.showLoading({
      title: '正在提交',
    });
    this.setData({
      loading: true
    });
    let url, params = {
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token,
      tagName: this.data.name
    };
    if (this.data.tagId) {
      url = 'chaka/editTag';
      params.tagId = this.data.tagId;
    } else {
      url = 'chaka/createTag';
      params.isPrivate = this.data.isPrivate;
    }
    api({
      url,
      method: 'POST',
      data: params
    }).then(res => {
      wx.showToast({
        title: res.message || '操作成功'
      });
      const PAGES = getCurrentPages();
      const PrevPage = PAGES[PAGES.length - 2];
      if (this.data.tagId) {
        PrevPage.needRefresh = true;
      } else {
        PrevPage.tagNameReset = params.tagName;
      }
      APP.globalData.refreshFlag.tag = true;
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }).catch(() => {
      wx.hideLoading();
      this.setData({
        loading: false
      });
    });
  },

  handleNameInput(e) {
    this.setData({
      name: e.detail.value
    });
  },

  onIsPrivateChange(e) {
    this.setData({
      isPrivate: e.detail ? 1 : 0
    });
  },

  onShareAppMessage,
  onShareTimeline,
})