export const PrivacyAuthorize = {
  handleCheckPrivacySetting() {
    wx.getPrivacySetting({
      success: res => {
        console.log(res)
        if (res.needAuthorization) {
          // 需要弹出隐私协议
          this.setData({
            showPrivacy: true
          })
        } else {
          // 用户已经同意过隐私协议，所以不需要再弹出隐私协议，也能调用隐私接口
        }
      },
      fail: () => {}
    })
  }
}