// pages/search/recommend/components/recommendRaceUser/recommendRaceUser.js
import { api } from "../../../../../utils/http"
const APP = getApp();

Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  properties: {
    navHeight: {
      type: Number,
      value: 66
    }
  },

  data: {
    list: []
  },

  lifetimes: {
    attached() {
      api({
        url: 'user/recommendRaceUser',
        data: {
          uid: APP.globalData.userInfo.uid,
          showSize: 9
        }
      }).then(res => {
        this.setData({
          list: res.data
        });
      });
    }
  },

  methods: {

  }
})