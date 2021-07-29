// pages/contribute/create/create.js
import {
  getElemHeight
} from '../../../utils/util';
const APP = getApp();

Page({
  data: {
    // 自定义Tab相关参数
    active: 0,
    actived: [0], // 已被激活的标签
    headHeight: 91,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    // 数据参数
    images: [{
      dragId: 0,
      url: '',
      cover: true
    }, {
      dragId: 1,
      url: '',
      cover: false
    }, {
      dragId: 2,
      url: '',
      cover: false
    }]
  },
  onLoad: function (options) {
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
      actived: [...actived]
    });
  },

  // 图片排序改变
  handleSortEnd(e) {
    const ITEMS = e.detail.listData.map((item, index) => {
      if (index === 0) {
        item.cover = true;
      } else {
        item.cover = false;
      }
      return item;
    });
    this.setData({
      images: ITEMS
    });
  }
})