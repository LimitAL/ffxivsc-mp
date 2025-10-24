import { api } from "../../../../utils/http";
const APP = getApp();
// 龙神
Page({
  data: {
    jobId: 0,
    raceId: 0,
    sexId: 0,
    currentOpretion: 0,
    keyword: '',
    list: [],
    finished: false,
    empty: true,
    loading: false,
  },
  _page: 1,

  onLoad(options) {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      this.setData(data)
    })
  },

  // 搜索道具
  handleGetData() {
    this.setData({
      loading: true
    });
    wx.showLoading({
      title: '正在搜索',
    });
    api({
      url: 'search/searchItemList',
      data: {
        uid: APP.globalData.userInfo.uid,
        keyword: this.data.keyword,
        category: this.data.currentOpretion,
        classJob: this.data.jobId,
        searchType: 1,
      }
    }).then(res => {
      this.setData({
        list: this._page === 1 ? res.data.list : this.data.list.concat(res.data.list),
        finished: res.data.isLastPage,
        loading: false,
        empty: res.data.size === 0 && res.data.pageNum === 1
      });
      if (this.data.empty) {
        wx.showToast({
          title: '没有搜索到符合条件的道具',
          icon: 'none'
        });
      }
      wx.hideLoading();
    }).catch(() => {
      this.setData({ loading: false })
      wx.hideLoading();
    });
  },

  handleTapItem(event) {
    const INDEX = event.currentTarget.dataset.index;
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.emit('acceptDataFromOpenedPage', { data: this.data.list[INDEX] })
    wx.navigateBack()
  }
})