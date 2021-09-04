// pages/settings/account/account.js
const APP = getApp();

Page({
  data: {
    show: false,
    actions: [],
    email: '',
    mobile: ''
  },
  onShow() {
    APP.getGlobalData().then(res => {
      let actions = [{ name: '通过旧密码修改' }];
      if (res.email) {
        actions.unshift({ name: '通过邮箱修改' });
      }
      if (res.phone) {
        actions.unshift({ name: '通过手机号修改' });
      }
      this.setData({
        actions,
        email: res.email,
        mobile: res.phone ? res.phone.replace(/\d{7}(\d+)/, '*$1') : ''
      });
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
  }
})