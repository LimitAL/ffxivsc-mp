// pages/settings/mobile/mobile.js
const APP = getApp();

Page({
  data: {
    type: 'mobile', // 类型[mobile:手机号][email:邮箱]
    step: 0, // 当前状态 [0:展示状态][1:旧信息验证状态][2:新信息输入状态][3:新信息验证状态][4:变更完成状态]
    error: true,
    value: ''
  },
  onLoad: function (options) {
    // console.log(APP.globalData.userInfo);
    this.setData({
      type: options.type,
      value: APP.globalData.userInfo[options.type === 'mobile' ? 'phone' : 'email']
    });
  },

  // 转换到Step 1：发送旧设备验证请求，并切换到旧信息验证状态
  onTapChangeDevice() {
    return wx.showToast({
      title: '暂时未开放',
      icon: 'none'
    });
    this.setData({
      step: 1
    });
  },

  // 转换到Step 2：旧设备验证请求发送，成功后转换为新信息输入状态
  onTapDeviceValidate(e) {
    console.log('用户输入的验证码为：', e.detail);
    this.setData({
      step: ++this.data.step
    });
  },

  // 转换到Step 3：新设备输入，转换为新设备验证码发送状态
  handleNewDeviceValidate() {
    this.setData({
      step: 3
    });
  }
})