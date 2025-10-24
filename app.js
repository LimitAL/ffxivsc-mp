// app.js
import 'umtrack-wx';
import field from './configs/field';
import log from './utils/log';
import { api } from './utils/http';
import { userinfo } from './configs/initData';
import { Notice } from './class/Notice';
import { DeviceInfo } from './class/DeviceInfo';
import { LocalSetting } from './class/LocalSetting';
import { Config } from './class/Config';
const ENV = wx.getAccountInfoSync();
const SYSTEM = wx.getSystemInfoSync();
const appPlatform = SYSTEM.AppPlatform || 'wechat';

let timeout = null;

App({
  umengConfig: {
    appKey: '613821f43776cb0e717b458d', // 由友盟分配的APP_KEY
    useOpenid: appPlatform === 'wechat',
    autoGetOpenid: appPlatform === 'wechat',
    debug: false, // 是否打开调试模式
    uploadUserInfo: appPlatform === 'wechat' // 自动上传用户信息，设为false取消上传，默认为false
  },
  globalData: {
    baseUrl: 'https://app.ffxivsc.cn/',
    appPlatform,
    globalNotice: new Notice(),
    config: null,
    localSetting: null,
    network: {
      isConnected: true,
      networkType: 'wifi'
    },
    userInfo: userinfo(), // 用户基本信息
    refreshFlag: { // 个人数据更新标志位，标志位为true时，个人面板需调用接口更新数据
      base: true, // 个人基本信息
      work: true, // 投稿信息
      collection: true, // 收藏信息
      tag: true, // 摄影标签信息
    },
    collection: { // 用户收藏夹
      _glamour: false,
      glamour: [], // 幻化收藏夹
      _chaka: false,
      chaka: [] // 摄影收藏夹
    },
    deviceInfo: new DeviceInfo(),
    version: ENV.miniProgram.version,
    envVersion: ENV.miniProgram.envVersion || 'release' // 当前运行环境（线上环境｜体验环境｜开发环境）
  },
  isLogin: false, // 登陆执行状态
  onLaunch() {
    // 开始登陆
    this.localDataLoad();
    // 加载网络字体
    wx.loadFontFace({
      family: 'custom',
      source: 'url("https://static.arinsinfinity.com/font/SCIN-Bold-2.ttf")',
      scopes: ['webview', 'native'],
      success: console.log
    });
    // 本地设置实例化
    this.globalData.localSetting = new LocalSetting();
    // 设置当前网络状态
    wx.getNetworkType({
      success: res => {
        this.globalData.network.networkType = res.networkType;
      }
    });
    // 注册网络状态监听事件
    wx.onNetworkStatusChange(res => {
      this.globalData.network.isConnected = res.isConnected;
      this.globalData.network.networkType = res.networkType;
      if (res.networkType !== 'wifi') {
        wx.showToast({ title: '当前处于移动网络状态，请注意流量消耗', icon: 'none' });
      }
    });
    this.globalData.config = new Config();

    const menuInfo = wx.getMenuButtonBoundingClientRect()
    this.globalData.sky_menu = menuInfo
  },
  localDataLoad() {
    // 冷启动本地数据加载
    return new Promise((reslove, reject) => {
      this.isLogin = true;
      // 尝试获取本地用户数据
      wx.getStorage({
        key: field.USER_INFO,
        success: res => {
          // 本地用户数据获取成功
          if (res.errMsg.indexOf('ok') > -1) {
            this.globalData.userInfo = res.data;
            // 校验本地数据有效性
            api({
              url: 'user/checkLogin',
              data: {
                uid: res.data.uid,
                token: res.data.token
              }
            }, false).then(() => {
              // 数据有效性校验通过，本地快速登陆完成
              console.log('数据有效性校验通过，本地快速登陆完成');
              reslove(this.globalData.userInfo);
              this.isLogin = false;
              this.getSystemMessage();
            }).catch(e => {
              // 用户数据有效性校验未通过，进行服务器登陆
              console.log('用户数据有效性校验未通过，重置用户登陆态');
              return this.miniProgramLogin().then(reslove).catch(reject);
            });
          } else {
            // 未能获取到本地数据，进行服务器登陆
            console.log('缓存读取错误，未能获取到本地数据，进行服务器登陆', res.errMsg);
            return this.miniProgramLogin().then(reslove).catch(reject);
          }
        },
        fail: e => {
          // 未能获取到本地数据，进行服务器登陆
          console.log('缓存读取错误，未能获取到本地数据，进行服务器登陆', e.errMsg);
          return this.miniProgramLogin().then(reslove).catch(reject);
        }
      });
    });
  },
  miniProgramLogin() {
    // 获取远程用户数据
    return new Promise((reslove, reject) => {
      wx.login({
        success: e => {
          if (e.errMsg.indexOf('ok') > -1) {
            api({
              url: 'user/checkLoginFromMiniProgram',
              data: {
                type: appPlatform === 'wechat' ? 1 : 2,
                code: e.code
              }
            }, false).then(res => {
              // 远程用户信息获取成功，更新本地数据
              this.resetUserInfo();
              this.updateUserInfo(res.data);
              log.info('[全局登陆]小程序标准登陆成功！');
              this.isLogin = false;
              reslove(res);
              this.getSystemMessage();
            }).catch(e => {
              // 远程用户信息获取失败，转本地业务
              // log.info('[全局登陆]小程序标准登陆未成功1:', e.data.message);
              this.resetUserInfo();
              this.isLogin = false;
              reject(e);
              this.getSystemMessage();
            });
          } else {
            log.info('[全局登陆]小程序标准登陆未成功2:', e.errMsg);
            this.resetUserInfo();
            this.isLogin = false;
            reject(e);
            this.getSystemMessage();
          }
        },
        fail: err => {
          log.info('[全局登陆]小程序标准登陆未成功3:', err.message);
          this.resetUserInfo();
          this.isLogin = false;
          reject(err);
          this.getSystemMessage();
        }
      });
    });
  },
  // 获取全局数据
  getGlobalData() {
    let self = this;
    return new Promise((reslove, reject) => {
      if (this.globalData.userInfo.uid && !this.isLogin) {
        console.log('用户数据已存在，数据同步');
        reslove(this.globalData.userInfo);
      } else if (this.isLogin) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          console.log('等待登陆状态更新');
          return self.getGlobalData().then(reslove).catch(reject);
        }, 1000);
      } else {
        clearTimeout(timeout);
        return reject();
      }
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
  // 更新用户收藏夹
  updateCollection(key, data) {
    this.globalData.collection['_' + key] = true;
    this.globalData.collection[key] = data;
  },
  // 重置用户收藏夹状态
  resetCollection(key) {
    this.globalData.collection['_' + key] = false;
  },
  // 获取并更新收藏夹数据
  getCollection(type) {
    const KEY = type === 1 ? 'glamour' : 'chaka';
    return new Promise((relove, reject) => {
      if (this.globalData.collection['_' + KEY]) {
        relove(this.globalData.collection[KEY]);
      } else {
        api({
          url: 'collection/myFavoriteList',
          data: {
            uid: this.globalData.userInfo.uid,
            token: this.globalData.userInfo.token,
            type
          }
        }).then(res => {
          this.updateCollection(KEY, res.data);
          relove(res.data);
        }).catch(reject);
      }
    });
  },
  // 重置用户数据
  resetUserInfo() {
    this.globalData.userInfo = userinfo();
    this.globalData.collection = { // 用户收藏夹
      _glamour: false,
      glamour: [],
      _chaka: false,
      chaka: []
    };
    this.globalData.refreshFlag = {
      base: true,
      work: true,
      collection: true,
      tag: true,
    };
    wx.removeStorage({ key: field.USER_INFO });
  },

  onThemeChange(e) {
    this.globalData.deviceInfo.themeChange(e.theme);
  },

  // 获取系统通知
  getSystemMessage() {
    let params = {
      uid: this.globalData.userInfo.uid,
    };
    if (this.globalData.userInfo.token) {
      params.token = this.globalData.userInfo.token;
    }
    api({
      url: 'message/newAppMessage',
      data: params
    }, false).then(res => {
      const ITEM = res.data;
      this.globalData.globalNotice.setData({
        isDialog: ITEM.isDialog,
        messageId: ITEM.messageId,
        title: ITEM.title,
        content: ITEM.content
      });
    }).catch(() => {
      console.log('未能获取到通知');
    });
  },

  onError(e) {
    log.error('[全局异常捕获]', e);
  },
})