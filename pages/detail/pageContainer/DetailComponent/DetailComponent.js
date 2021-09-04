import {
  api
} from "../../../../utils/http";

// pages/detail/components/DetailComponent.js
const APP = getApp();
let startX = 0; // 手指初始坐标
let startY = 0;

const URL = {
  glamour: 'glamour/glamourInfo',
  chaka: 'chaka/chakaInfo'
};

Component({
  properties: {
    glamourId: {
      type: Number,
      value: 0,
      observer: function (val) {
        console.log(val);
        if (val) {
          this.getData(val);
        }
      }
    },
    type: {
      type: String,
      value: 'glamour'
    }
  },
  data: {
    data: null, // 幻化数据
    current: 0,
    bottom: 0, // 浮窗底部偏移量
    position: 0, // 当前滑动位置[0:信息位][1:道具位]
    windowHeight: 750, // 设备高度
  },
  lifetimes: {
    attached() {
      this.setData({
        windowHeight: APP.globalData.deviceInfo.windowHeight
      });
    }
  },
  methods: {
    getData(id) { // 获取幻化详情数据
      let data = {
        uid: APP.globalData.userInfo.uid
      };
      if (this.properties.type === 'glamour') {
        data.glamourId = id;
      } else {
        data.chakaId = id;
      }
      api({
        url: URL[this.properties.type],
        data
      }).then(res => {
        this.setData({
          data: res.data
        });
      });
    },
    // swiper切换
    handleSwiperChange(e) {
      this.setData({
        current: e.detail.current
      });
    },
    // 返回
    onClickLeft() {
      wx.navigateBack();
    },
    // 滑动相关
    onTouchStart(e) {
      startX = e.changedTouches[0].pageX;
      startY = e.changedTouches[0].pageY;
    },
    // onTouchmove
    onTouchmove(e) {
      // 计算移动距离
      const moveY = e.changedTouches[0].pageY - startY;
      if (this.data.position === 0 && moveY < 0 && moveY >= -300) {
        this.setData({
          bottom: -moveY + (this.data.position * APP.globalData.deviceInfo.windowHeight)
        });
      }
      if (this.data.position === 1 && moveY > 0 && moveY <= 300) {
        this.setData({
          bottom: -moveY + (this.data.position * APP.globalData.deviceInfo.windowHeight)
        });
      }
    },
    // onTouchEnd
    onTouchEnd(e) {
      if (
        (this.data.position === 0 && this.data.bottom >= 100) ||
        (this.data.position === 1 && this.data.bottom >= APP.globalData.deviceInfo.windowHeight - 100)
      ) {
        this.setData({
          bottom: APP.globalData.deviceInfo.windowHeight,
          position: 1
        })
      } else {
        this.setData({
          bottom: 0,
          position: 0
        });
      }
    }
  }
})