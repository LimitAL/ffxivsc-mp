// index.js
import { getElemHeight } from '../../utils/util';
const APP = getApp();

Page({
  data: {
    canIUsePageContianer: wx.canIUse('page-container'),
    active: 1, // 当前激活标签
    actived: [1], // 已被激活的标签
    headHeight: 91,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    pageContainerShow: false
  },

  onLoad() {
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
    }).catch(() => {
      console.log('未登录');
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

  // Swiper切换
  handleSwiperChange(e) {
    this.onTabChange({ detail: { name: e.detail.current + 1 } });
  },

  // 窗口尺寸变更事件
  onResize(res) {
    console.log('resize', res);
  }
})