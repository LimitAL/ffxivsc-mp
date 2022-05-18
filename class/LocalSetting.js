import field from '../configs/field';
import log from '../utils/log';

export class LocalSetting {
  setting = {
    // WIFI条件下加载原图
    useOriginalInWiFi: false
  }

  constructor() {
    this.getStorage();
  }

  updateOriginalInWiFi(value) {
    this.setting.useOriginalInWiFi = value;
    this.setStorage();
  }

  getStorage() {
    wx.getStorage({
      key: field.LOCAL_SETTING,
      success: res => {
        if (res.errMsg.indexOf('ok') > -1 && res.data) {
          this.setting = Object.assign(this.setting, res.data);
        } else {
          log.error('[本地设置]无法正常获取到本地设置', res.errMsg);
        }
      },
      fail: this.setStorage.bind(this)
    });
  }

  setStorage() {
    wx.setStorage({
      key: field.LOCAL_SETTING,
      data: this.setting
    });
  }
}