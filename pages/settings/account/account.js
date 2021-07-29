// pages/settings/account/account.js
Page({
  data: {
    show: false,
    actions: [{
        name: '通过手机号修改'
      },
      {
        name: '通过邮箱修改'
      },
      {
        name: '通过旧密码修改'
      }
    ]
  },
  onLoad: function (options) {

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