// pages/collection/collection.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
import Dialog from '../../miniprogram_npm/@vant/weapp/dialog/dialog';
import Toast from '../../miniprogram_npm/@vant/weapp/toast/toast';
const APP = getApp();

Page({
  data: {
    theme: 'light',
    authorId: '',
    list: [],
    type: 1,
    show: false,
    actions: [{ name: '编辑', act: 'e' }, { name: '删除', act: 'd', color: '#f00' }]
  },
  current: 0,

  onLoad: function (options) {
    const TYPE = parseInt(options.type);
    this.setData({
      type: TYPE,
      list: options.authorId ? [] : APP.globalData.collection[TYPE === 1 ? 'glamour' : 'chaka'],
      authorId: options.authorId
    });
  },

  onShow() {
    if (this.data.authorId) {
      this.getAuthorData(this.data.authorId);
    } else {
      this.getData();
    }
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  getData() {
    APP.getCollection(this.data.type).then(res => {
      this.setData({
        list: res
      });
    });
  },

  // 获取作者收藏夹数据
  getAuthorData(authorId) {
    api({
      url: 'collection/authorFavoriteList',
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        type: this.data.type,
        authorId
      }
    }).then(res => {
      this.setData({
        list: res.data
      });
    });
  },

  // 新增收藏夹
  handleTapCreate() {
    wx.navigateTo({
      url: '/pages/collectionActions/collectionActions?type=' + this.data.type,
    });
  },

  // 收藏夹操作
  handleTapExtra(e) {
    const INDEX = e.currentTarget.dataset.index;
    this.current = INDEX;
    this.setData({
      show: true
    });
  },

  onSelect(e) {
    const ACT = e.detail.act;
    const CUR = this.data.list[this.current];
    if (ACT === 'e') {
      wx.navigateTo({
        url: '/pages/collectionActions/collectionActions?type=' + this.data.type + '&id=' + CUR.favoriteId + '&name=' + CUR.favoriteName,
      });
    } else {
      Dialog.confirm({
        title: '删除收藏夹',
        message: '确定要删除(' + CUR.favoriteName + ')收藏夹吗？'
      }).then(() => {
        wx.showToast({
          title: '正在删除',
          mask: true
        });
        this.deleteData(CUR.favoriteId);
      });
    }
  },

  deleteData(id) {
    api({
      url: 'collection/deleteFavorite',
      method: 'POST',
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        type: this.data.type,
        favoriteId: id
      }
    }).then(() => {
      wx.showToast({
        title: '删除成功',
      });
      APP.resetCollection(this.data.type === 1 ? 'glamour' : 'chaka');
      this.getData();
    }).catch(() => {
      wx.hideLoading();
    });
  },

  handleTapShowState(e) {
    const INDEX = e.currentTarget.dataset.index;
    const ITEM = this.data.list[INDEX];
    Dialog.confirm({
      title: (ITEM.isShow === 1 ? '隐藏' : '显示') + '收藏夹',
      message: '要改变收藏夹 ' + ITEM.favoriteName + ' 的私密状态吗？'
    }).then(() => {
      Toast.loading({
        message: '正在处理',
        forbidClick: true,
        duration: 0
      });
      api({
        url: 'collection/changeFavoriteShow',
        method: 'POST',
        data: {
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          type: this.data.type,
          favoriteId: ITEM.favoriteId,
          isShow: ITEM.isShow === 1 ? 0 : 1
        }
      }).then(() => {
        Toast.success('修改成功');
        APP.resetCollection(this.data.type === 1 ? 'glamour' : 'chaka');
        this.getData();
      }).catch(() => {
        Toast.clear();
      });
    });

  },

  onClose() {
    this.setData({
      show: false
    });
  },

  onShareAppMessage,
  onShareTimeline,
})