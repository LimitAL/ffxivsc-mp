// pages/collectionContent/collectionContent.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();
const KEY_MAP = ['', 'glamour', 'chaka']
// envVersion: APP.globalData.envVersion,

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
    loadFailADID: []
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

  onShareAppMessage,
  onShareTimeline,
})