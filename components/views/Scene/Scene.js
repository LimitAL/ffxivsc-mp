// pages/index/components/Scene/Scene.js
import { api } from '../../../utils/http.js';
import { spanValue } from '../../../configs/settings';
import { imageLoadError } from '../../../utils/monitor';
import { getImageUrl } from '../../../utils/util.js';
import log from '../../../utils/log.js';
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
      value: 'xs',
      observer: function (newVal) {
        if (this.data.list.length > 0) {
          console.log('栅格模式变更，重新构建数据。模式：', newVal);
          // 栅格模式变更，重新构建数据
          let list = []; // 二维数组解构
          this.data.list.forEach(item => {
            list.push(...item);
          });
          this.columnsPadding();
          this.reloadView({ detail: { page: null } }, list, this.data.finished, () => {
            // do something
          });
        }
      }
    },
    url: { // 接口地址
      type: String,
      value: 'chaka/recommendChakaList'
    },
    extraData: { // 扩展查询参数
      type: Object,
      value: {}
    },
    imageKey: { // 图片Key
      type: String,
      value: 'images'
    },
    hasLastPage: { // 是否使用服务端返回的isLastPage字段判断是否为最后一页。设置为false时，无限刷新
      type: Boolean,
      value: true
    }
  },
  data: {
    pwidth: APP.globalData.deviceInfo.windowWidth,
    spanValue,
    list: [
      [], // 第一列
      [], //第二列
    ], // 数据池
    finished: false,
    empty: false,
    loadFailADID: []
  },
  scrollElement: null,
  heights: [0, 0], // 数据列长度
  lifetimes: {
    attached() {
      this.columnsPadding();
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
        // 插入数据
        if (e.detail.page === 1) {
          this.columnsPadding();
        }
        this.reloadView(e, res.data.list, res.data.isLastPage);
      }).catch(e => {
        this.scrollElement.loadErrorTrigger(e);
      });
    },
    // 构建视图
    reloadView(e, list, isLastPage, callback = null) {
      const LIST = this.data.list;
      const HEIGHTS = this.heights;
      const KEY = this.properties.imageKey;
      list.forEach(item => {
        const CURRENT = this.getMinPosition(HEIGHTS);
        // console.log(item[KEY]);
        // console.log(CURRENT, JSON.stringify(this.heights), item[KEY].imageWidth, item[KEY].imageHeight);
        if (!item) return log.error('[摄影&关注加载]reloadView', 'forEach->item值为', item);
        const TargetKEY = item.images ? 'images' : item.coverImage ? 'coverImage' : 'coverUrl';
        if (TargetKEY === 'coverUrl') {
          item[TargetKEY] = getImageUrl(item[TargetKEY]);
        } else {
          item[TargetKEY].imageUrl = getImageUrl(item[TargetKEY].imageUrl);
        }
        // console.log(KEY, item[KEY].imageUrl);
        LIST[CURRENT].push(item);
        HEIGHTS[CURRENT] += item[KEY] ?
          this.getContentImageHeight(item[KEY].imageWidth, item[KEY].imageHeight) :
          this.getNormalHeight();
      });
      const CURRENT = this.getMinPosition(HEIGHTS);
      LIST[CURRENT].push(null);
      HEIGHTS[CURRENT] += this.getNormalHeight();
      this.heights = HEIGHTS;
      this.setData({
        list: LIST,
        finished: this.properties.hasLastPage ? isLastPage : false,
        empty: e.detail.page === 1 && list.length === 0
      }, () => {
        this.scrollElement.loadingFinished();
        callback && callback();
      });
    },
    columnsPadding() { // 列数\数据列长度填充
      const LIST = [];
      const HEIGHTS = [];
      const COL = 24 / this.data.spanValue[this.properties.span];
      for (let i = 0; i < COL; i++) {
        LIST.push([]);
        HEIGHTS.push(0);
      };
      this.setData({
        list: LIST,
        pwidth: APP.globalData.deviceInfo.windowWidth
      });
      this.heights = HEIGHTS;
    },
    getMinPosition(arr) { // 取数据列最小值的位置
      return arr.indexOf(Math.min(...arr));
    },
    getNormalHeight() {
      return this.data.pwidth / 24 * spanValue[this.properties.span] * 16 / 9;
    },
    getContentImageHeight(owidth, oheight, pwidth = this.data.pwidth, col = spanValue[this.properties.span]) {
      return oheight / owidth * ((pwidth / 24 - 2) * col) + 95;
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