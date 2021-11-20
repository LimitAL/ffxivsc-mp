// index.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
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
  _active: 1,

  onLoad() {
    let resizableRPX = true;
    if (APP.globalData.deviceInfo.windowWidth >= 768) {
      // resizableRPX = false;
      // this.data.resizableRPX = false;
      this.data.span = APP.globalData.deviceInfo.span;
    };
    // 获取导航高度
    getElemHeight('#ffxivsc-custom-header', this).then(height => {
      this.setData({
        headHeight: height + 30,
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
    }, () => {
      this._active = e.detail.name;
    });
  },

  // Swiper切换
  handleSwiperChange(e) {
    this.onTabChange({ detail: { name: e.detail.current + 1 } });
  },

  // Tabs点击
  onTapTabs(e) {
    if (e.detail.name === this._active) {
      // 点击当前标签页，触发refresh
      let component;
      switch (this._active) {
      case 1:
        component = this.selectComponent('#glamour');
        break;
      case 2:
        component = this.selectComponent('#scene');
        break;
      case 3:
        component = this.selectComponent('#activity');
        break;
      default:
        return console.error('错误的ACTIVE');
      }
      component && component.triggerRefresh();
    }
  },

  // 扫码
  handleTapScan() {
    wx.scanCode({
      scanType: ['qrCode'],
      onlyFromCamera: false,
      success: res => {
        try {
          let user = JSON.parse(res.result);
          wx.navigateTo({
            url: '/pages/author/author?id=' + user.uid,
          });
        } catch (e) {
          wx.showModal({
            title: '无效的二维码',
            showCancel: false
          });
        }
      }
    });
  },

  // 窗口尺寸变更事件
  onResize(res) {
    APP.globalData.deviceInfo.onResize(res);
    this.setData({
      resizable: res.deviceOrientation === 'portrait' ? 0 : 1,
      span: APP.globalData.deviceInfo.span
    });
  },

  onShareAppMessage,
  onShareTimeline,
})