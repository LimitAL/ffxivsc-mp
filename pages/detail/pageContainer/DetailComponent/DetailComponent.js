// pages/detail/components/DetailComponent.js
const APP = getApp();
let startX = 0; // 手指初始坐标
let startY = 0;

Component({
  properties: {

  },
  data: {
    current: 0,
    bottom: 0, // 浮窗底部偏移量
    position: 0, // 当前滑动位置[0:信息位][1:道具位]
    windowHeight: 750, // 设备高度
  },
  lifetimes: {
    attached() {
      this.setData({
        windowHeight: APP.globalData.deviceInfo.windowHeight
      })
    }
  },
  methods: {
    // swiper切换
    handleSwiperChange(e) {
      this.setData({
        current: e.detail.current
      });
    },
    // 返回
    onClickLeft() {
      // this.pageRouter.navigateBack();
      wx.navigateBack();
    },
    // 滑动相关
    // onTouchStart
    onTouchStart(e) {
      // console.log('start', e)
      startX = e.changedTouches[0].pageX;
      startY = e.changedTouches[0].pageY;
    },
    // onTouchmove
    onTouchmove(e) {
      // 计算移动距离
      // const moveX = e.changedTouches[0].pageX - startX;
      const moveY = e.changedTouches[0].pageY - startY;
      // console.log('move', moveX, moveY);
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
      // startX = e.changedTouches[0].pageX;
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