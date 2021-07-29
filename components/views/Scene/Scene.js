// pages/index/components/Scene/Scene.js
// 演示用数据
const DEMO = [200, 163, 497, 188, 697, 168, 135, 498, 168, 974, 116, 879, 116, 799, 487, 649, 113, 168, 698, 135, 787];

Component({
  options: {
    styleIsolation: 'apply-shared'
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
    }
  },
  data: {
    refresherTriggered: false, // 下拉刷新状态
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
    heights: [0, 0] // 数据列长度
  },
  lifetimes: {
    attached() {
      this.columnsPadding();
      // console.log(this.data.list, this.data.heights);
      // 插入数据
      const LIST = this.data.list;
      const HEIGHTS = this.data.heights;
      DEMO.forEach(item => {
        const CURRENT = this.getMinPosition(HEIGHTS);
        // console.log(CURRENT, HEIGHTS);
        LIST[CURRENT].push(item);
        HEIGHTS[CURRENT] += item;
      });
      this.setData({
        list: LIST,
        heights: HEIGHTS
      });
      console.log(this.data.list);
    }
  },
  methods: {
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
    refresherrefresh(e) { // 下拉刷新触发
      this.setData({
        refresherTriggered: true
      });
      setTimeout(() => {
        this.setData({
          refresherTriggered: false
        });
      }, 1500);
    }
  }
})