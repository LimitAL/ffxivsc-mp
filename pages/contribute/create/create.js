// pages/contribute/create/create.js
import { getElemHeight } from '../../../utils/util';
const APP = getApp();

// 获取图片组件空数据结构 https://pic.imgdb.cn/item/610b8b085132923bf8058cba.png https://pic.imgdb.cn/item/611234265132923bf8427248.png https://pic.imgdb.cn/item/612c398744eaada7392a4121.png
function getBaseImages(dragId = 0) {
  return [{
    id: 0,
    dragId,
    url: '',
    cover: true
  }];
}

Page({
  data: {
    uid: '',
    // 自定义Tab相关参数
    active: 0,
    actived: [0], // 已被激活的标签
    headHeight: 91,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    // 数据字段
    title: '',
    description: '',
    eventTitle: '',
    eventId: 0,
    styleId: 0, // 摄影分类ID
    styleLabel: '', // 摄影分类文本
    tagId: 0, // 摄影标签ID
    tagLabel: '', // 摄影标签文本
    images: getBaseImages(),
  },
  onShow() {
    this.setData({
      uid: APP.globalData.userInfo.uid
    });
    APP.getGlobalData().then(res => {
      this.setData({
        uid: res.uid
      });
      // this.selectComponent('#user').init();
      this.init();
    }).catch(e => {
      console.log('fail', e);
    });
  },

  init() {
    let resizableRPX = true;
    if (APP.globalData.deviceInfo.windowWidth >= 768) {
      resizableRPX = false;
      this.data.resizableRPX = false;
      this.data.span = APP.globalData.deviceInfo.span;
    };
    // 获取导航高度
    getElemHeight('#ffxivsc-custom-header', this).then(height => {
      this.setData({
        headHeight: height,
        resizableRPX,
        span: APP.globalData.deviceInfo.span
      });
    });
  },

  // Tabs切换
  onTabChange(e) {
    let actived = new Set(this.data.actived);
    actived.add(e.detail.name);
    this.setData({
      active: e.detail.name,
      actived: [...actived],
      eventTitle: '',
      eventId: 0,
      images: getBaseImages()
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

  // 摄影分类选择
  handleChakaStyleSelect(e) {
    this.setData({
      styleId: e.detail.value,
      styleLabel: e.detail.name
    });
  },

  handleTapDraft() {
    wx.navigateTo({
      url: '/pages/contribute/draft/draft',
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
      styleId: 0, // 摄影分类ID
      styleLabel: '', // 摄影分类文本
      tagId: 0, // 摄影标签ID
      tagLabel: '', // 摄影标签文本
      images: getBaseImages(),
    });
  }
})