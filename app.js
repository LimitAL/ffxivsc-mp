// app.js
import 'umtrack-wx';
import field from './configs/field';
import log from './utils/log';
import {
  getColSpan
} from './utils/util';
import {
  api
} from './utils/http';
const ENV = wx.getAccountInfoSync();
const CHECK = ENV.miniProgram.envVersion === 'develop' ? false : true;

App({
  umengConfig: {
    appKey: '613821f43776cb0e717b458d', //由友盟分配的APP_KEY
    // 使用Openid进行统计，此项为false时将使用友盟+uuid进行用户统计。
    // 使用Openid来统计微信小程序的用户，会使统计的指标更为准确，对系统准确性要求高的应用推荐使用Openid。
    useOpenid: true,
    // 使用openid进行统计时，是否授权友盟自动获取Openid，
    // 如若需要，请到友盟后台"设置管理-应用信息"(https://mp.umeng.com/setting/appset)中设置appId及secret
    autoGetOpenid: true,
    debug: false, //是否打开调试模式
    uploadUserInfo: true // 自动上传用户信息，设为false取消上传，默认为false
  },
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
      nickname: '',
      homePage: '',
      worldId: 0,
      characterName: '',
      signature: '',
      isDownload: 0
    },
    collection: { // 用户收藏夹
      _glamour: false,
      glamour: [],
      _chaka: false,
      chaka: []
    },
    deviceInfo: {
      deviceOrientation: 'portrait', // 屏幕方向
      windowWidth: 375, // 设备窗口宽度
      windowHeight: 750, // 设备窗口高度
      span: 'xs', // 栅格类型
    },
    envVersion: ENV.miniProgram.envVersion || 'release'
  },
  onLaunch() {
    this.initDeviceInfo();
    this.checkSessionToLogin();
    // if (ENV.miniProgram.envVersion === 'trial') {
    //   wx.showModal({
    //     title: '测试通知',
    //     content: '数据为8月2日备份的测试数据，新增数据将不会保留至正式版中',
    //     confirmText: '知道了',
    //     showCancel: false,
    //   });
    // }
  },
  // 获取全局数据
  getGlobalData() {
    return new Promise((reslove) => {
      if (this.globalData.userInfo.uid) {
        console.log('direct return');
        reslove(this.globalData.userInfo);
      } else {
        return this.checkSessionToLogin;
      }
    });
  },
  // 用户信息有效性校验，并初始化登录
  checkSessionToLogin() {
    return new Promise((reslove, reject) => {
      console.log('promise start');
      wx.getStorage({
        key: field.USER_INFO,
        success: res => {
          console.log('storage success', res);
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
                wx.removeStorage({ key: field.USER_INFO });
              });
            } else {
              reslove(this.globalData.userInfo);
            }
          } else {
            console.log('storage success reject');
            reject(res);
          }
        },
        fail: e => {
          console.log('storage');
          reject(e);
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
  // 更新用户收藏夹
  updateCollection(key, data) {
    this.globalData.collection['_' + key] = true;
    this.globalData.collection[key] = data;
  },
  // 重置用户收藏夹状态
  resetCollection(key) {
    this.globalData.collection['_' + key] = false;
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
      },
      fail: () => {
        console.log('未获取到本地设备信息');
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
    this.globalData.userInfo = {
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
      nickname: '',
      homePage: '',
      worldId: 0,
      characterName: '',
      signature: '',
      isDownload: 0
    };
    this.globalData.collection = { // 用户收藏夹
      _glamour: false,
      glamour: [],
      _chaka: false,
      chaka: []
    };
    wx.removeStorage({
      key: field.USER_INFO
    });
  },


  onError(e) {
    log.warn('[全局异常捕获]', e);
  }

})