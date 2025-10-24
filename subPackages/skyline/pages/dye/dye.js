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
      this.handleGetData()
    })
    this.handleGetData()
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
      url: 'config/getColorConfig',
    }).then(res => {
      console.log('getDyes', res)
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