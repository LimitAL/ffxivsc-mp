// pages/settings/account/account.js
import { onShareAppMessage, onShareTimeline } from '../../../utils/commonPageFunc';
import { api } from "../../../utils/http";
const APP = getApp();

Page({
  data: {
    show: false,
    actions: [],
    email: '',
    mobile: '',
    isBindForWeixinMiniProgram: 0,
    isBindForQQMiniProgram: 0,
    isBindWeibo: 0
  },
  onShow() {
    APP.getGlobalData().then(res => {
      let actions = [{ name: '通过旧密码修改' }];
      res.email && actions.unshift({ name: '通过邮箱修改' });
      res.mobile && actions.unshift({ name: '通过手机号修改' });
      this.setData({
        actions,
        email: res.email,
        mobile: res.mobile ? res.mobile.replace(/\d{7}(\d+)/, '*$1') : '',
        isBindForWeixinMiniProgram: res.isBindForWeixinMiniProgram,
        isBindForQQMiniProgram: res.isBindForQQMiniProgram,
        isBindWeibo: res.isBindWeibo,
      });
    });
  },
  // 绑定微信
  handleBindWechat() {
    if (this.data.isBindForWeixinMiniProgram === 1) {
      wx.showModal({
        title: '解除绑定',
        content: '确定要解除光之收藏家账号与微信账号的绑定吗？',
        confirmColor: '#f00',
        confirmText: '确认解绑',
        success: res => {
          res.confirm && this.actionChangeWechatBind();
        }
      })
    } else {
      wx.showModal({
        title: '微信绑定',
        content: '账号绑定后，你可以在小程序端无感登录以及在APP端使用微信登陆',
        confirmColor: '#0dc160',
        confirmText: '确认绑定',
        success: res => {
          res.confirm && wx.login({
            success: res => {
              if (res.errMsg.indexOf('ok') > -1) {
                this.actionChangeWechatBind(res.code);
              } else {
                wx.showToast({
                  title: '内部登陆失败',
                  icon: 'none'
                });
              }
            },
            fail: wx.showToast.bind(this, {
              title: '内部登陆失败',
              icon: 'none'
            })
          });
        }
      });

    }
  },
  // 执行微信绑定变更
  actionChangeWechatBind(code = '') {
    wx.showLoading({
      title: '正在处理'
    });
    api({
      url: 'user/bindWeixinFromCode',
      method: 'POST',
      data: {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        code
      }
    }).then(() => {
      const VALUE = this.data.isBindForWeixinMiniProgram === 1 ? 0 : 1;
      APP.updateUserInfo({ isBindForWeixinMiniProgram: VALUE });
      this.setData({ isBindForWeixinMiniProgram: VALUE });
      wx.showToast({ title: '操作成功' });
    }).catch(() => {
      wx.hideLoading();
    });
  },
  // 打开动作面板
  onOpen() {
    this.setData({
      show: true
    });
  },
  // 关闭动作面板
  onClose() {
    this.setData({
      show: false
    });
  },
  // 响应动作面板点击事件
  onSelect(e) {
    console.log('onSelect', e);
  },

  handleBindWeibo() {
    wx.showModal({
      content: '该操作无法在小程序端完成，请到APP端操作',
      confirmText: '知道了',
      showCancel: false
    });
  },
  handleBindQQ() {
    wx.showModal({
      content: '该操作无法在微信小程序端完成，请到APP或QQ小程序端操作',
      confirmText: '知道了',
      showCancel: false
    });
  },

  onShareAppMessage,
  onShareTimeline,
})