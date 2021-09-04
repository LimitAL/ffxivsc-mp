import { api } from "../../../utils/http";
const APP = getApp();

// pages/contribute/draftEdit/draftEdit.js
Page({
  data: {
    draftId: 0,
    title: '',
    description: '',
    eventTitle: '',
    eventId: 0,
    images: [{
      dragId: 0,
      url: 'https://pic.imgdb.cn/item/610b8b085132923bf8058cba.png',
      cover: true
    }, {
      dragId: 1,
      url: '',
      cover: false
    }, {
      dragId: 2,
      url: '',
      cover: false
    }],
  },
  originData: null,
  onLoad: function (options) {
    const ID = parseInt(options.id);
    this.getInfo(ID);
  },

  getInfo(id) {
    wx.showLoading({
      title: '正在获取',
      mask: true
    });
    api({
      url: 'works/draftInfo',
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        draftId: id,
      }
    }).then(res => {
      let data = {
        draftId: id,
        title: res.data.title,
        description: res.data.description,
        images: this.data.images,
      };
      res.data.glamourUrls.forEach((item, index) => {
        data.images[index].url = item;
      });
      this.originData = res.data;
      this.setData(data, () => {
        wx.hideLoading();
      });
    }).catch(() => {
      wx.hideLoading();
    });
  },

  handleImageChange(e) {
    this.setData({
      images: e.detail
    });
  },

  // 输入字段
  handleInputField(e) {
    this.setData({
      [e.detail.key]: e.detail.value
    });
  }
})