// pages/collection/collection.js
import { api } from "../../utils/http";
import Dialog from '../../miniprogram_npm/@vant/weapp/dialog/dialog';
const APP = getApp();

Page({
  data: {
    list: [],
    type: 1,
    show: false,
    actions: [{ name: '编辑', act: 'e' }, { name: '删除', act: 'd', color: '#f00' }]
  },
  current: 0,

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      type: parseInt(options.type)
    })
  },

  onShow() {
    this.getData();
  },

  getData() {
    api({
      url: 'collection/myFavoriteList',
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        type: this.data.type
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
      this.getData();
    }).catch(() => {
      wx.hideLoading();
    });
  },

  onClose() {
    this.setData({
      show: false
    });
  }
})