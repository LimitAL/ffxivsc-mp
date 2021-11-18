// pages/chakaByTag/chakaByTag.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();

Page({
  data: {
    headHeight: 40,
    authorId: null,
    ready: false,
    list: [],
    finished: false,
    empty: false,
    sceneQuery: {
      tagId: 0, // 标签ID
      styleId: 0, // 主题ID
      timeType: 0,
      sortType: 0,
    },
    hideControl: 'tag',
    canIUseAction: false,
    // ActionSheet
    show: false,
    actions: [
      { name: '编辑', action: 'e' },
      { name: '删除', action: 'd', color: '#f00' },
    ]
  },
  tagNameReset: null,

  onLoad: function (options) {
    let data = {
      authorId: options.authorId,
      ready: true,
      hideControl: options.hide || 'tag',
      canIUseAction: options.edit === '1'
    };
    if (options.hide === 'style') {
      data['sceneQuery.styleId'] = options.id;
    } else {
      data['sceneQuery.tagId'] = options.id;
    }
    this.setData(data);
    options.text && wx.setNavigationBarTitle({
      title: (options.hide === 'style' ? '分类：' : '标签：') + decodeURIComponent(options.text)
    });
  },

  onShow() {
    if (this.tagNameReset) {
      wx.setNavigationBarTitle({
        title: this.tagNameReset
      });
    }
  },

  handleGetData(e) {
    let data = Object.assign({
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }, e.detail, this.data.sceneQuery);
    api({
      url: 'chaka/filterChakaList',
      data
    }).then(res => {
      this.setData({
        list: e.detail.page === 1 ? res.data.list : this.data.list.concat(res.data.list),
        finished: res.data.isLastPage,
        empty: e.detail.page === 1 && res.data.list.length === 0
      }, () => {
        const scroll = this.selectComponent('.scroll-view');
        scroll.loadingFinished();
      });
    });
  },

  handleSelectActionSheet(e) {
    switch (e.detail.action) {
    case 'e':
      wx.navigateTo({
        url: '/pages/createChakaTag/createChakaTag?id=' + this.options.id + '&text=' + this.options.text,
      });
      break;
    case 'd':
      this.actionDeleteTag();
      break;
    default:
      console.error('未知操作！');
    }
  },

  // 删除标签
  actionDeleteTag() {
    wx.showModal({
      title: '删除标签',
      content: '确定要删除这个标签吗？',
      confirmColor: '#f00',
      confirmText: '确定删除',
      success: res => {
        if (res.confirm) {
          wx.showLoading({ title: '正在处理', mask: true });
          api({
            url: 'chaka/deleteTag',
            method: 'POST',
            data: {
              uid: APP.globalData.userInfo.uid,
              token: APP.globalData.userInfo.token,
              tagId: this.data.sceneQuery.tagId
            }
          }).then(() => {
            wx.showToast({
              title: '删除成功',
            });
            APP.globalData.refreshFlag.tag = true;
            setTimeout(() => {
              wx.navigateBack();
            }, 1500);
          }).catch(() => {
            wx.hideLoading();
          });
        }
      }
    });
  },

  handleTapAction() {
    this.setData({
      show: true
    });
  },

  handleGlamourDropdownChange(e) {
    this.setData({
      glamourQuery: e.detail
    });
    this.triggerRefresh();
  },

  triggerRefresh() {
    const scroll = this.selectComponent('.scroll-view');
    scroll.customRefresh();
  },

  handleTapActionSheetClose() {
    this.setData({
      show: false
    });
  },

  onShareAppMessage,
  onShareTimeline,
})