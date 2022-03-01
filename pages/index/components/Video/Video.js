// pages/index/components/Video/Video.js
import { api } from "../../../../utils/http"
import { dec } from "../../../../utils/bilibili";

Component({
  properties: {
    headHeight: { // 导航高度，凭此计算剩余可用空间
      type: Number,
      value: 0
    },
  },

  data: {
    swipers: [],
    videos: []
  },

  lifetimes: {
    attached() {
      this.getSwiper();
      this.getVideoMenu();
    }
  },

  methods: {
    // 获取轮播图
    getSwiper() {
      api({
        url: 'video/getVideoList?typeId=3&sortType=0&page=1'
      }).then(res => {
        this.setData({
          swipers: res.data.list
        });
      });
    },
    // 获取播放单
    getVideoMenu() {
      api({
        url: 'video/getVideoMenuList'
      }).then(res => {
        this.setData({
          videos: res.data
        });
      });
    },
    handleTapVideo(e) {
      const BVID = e.currentTarget.dataset.id;
      const timestamp = new Date().getTime();

      wx.navigateToMiniProgram({
        appId: 'wx7564fd5313d24844',
        path: `/pages/video/video?__preload_=${timestamp*10+3}&__key_=${timestamp*10+4}&avid=${dec(BVID)}`
      });
    }
  }
})