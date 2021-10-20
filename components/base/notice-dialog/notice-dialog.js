// components/base/notice-dialog/notice-dialog.js
import field from '../../../configs/field';
const APP = getApp();

Component({
  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    show: false,
    notice: null
  },
  lifetimes: {
    created() {
      APP.globalData.globalNotice.callback = this.active.bind(this)
    }
  },
  methods: {
    active() {
      wx.getStorage({
        key: field.GLOBAL_NOTICE_ID,
        success: e => {
          if (e.errMsg.indexOf('ok') > -1) {
            if (APP.globalData.globalNotice.messageId > e.data) {
              this.showDialog();
            } else {
              wx.setStorage({ key: field.GLOBAL_NOTICE_ID, data: APP.globalData.globalNotice.messageId });
            }
          } else {
            this.showDialog();
          }
        },
        fail: () => {
          this.showDialog();
        }
      });
    },
    showDialog() {
      console.log('showDialog', APP.globalData.globalNotice);
      this.setData({
        notice: APP.globalData.globalNotice,
        show: true
      });
      wx.setStorage({ key: field.GLOBAL_NOTICE_ID, data: APP.globalData.globalNotice.messageId });
    },
    handleTapClose() {
      this.setData({
        show: false
      });
    }
  }
})