// pages/contribute/draftEdit/draftEdit.js
import { api } from "../../../utils/http";
const APP = getApp();

function getBaseImages() {
  return [{
    id: 0,
    dragId: 0,
    url: '',
    cover: true
  }];
}

Page({
  data: {
    draftId: 0,
    title: '',
    description: '',
    eventTitle: '',
    eventId: 0,
    images: getBaseImages(),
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
  },

  // 生成新的上传位
  generateImageItem() {
    return {
      id: 0,
      dragId: this.data.images.length,
      url: '',
      cover: false
    }
  },

  // 清空输入
  resetFileds() {
    this.setData({
      title: '',
      description: '',
      eventTitle: '',
      eventId: 0,
      images: getBaseImages(),
    });
  }
})