import {
  api
} from "../../../../utils/http"
const APP = getApp();

// pages/trend/views/Message/Message.js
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
    appMessage: null,
    collectionMessageCount: 0,
    fansMessageCount: 0,
    greatMessageCount: 0,
  },
  // lifetimes: {
  //   ready() {
  //     if (APP.globalData.userInfo.uid) {
  //       this.getData();
  //     }
  //   }
  // },
  methods: {
    getData() {
      api({
        url: 'message/messageList',
        data: {
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token
        }
      }).then(res => {
        this.setData(res.data);
      }).catch(e => {
        if (e.data.status === 2) {
          APP.resetUserInfo();
        }
      });
    }
  }
});