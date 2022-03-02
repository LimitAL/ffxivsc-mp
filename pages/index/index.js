// index.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { getElemHeight } from '../../utils/util';
const APP = getApp();

Page({
  data: {
    uid: '',
    canIUsePageContianer: wx.canIUse('page-container'),
    active: 'recommend', // 当前激活标签
    actived: ['recommend'], // 已被激活的标签
    subActive: 0, // 当前激活推荐标签
    subActived: [0], // 已被激活的推荐标签
    headHeight: 91,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    pageContainerShow: false,
    forkQuery: {
      token: APP.globalData.userInfo.token,
    },
    duration: 500,
  },
  _active: 1,
  _subActive: 0,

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

  onShow() {
    this.setData({
      'forkQuery.token': APP.globalData.userInfo.token
    });
    const UID = this.data.uid;
    APP.getGlobalData().then(res => {
      this.setData({
        uid: res.uid,
        active: UID ? this.data.active : 'recommend',
        actived: UID ? this.data.actived : ['recommend'],
        duration: UID ? 500 : 0
      }, () => {
        this.setData({ duration: 500 });
      });
    }).catch(e => {
      this.setData({
        active: 'recommend',
        actived: ['recommend']
      });
      console.log('fail', e);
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
    // const offset = this.data.uid ? 0 : -1;
    if (e.detail.source) {
      console.log('handleSwiperChange', e.detail);
      this.onTabChange({ detail: { name: e.detail.currentItemId } });
    }
  },

  // Tabs点击
  onTapTabs(e) {
    console.log('tab', e);
    if (e.detail.name === this._active) {
      // 点击当前标签页，触发refresh
      let component;
      switch (this._active) {
      case 0:
        component = this.selectComponent('#scene-fork');
        break;
      case 1:
        this.onTabSubChange({ detail: { name: this._subActive } });
        break;
      case 2:
        component = this.selectComponent('#activity');
        break;
      default:
        return console.error('错误的ACTIVE');
      }
      component && component.triggerRefresh();
    }
  },

  // SubTabs切换
  onTabSubChange(e) {
    let actived = new Set(this.data.subActived);
    actived.add(e.detail.name);
    this.setData({
      subActive: e.detail.name,
      subActived: [...actived]
    }, () => {
      this._subActive = e.detail.name;
    });
  },

  // SubSwiper切换
  handleSubSwiperChange(e) {
    this.onTabSubChange({ detail: { name: e.detail.current } });
  },

  // SubTabs点击
  onTapSubTabs(e) {
    if (e.detail.name === this._subActive) {
      // 点击当前标签页，触发refresh
      let component;
      switch (this._subActive) {
      case 0:
        component = this.selectComponent('#glamour');
        break;
      case 1:
        component = this.selectComponent('#scene');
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