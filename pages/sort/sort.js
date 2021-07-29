// pages/sort/sort.js
import {
  getElemHeight
} from '../../utils/util';
import {
  JOB
} from '../../configs/options';
const APP = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    active: 0, // 当前激活标签
    actived: [0], // 已被激活的标签
    headHeight: 91,
    resizable: 0, // 屏幕方向 [0:纵向] [1:横向]
    resizableRPX: true, // RPX兼容模式
    span: 'xs', // 栅格类型
    /* TreeSelect */
    jobOptions: JOB,
    mainActiveIndex: 0,
    activeId: null,
    /* DropDown */
    race: 0,
    raceOptions: [{
      text: '种族',
      value: 0
    }],
    sex: 0,
    sexOptions: [{
      text: '性别',
      value: 0
    }],
    sort: 0,
    sortOptions: [{
      text: '排序',
      value: 0
    }]
  },
  canIUsePageContianer: wx.canIUse('page-container'),

  /**
   * 生命周期函数--监听页面加载
   */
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

  onClickNav({
    detail = {}
  }) {
    this.setData({
      mainActiveIndex: detail.index || 0,
    });
  },

  onClickItem({
    detail = {}
  }) {
    const activeId = this.data.activeId === detail.id ? null : detail.id;
    this.setData({
      activeId
    });
  },
})