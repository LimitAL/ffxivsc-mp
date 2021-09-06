import {
  api
} from "../../../utils/http";
const APP = getApp();

// components/views/User/User.js
Component({
  properties: {
    type: {
      type: String,
      value: 'self'
    },
    url: {
      type: String,
      value: 'user/my'
    },
    glamour: {
      type: String,
      value: ''
    },
    authorId: {
      type: String,
      value: ''
    }
  },
  data: {
    menuBtnHeight: 24,
    isFixed: false,
    active: 0,
    // 个人信息
    avatar: '',
    beCollectionNum: 0,
    beGreatNum: 0,
    collectionNum: 0,
    fansNum: 0,
    forkNum: 0,
    worksNum: 0,
    forkState: -1,
    headImageUrl: '',
    name: '',
    signature: '',
    // 作品列表
    chakaData: [],
    glamourData: [],
    // 收藏列表
    cChakaData: [],
    cGlamourData: []
  },
  lifetimes: {
    attached() {
      // 获取胶囊信息
      const MenuBtnInfo = wx.getMenuButtonBoundingClientRect();
      let params = {
        menuBtnHeight: MenuBtnInfo.top
      }
      let query = {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        showSize: 6
      };
      if (this.properties.type === 'self') {
        params = Object.assign(params, {
          avatar: APP.globalData.userInfo.avatar,
          beCollectionNum: APP.globalData.userInfo.beCollectionNum,
          beGreatNum: APP.globalData.userInfo.beGreatNum,
          collectionNum: APP.globalData.userInfo.collectionNum,
          fansNum: APP.globalData.userInfo.fansNum,
          forkNum: APP.globalData.userInfo.forkNum,
          worksNum: APP.globalData.userInfo.worksNum,
          headImageUrl: APP.globalData.userInfo.headImageUrl,
          name: APP.globalData.userInfo.name,
          signature: APP.globalData.userInfo.signature
        });
        this.setData(params);
        this.getBaseInfo({
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          showType: 'detail'
        });
        this.getWorksData('works/myWorks', query);
        this.getCollectionData('collection/myCollections', query);
      } else {
        query.authorId = this.properties.authorId;
        this.getBaseInfo({
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          authorId: this.properties.authorId
        });
        this.getWorksData('works/authorWorks', query);
        this.getCollectionData('collection/authorCollections', query);
      }
    },
  },
  methods: {
    getBaseInfo(data) { // 获取基本信息
      api({
        url: this.properties.url,
        data
      }).then(res => {
        const DATA = {
          avatar: res.data.avatar,
          beCollectionNum: res.data.beCollectionNum,
          beGreatNum: res.data.beGreatNum,
          collectionNum: res.data.collectionNum,
          fansNum: res.data.fansNum,
          forkState: res.data.forkState,
          forkNum: res.data.forkNum,
          worksNum: res.data.worksNum,
          headImageUrl: res.data.headImageUrl,
          name: res.data.name,
          signature: res.data.signature,
          email: res.data.email,
          phone: res.data.mobile,
        }
        this.setData(DATA);
        this.properties.type === 'self' && APP.updateUserInfo(DATA);
      });
    },
    // 获取投稿
    getWorksData(url, data) {
      api({
        url,
        data
      }).then(res => {
        this.setData({
          glamourData: res.data.glamour,
          chakaData: res.data.chaka
        });
      });
    },
    // 获取收藏
    getCollectionData(url, data) {
      api({
        url,
        data
      }).then(res => {
        this.setData({
          cGlamourData: res.data.glamour,
          cChakaData: res.data.chaka
        });
      });
    },
    handleStickyScroll(e) { // 滚动事件
      this.setData({
        isFixed: e.detail.isFixed
      });
      // console.log(e.detail, this.data.opacity);
    },
    handleTapReturn() {
      wx.navigateBack();
    }
  }
})