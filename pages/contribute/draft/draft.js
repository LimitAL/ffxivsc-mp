// pages/contribute/draft/draft.js
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    list: [],
    finished: false,
    empty: false
  },
  onShow() {
    const scroll = this.selectComponent('.scroll-view');
    scroll.customRefresh();
  },
  handleGetData(e) {
    const scroll = this.selectComponent('.scroll-view');
    api({
      url: 'works/draftList',
      data: Object.assign({
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
      }, e.detail)
    }).then(res => {
      this.setData({
        list: e.detail.page === 1 ? res.data.list : this.data.list.concat(res.data.list),
        finished: res.data.isLastPage,
        empty: e.detail.page === 1 && res.data.list.length === 0,
        skeleton: false
      }, () => {
        scroll.loadingFinished();
      });
    }).catch(() => {
      wx.navigateBack();
      scroll.loadingFinished();
    });
  },
  // 删除草稿
  handleTapDelete(e) {
    this.httpAction(e, 'works/deleteDraft', '删除');
  },
  // 发布草稿
  handleTapPublish(e) {
    this.httpAction(e, 'works/releaseDraft', '发布');
  },
  httpAction(e, url, label) {
    const ID = e.currentTarget.dataset.id;
    const INDEX = e.currentTarget.dataset.index;
    wx.showModal({
      title: label + '幻化草稿',
      content: `确定要${label}这个幻化草稿吗？`,
      success: res => {
        if (res.confirm) {
          wx.showLoading({
            title: '正在' + label,
          });
          api({
            url,
            method: 'POST',
            data: {
              uid: APP.globalData.userInfo.uid,
              token: APP.globalData.userInfo.token,
              draftId: ID
            }
          }).then(() => {
            APP.globalData.refreshFlag.work = true;
            const LIST = this.data.list;
            LIST.splice(INDEX, 1);
            this.setData({
              list: LIST
            }, () => {
              wx.showToast({
                title: label + '成功',
                icon: 'success'
              });
            });
            wx.hideLoading();
          }).catch(() => {
            wx.hideLoading();
          });
        }
      }
    });
  }
})