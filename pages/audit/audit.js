// pages/audit/audit.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
import { api } from "../../utils/http";
const APP = getApp();
const KEY_MAP = ['', 'glamour', 'chaka']

Page({
  data: {
    type: '',
    key: '',
    list: [],
    finished: false,
    empty: false,
  },

  onLoad(options) {
    this.setData({
      type: options.type,
      key: options.type + 'Id'
    });
  },

  handleGetData(e) {
    const OPT = this.options;
    const TYPE_ID = OPT.type === 'glamour' ? 1 : 2;
    let data = Object.assign({
      type: TYPE_ID,
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }, e.detail);
    api({
      url: 'audit/auditList',
      data
    }).then(res => {
      const LIST_OBJ = res.data[KEY_MAP[TYPE_ID]]
      if (LIST_OBJ) {
        this.setData({
          list: e.detail.page === 1 ? LIST_OBJ.list : this.data.list.concat(LIST_OBJ.list),
          finished: LIST_OBJ.isLastPage,
          empty: e.detail.page === 1 && LIST_OBJ.list.length === 0
        }, () => {
          const scroll = this.selectComponent('.scroll-view');
          scroll.loadingFinished();
        });
      } else {
        const scroll = this.selectComponent('.scroll-view');
        scroll.loadingFinished();
      }
    });
  },

  onShareAppMessage,
  onShareTimeline,
})