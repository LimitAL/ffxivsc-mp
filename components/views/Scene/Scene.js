// pages/index/components/Scene/Scene.js
import {
  api
} from '../../../utils/http.js';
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
      value: 'chaka/recommendChakaList'
    },
    extraData: { // 扩展查询参数
      type: Object,
      value: {}
    },
    imageKey: { // 图片Key
      type: String,
      value: 'images'
    }
  },
  data: {
    spanValue: {
      xs: 12,
      sm: 8,
      md: 6,
      lg: 4,
      xl: 4,
    },
    list: [
      [], // 第一列
      [], //第二列
    ], // 数据池
    heights: [0, 0], // 数据列长度
    finished: false,
    empty: false
  },
  lifetimes: {
    attached() {
      this.columnsPadding();
      // console.log(this.data.list, this.data.heights);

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
        const LIST = this.data.list;
        const HEIGHTS = this.data.heights;
        res.data.list.forEach(item => {
          const CURRENT = this.getMinPosition(HEIGHTS);
          // console.log(CURRENT, HEIGHTS);
          LIST[CURRENT].push(item);
          HEIGHTS[CURRENT] += item[this.properties.imageKey] ? item[this.properties.imageKey].imageHeight : 720;
        });
        this.setData({
          list: LIST,
          heights: HEIGHTS,
          finished: res.data.isLastPage,
          empty: e.detail.page === 1 && res.data.list.length === 0
        }, () => {
          const scroll = this.selectComponent('.scroll-view');
          scroll.loadingFinished();
          console.log(this.data);
        });
        // console.log(this.data.list, this.data.heights);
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
        heights: HEIGHTS
      });
    },
    getMinPosition(arr) { // 取数据列最小值的位置
      return arr.indexOf(Math.min(...arr));
    },
    triggerRefresh() {
      const scroll = this.selectComponent('.scroll-view');
      scroll.customRefresh();
    }
  }
})