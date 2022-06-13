import field from '../configs/field';
import log from '../utils/log';

export class DeviceInfo {
  deviceOrientation = 'portrait'; // 屏幕方向
  windowWidth = 375; // 设备窗口宽度
  windowHeight = 750; // 设备窗口高度
  pixelRatio = 2;
  span = 'xs'; // 栅格类型
  theme = 'light'; // 当前主题模式

  constructor() {
    this.getStorage();
    this.getSystemInfo();
  }

  // 取缓存设备信息
  getStorage() {
    wx.getStorage({
      key: field.DEVICE_INFO,
      success: e => {
        if (e.errMsg.indexOf('ok') > -1 && e.data) {
          // log.info('[设备信息获取]LOG1', e.data);
          this.deviceOrientation = e.data.deviceOrientation;
          this.windowWidth = e.data.windowWidth;
          this.windowHeight = e.data.windowHeight;
          this.pixelRatio = e.data.pixelRatio;
          this.span = e.data.span;
          this.theme = e.data.theme;
        } else {
          log.warn('[设备信息获取]未能获取到设备信息', e)
        }
      },
      fail: err => {
        console.log(err);
        // log.warn('[设备信息获取]设备信息获取失败', err)
      }
    });
  }

  // 从微信API获取当前设备信息
  getSystemInfo() {
    wx.getSystemInfo({
      success: (result) => {
        // log.info('[设备信息获取]LOG2', result);
        this.setDeviceInfo({
          deviceOrientation: result.deviceOrientation,
          windowWidth: result.windowWidth,
          windowHeight: result.screenHeight,
          pixelRatio: result.pixelRatio,
          theme: result.theme
        });
      }
    });
  }

  // 变更设备信息，并保存到缓存内
  setDeviceInfo({ deviceOrientation, windowWidth, windowHeight, pixelRatio, theme }) {
    // log.info('[设备信息获取]LOG3', deviceOrientation, this.deviceOrientation);
    this.deviceOrientation = deviceOrientation || this.deviceOrientation;
    this.windowWidth = windowWidth || this.windowWidth;
    this.windowHeight = windowHeight || this.windowHeight;
    this.pixelRatio = pixelRatio || this.pixelRatio;
    this.span = this.getColSpan(windowWidth || this.windowWidth);
    this.theme = theme || this.theme || 'light';
    wx.setStorage({
      key: field.DEVICE_INFO,
      data: {
        deviceOrientation: this.deviceOrientation,
        windowWidth: this.windowWidth,
        windowHeight: this.windowHeight,
        pixelRatio: this.pixelRatio,
        span: this.span,
        theme: this.theme,
      }
    });
    wx.setTabBarStyle({
      backgroundColor: this.theme === 'light' ? '#fff' : '#212121',
      borderStyle: this.theme === 'light' ? 'black' : 'white'
    });
  }

  // 用户主题模式切换回调
  themeChange(e) {
    this.setDeviceInfo({
      deviceOrientation: this.deviceOrientation,
      windowWidth: this.windowWidth,
      windowHeight: this.windowHeight,
      pixelRatio: this.pixelRatio,
      theme: e.theme
    });
  }

  // 设备尺寸改变事件
  onResize(e) {
    // log.info('[设备信息获取]LOG4', e);
    this.deviceOrientation = e.deviceOrientation;
    this.windowHeight = e.size.windowHeight;
    this.windowWidth = e.size.windowWidth;
    this.span = this.getColSpan(e.size.windowWidth);
  }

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
}