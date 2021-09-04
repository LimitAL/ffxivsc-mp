// app.js
import field from './configs/field';
import {
  getColSpan
} from './utils/util';
import {
  api
} from './utils/http';

const CHECK = true;

App({
  globalData: {
    userInfo: { // 用户基本信息
      token: '',
      uid: '',
      email: '',
      phone: '',
      avatar: '',
      beCollectionNum: 0,
      beGreatNum: 0,
      collectionNum: 0,
      fansNum: 0,
      forkNum: 0,
      worksNum: 0,
      headImageUrl: 'http://static.arinsinfinity.com/ffxiv/ffxivsc/H87b0eeeb4c3344d6a908bda4947f578cg.jpg',
      name: '',
      signature: ''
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
    this.checkSessionToLogin();
  },
  // 获取全局数据
  getGlobalData() {
    return new Promise((reslove) => {
      if (this.globalData.userInfo.uid) {
        reslove(this.globalData.userInfo);
      } else {
        return this.checkSessionToLogin;
      }
    });
  },
  // 用户信息有效性校验，并初始化登录
  checkSessionToLogin() {
    return new Promise((reslove, reject) => {
      wx.getStorage({
        key: field.USER_INFO,
        success: res => {
          if (res.errMsg.indexOf('ok') > -1) {
            this.globalData.userInfo = res.data;
            if (CHECK) {
              api({ // 测试中禁用，降低服务器负载
                url: 'user/checkLogin',
                data: {
                  uid: res.data.uid,
                  token: res.data.token
                }
              }).then(() => {
                reslove(this.globalData.userInfo);
                // do someting
              }).catch(e => {
                reject(e);
                console.log('reset');
                this.globalData.userInfo.uid = '';
                this.globalData.userInfo.token = '';
              });
            } else {
              reslove(this.globalData.userInfo);
            }
          }
        }
      });
    });
  },
  // 更新用户信息
  updateUserInfo(data) {
    this.globalData.userInfo = Object.assign(this.globalData.userInfo, data);
    wx.setStorage({
      key: field.USER_INFO,
      data: this.globalData.userInfo
    });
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
          span: getColSpan(result.windowWidth)
        };
        wx.setStorage({
          key: field.DEVICE_INFO,
          data: this.globalData.deviceInfo
        });
      }
    });
  },

})