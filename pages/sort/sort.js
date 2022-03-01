// pages/sort/sort.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { getElemHeight } from '../../utils/util';
const APP = getApp();

Page({
  data: {
    uid: '',
    active: 0, // 当前激活标签
    actived: [0], // 已被激活的标签
    headHeight: 91,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    glamourQuery: {
      jobId: 0, // 职业ID
      jobType: 0, // 职业类型
      raceId: 0, // 种族ID
      sexId: 0, // 性别ID
      timeType: 0, // 时间排序方式 1二十四小时 2本周 3本月 默认0
      sortType: 0, // 排序方式 0时间 1收藏 2点赞 默认0
    },
    sceneQuery: {
      tagId: 0, // 标签ID
      styleId: 0, // 主题ID
      timeType: 0,
      sortType: 0,
    },
    // forkQuery: {
    //   token: APP.globalData.userInfo.token,
    // },
    tagLabel: '标签',
    activeId: null,

  },
  canIUsePageContianer: wx.canIUse('page-container'),
  needRefresh: false,
  _active: 0,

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

  onShow() {
    if (this.needRefresh) {
      const COMPONENT = this.selectComponent('#scene');
      COMPONENT.triggerRefresh();
      this.needRefresh = false;
    }
    this.setData({
      'forkQuery.token': APP.globalData.userInfo.token
    });
    APP.getGlobalData().then(res => {
      this.setData({
        uid: res.uid
      });
    }).catch(e => {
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

  // 切换标签事件
  handleTapSelectTag() {
    wx.navigateTo({
      url: '/pages/selectTag/selectTag'
    });
  },

  handleGlamourDropdownChange(e) {
    this.setData({
      glamourQuery: e.detail
    });
    const COMPONENT = this.selectComponent('#glamour');
    COMPONENT.triggerRefresh();
  },

  handleChakaDropdownChange(e) {
    this.setData({
      sceneQuery: e.detail
    });
    const COMPONENT = this.selectComponent('#scene');
    COMPONENT.triggerRefresh();
  },

  setTag(tagId, tagLabel) {
    this.setData({
      'sceneQuery.tagId': tagId,
      tagLabel: tagLabel
    });
    this.needRefresh = true;
  },

  handleClearTag() {
    this.setData({
      'sceneQuery.tagId': 0,
      tagLabel: '标签'
    });
    const COMPONENT = this.selectComponent('#scene');
    COMPONENT.triggerRefresh();
  },

  // Swiper切换
  handleSwiperChange(e) {
    this.onTabChange({ detail: { name: e.detail.current } });
  },

  // Tabs点击
  onTapTabs(e) {
    if (e.detail.name === this._active) {
      // 点击当前标签页，触发refresh
      let component;
      switch (this._active) {
      case 0:
        component = this.selectComponent('#glamour');
        break;
      case 1:
        component = this.selectComponent('#scene');
        break;
      case 2:
        component = this.selectComponent('#scene-fork');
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

  onShareAppMessage,
  onShareTimeline,
})