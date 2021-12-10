// pages/contribute/workEdit/workEdit.js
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

const URL = {
  glamour: 'glamour/glamourInfo',
  chaka: 'chaka/chakaInfo'
};

Page({
  data: {
    workType: 'glamour',
    workId: 0,
    title: '',
    description: '',
    eventTitle: '',
    eventId: 0,
    styleId: 0, // 摄影分类ID
    styleLabel: '', // 摄影分类文本
    tagId: 0, // 摄影标签ID
    tagLabel: '', // 摄影标签文本
    images: getBaseImages(),
    ids: []
  },
  originData: null,
  onLoad: function (options) {
    const ID = parseInt(options.id);
    this.getInfo(ID);
    this.setData({
      workType: options.type
    });
  },

  getInfo(id) {
    wx.showLoading({
      title: '正在获取',
      mask: true
    });
    api({
      url: URL[this.options.type],
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        [this.options.type + 'Id']: id,
      }
    }).then(res => {
      let data = {
        workId: id,
        title: res.data.title,
        description: res.data.description,
        images: [],
        styleId: res.data.styleId, // 摄影分类ID
        styleLabel: res.data.styleName || '', // 摄影分类文本
        tagId: res.data.tagId, // 摄影标签ID
        tagLabel: res.data.tag || '', // 摄影标签文本
        eventTitle: res.data.eventInfo ? res.data.eventInfo.eventTitle : '',
        eventId: res.data.eventId,
      };
      if (res.data.images) {
        res.data.images.forEach((item, index) => {
          data.images.push(this.generateImageItem(index));
          data.images[index].url = item.imageUrl;
          data.images[index].id = item.imageId;
        });
      } else {
        res.data.glamourUrls.forEach((item, index) => {
          data.images.push(this.generateImageItem(index));
          data.images[index].url = item;
        });
      }
      data.images[0].cover = true;
      this.originData = res.data;
      this.setData(data, () => {
        wx.hideLoading();
      });
    }).catch((e) => {
      console.log(e);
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
  generateImageItem(dragId = this.data.images.length) {
    return {
      id: 0,
      dragId,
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
      styleId: 0, // 摄影分类ID
      styleLabel: '', // 摄影分类文本
      tagId: 0, // 摄影标签ID
      tagLabel: '', // 摄影标签文本
      images: getBaseImages(),
    });
  }
})