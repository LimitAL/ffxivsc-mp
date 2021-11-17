// components/views/Empty/Empty.js
const APP = getApp();

Component({
  properties: {

  },
  data: {
    theme: 'light',
  },
  lifetimes: {
    attached() {
      this.setData({
        theme: APP.globalData.deviceInfo.theme
      });
    }
  },
  methods: {}
})