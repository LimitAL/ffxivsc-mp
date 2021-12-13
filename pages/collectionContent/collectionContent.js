// pages/collectionContent/collectionContent.js
import Toast from '../../miniprogram_npm/@vant/weapp/toast/toast';
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { getElemHeight } from '../../utils/util';
import { api } from "../../utils/http";
const APP = getApp();
const KEY_MAP = ['', 'glamour', 'chaka']

Page({
  data: {
    ready: false,
    authorId: '',
    headHeight: 0,
    list: [],
    finished: false,
    empty: false,
    type: 0,
    AD_SPACE: 0,
    loadFailADID: [],
    isEdit: false,
    favorite: [],
    collectionPosition: 'center',
    show: false,
    selectedItems: []
  },

  type: 1,
  id: 0,
  ad: 0,

  onLoad(options) {
    this.type = options.type;
    this.id = options.id;
    this.setData({
      type: parseInt(options.type),
      authorId: options.authorId,
      ready: true,
      AD_SPACE: options.authorId ? 12 : 18
    });
  },

  onShow() {
    if (!this.data.authorId) {
      APP.getCollection(this.data.type).then(res => {
        this.setData({
          favorite: res.filter(item => item.favoriteId !== parseInt(this.id))
        });
      });
    }
    // 获取导航高度
    getElemHeight('#header', this).then(height => {
      this.setData({
        headHeight: height,
      });
    }).catch(() => {
      console.log('未登录');
    });
  },

  handleGetData(e) {
    const OPT = this.options;
    let url, data = Object.assign({
      type: OPT.type,
      favoriteId: OPT.id,
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }, e.detail);
    if (this.data.authorId) {
      url = 'collection/authorFavoriteCollectionList';
      data.authorId = this.data.authorId;
    } else {
      url = 'collection/myFavoriteCollectionList';
    }
    api({
      url,
      data
    }).then(res => {
      const LIST = [];
      res.data[KEY_MAP[this.data.type]].list.forEach(item => {
        this.ad++;
        if (this.ad > this.data.AD_SPACE) {
          LIST.push(null);
          this.ad = 0;
        }
        LIST.push(item);
      });
      this.setData({
        list: e.detail.page === 1 ? LIST : this.data.list.concat(LIST),
        finished: res.data[KEY_MAP[this.data.type]].isLastPage,
        empty: e.detail.page === 1 && res.data[KEY_MAP[this.data.type]].list.length === 0
      }, () => {
        const scroll = this.selectComponent('.scroll-view');
        scroll.loadingFinished();
      });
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

  adLoadError(e) {
    const adid = e.currentTarget.dataset.adid;
    let loadFailADID = this.data.loadFailADID;
    loadFailADID.push(adid);
    this.setData({ loadFailADID });
  },

  handleTapItem(e) {
    const DATASET = e.currentTarget.dataset;
    if (this.data.isEdit) {
      let selectedItems = this.data.selectedItems;
      const INDEX = selectedItems.findIndex(item => item === DATASET.collectionid);
      if (INDEX > -1) {
        selectedItems.splice(INDEX, 1);
      } else {
        selectedItems.push(DATASET.collectionid);
      }
      this.setData({ selectedItems });
    } else {
      wx.navigateTo({
        url: '/pages/detail/detail?id=' + DATASET.id + '&type=' + DATASET.type,
      });
    }
  },

  handleTapCollectionAction(e) {
    const ID = e.currentTarget.id;
    Toast.loading({
      message: '正在处理',
      forbidClick: true,
      duration: 0
    });
    api({
      url: 'collection/moveFavoriteCollection',
      method: 'POST',
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        type: this.data.type,
        favoriteId: ID,
        collectionIds: this.data.selectedItems.join(',')
      }
    }).then(() => {
      Toast.success('移动成功');
      APP.resetCollection(this.data.type === 1 ? 'glamour' : 'chaka');
      this.triggerRefresh();
      this.setData({
        selectedItems: [],
        show: false,
        isEdit: false
      });
    }).catch(() => {
      Toast.clear();
    });
  },

  // 编辑模式切换
  handleSwitchEditState() {
    this.setData({ isEdit: !this.data.isEdit });
  },

  handleShowMoveModal() {
    this.handleSwitchShow();
  },

  handleSwitchShow() {
    this.setData({ show: !this.data.show });
  },

  onShareAppMessage,
  onShareTimeline,
})