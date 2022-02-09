// pages/index/components/Glamour/Glamour.js
import { api } from '../../../utils/http.js';
import { spanValue } from '../../../configs/settings';
import { imageLoadError } from '../../../utils/monitor';
import { getImageUrl } from '../../../utils/util.js';
const APP = getApp();

Component({
  options: {
    styleIsolation: 'apply-shared',
    pureDataPattern: /^_/, // 指定所有 _ 开头的数据字段为纯数据字段
  },
  properties: {
    headHeight: { // 导航高度，凭此计算剩余可用空间
      type: Number,
      value: 0
    },
    resizable: { // 屏幕方向[0:纵向] [1:横向]
      type: Number,
      value: 0
    },
    resizableRPX: { // RPX兼容模式
      type: Boolean,
      value: true
    },
    span: { // 栅格类型
      type: String,
      value: 'xs'
    },
    url: { // 接口地址
      type: String,
      value: 'glamour/recommendGlamourList'
    },
    extraData: { // 扩展查询参数
      type: Object,
      value: {}
    },
    hasLastPage: { // 是否使用服务端返回的isLastPage字段判断是否为最后一页。设置为false时，无限刷新
      type: Boolean,
      value: true
    }
  },
  data: {
    spanValue,
    list: [],
    finished: false,
    empty: false,
    loadFailADID: []
  },
  scrollElement: null,
  lifetimes: {
    attached() {
      this.scrollElement = this.selectComponent('.scroll-view');
    }
  },
  methods: {
    handleGetData(e) {
      api({
        url: this.properties.url,
        data: Object.assign({
          uid: APP.globalData.userInfo.uid
        }, e.detail, this.properties.extraData)
      }).then(res => {
        const LIST = res.data.list.map(item => {
          item.coverUrl = getImageUrl(item.coverUrl);
          return item;
        });
        LIST.push(null);
        this.setData({
          list: e.detail.page === 1 ? LIST : this.data.list.concat(LIST),
          finished: this.properties.hasLastPage ? res.data.isLastPage : false,
          empty: e.detail.page === 1 && res.data.list.length === 0
        }, () => {
          this.scrollElement.loadingFinished();
        });
      }).catch(e => {
        this.scrollElement.loadErrorTrigger(e);
      });
    },
    triggerRefresh() {
      this.scrollElement.customRefresh();
    },
    adLoadError(e) {
      const adid = e.currentTarget.dataset.adid;
      let loadFailADID = this.data.loadFailADID;
      loadFailADID.push(adid);
      this.setData({ loadFailADID });
    },
    imageLoadError
  }
})