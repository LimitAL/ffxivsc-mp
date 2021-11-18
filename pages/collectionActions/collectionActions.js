// pages/collectionActions/collectionActions.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();

Page({
  data: {
    theme: 'light',
    type: 1,
    value: '',
    loading: false,
    id: 0,
    name: ''
  },

  onLoad(options) {
    let data = {
      type: parseInt(options.type)
    };
    if (options.id) {
      data.id = options.id;
      data.name = options.name;
    }
    this.setData(data);
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  handleInput(e) {
    this.setData({
      value: e.detail.value
    });
  },

  handleSubmit() {
    this.setData({
      loading: true
    });
    wx.showLoading({
      title: '正在提交'
    });
    let data = {
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token,
      type: this.data.type,
      favoriteName: this.data.value
    };
    if (this.data.id !== 0) {
      data.favoriteId = this.data.id;
    }
    api({
      url: 'collection/' + (this.data.id === 0 ? 'createFavorite' : 'editFavorite'),
      method: 'POST',
      data
    }).then(() => {
      APP.resetCollection(this.data.type === 1 ? 'glamour' : 'chaka');
      wx.hideLoading();
      wx.navigateBack();
    }).catch(() => {
      this.setData({
        loading: false
      });
      wx.hideLoading();
    });
  },

  onShareAppMessage,
  onShareTimeline,
})