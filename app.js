// app.js
import field from './configs/field';

App({
  globalData: {
    userInfo: { // 用户基本信息
      uid: '',
      email: '',
      phone: '',
      avatar: '',
    },
    deviceInfo: {
      deviceOrientation: 'portrait', // 屏幕方向
      windowWidth: 375, // 设备窗口宽度
      windowHeight: 750, // 设备窗口高度
      span: 'xs', // 栅格类型
    },
  },
  onLaunch() {
    this.initDeviceInfo();
  },
  // 初始化、并重设设备信息
  initDeviceInfo() {
    // 取缓存设备信息
    wx.getStorage({
      key: field.DEVICE_INFO,
      success: e => {
        if (e.errMsg.indexOf('ok') > -1 && e.data) {
          this.globalData.deviceInfo = e.data;
        }
      }
    });
    wx.getSystemInfo({
      success: (result) => {
        this.globalData.deviceInfo = {
          deviceOrientation: result.deviceOrientation,
          windowWidth: result.windowWidth,
          windowHeight: result.windowHeight,
          span: this.getColSpan(result.windowWidth)
        };
        wx.setStorage({
          key: field.DEVICE_INFO,
          data: this.globalData.deviceInfo
        });
      }
    });
  },
  // 计算尺寸类型
  getColSpan(width) {
    if (width >= 1920) {
      return 'xl';
    }
    if (width >= 1200) {
      return 'lg';
    }
    if (width >= 992) {
      return 'md';
    }
    if (width >= 768) {
      return 'sm';
    }
    return 'xs';
  }
})