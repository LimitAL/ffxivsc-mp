// pages/trend/views/Message/Message.js
import { api } from "../../../../utils/http"
const APP = getApp();

Component({
  properties: {

  },
  data: {
    appMessage: null,
    collectionMessageCount: 0,
    fansMessageCount: 0,
    greatMessageCount: 0,
  },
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
        if (e.data && e.data.status === 2) {
          APP.resetUserInfo();
        }
      });
    }
  }
});