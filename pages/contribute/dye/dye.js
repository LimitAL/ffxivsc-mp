// pages/contribute/dye/dye.js
import { api } from "../../../utils/http";

const STORAGE_KEY = 'ContributeDye';

Page({
  data: {
    history: [],
    subjects: []
  },
  currentOpretion: null, // 当前操作的部位
  prevPage: null, // 搭配页面实例

  onLoad(options) {
    const CURRENT = new Date().getTime();
    this.getStorage().then(res => {
      if (res.time + 86400000 > CURRENT) {
        this.setData({ history: res.history, subjects: res.subjects });
        this.selectComponent('#tabs').resize();
      } else {
        this.setData({ history: res.history });
        this.getDyeData();
      }
    }).catch(() => {
      this.getDyeData();
    });
    const PAGES = getCurrentPages();
    this.prevPage = PAGES[PAGES.length - 2];
    this.currentOpretion = this.prevPage.data.currentOpretion;
  },

  // 获取远程染剂数据
  getDyeData() {
    api({
      url: 'config/getColorConfig'
    }).then(res => {
      this.setData({ subjects: res.data });
      this.selectComponent('#tabs').resize();
      this.setStorage();
    });
  },

  // 获取本地缓存数据
  getStorage() {
    return new Promise((resolve, reject) => {
      wx.getStorage({
        key: STORAGE_KEY,
        success: res => {
          if (res.errMsg.indexOf('ok') > -1) {
            resolve(res.data);
          } else {
            reject(res);
          }
        },
        fail: reject
      });
    });
  },

  // 存储本地数据
  setStorage() {
    return new Promise((resolve, reject) => {
      wx.setStorage({
        key: STORAGE_KEY,
        data: {
          time: new Date().getTime(),
          history: this.data.history,
          subjects: this.data.subjects
        },
        success: resolve,
        fail: reject
      });
    });
  },

  // 选定数据源内染剂
  handleTapDye(e) {
    const DATASET = e.currentTarget.dataset;
    const DYE = this.data.subjects[DATASET.pindex].items[DATASET.index];
    this.handleDyeConfirm(DYE);
  },

  // 取消染色
  handleTapDyeCancel() {
    this.prevDataWrite({
      colorName: '',
      colorId: ''
    });
  },

  // 选定历史记录内染剂
  handleTapDyeOfHistory(e) {
    const DATASET = e.currentTarget.dataset;
    const DYE = this.data.history[DATASET.index];
    this.handleDyeConfirm(DYE);
  },

  // 染剂选定
  handleDyeConfirm(dye) {
    // 更新最近使用
    let history = this.data.history;
    const INDEX = history.findIndex(item => item.colorId === dye.colorId);
    if (INDEX > -1) {
      history.splice(INDEX, 1);
    }
    history.unshift(dye);
    history = history.slice(0, 30);
    this.setData({ history });
    this.setStorage().then(this.prevDataWrite.bind(this, dye)).catch(this.prevDataWrite.bind(this, dye));
  },

  // 染剂数据写入
  prevDataWrite(dye) {
    const SEARCH = this.prevPage.data.search;
    let items = this.prevPage.data.items;
    items[this.currentOpretion] = {
      itemId: SEARCH.itemId,
      iconUrl: SEARCH.iconUrl,
      name: SEARCH.item,
      color: dye.colorName,
      colorId: dye.colorId
    };
    this.prevPage.setData({
      items,
      'search.color': dye.colorName,
      'search.colcolorIdor': dye.colorId
    });
    wx.navigateBack();
  }
});