import { api } from "../../../utils/http";
import field from '../../../configs/field';
import Dialog from '../../../miniprogram_npm/@vant/weapp/dialog/dialog';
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
    pWidth: APP.globalData.deviceInfo.windowWidth,
    menuBtnHeight: 24,
    isFixed: false,
    active: 0,
    blackState: 0,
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
    workLoading: true,
    chakaData: [],
    glamourData: [],
    // 收藏列表
    collectionLoading: true,
    cChakaData: [],
    cGlamourData: [],
    // 标签列表
    tagLoading: true,
    tagData: [],
  },
  methods: {
    init(info = ['base', 'work', 'collection', 'tag']) {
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
        });
        this.setData(params);
        info.indexOf('base') > -1 && this.getBaseInfo({
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          showType: 'detail'
        });
        info.indexOf('work') > -1 && this.getWorksData('works/myWorks', query);
        info.indexOf('collection') > -1 && this.getCollectionData('collection/myCollections', query);
        info.indexOf('tag') > -1 && this.getTagList('works/myTagList', query);
        this.initTabActive();
      } else {
        query.authorId = this.properties.authorId;
        this.getBaseInfo({
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          authorId: this.properties.authorId
        });
        this.getWorksData('works/authorWorks', query);
        this.getCollectionData('collection/authorCollections', query);
        // this.getTagList('works/authorTagList', query); 查看他人不显示标签
      }
    },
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
          email: res.data.email || '',
          mobile: res.data.mobile || '',
          blackState: res.data.blackState || '',
          nickname: res.data.nickname,
          worldId: res.data.worldId,
          characterName: res.data.characterName,
          homePage: res.data.homepage,
          nickname: res.data.nickname,
          signature: res.data.signature,
          isDownload: res.data.isDownload || ''
        }
        this.setData(DATA);
        if (this.properties.type === 'self') {
          APP.updateUserInfo(res.data);
          APP.globalData.refreshFlag.base = false;
        }
        wx.stopPullDownRefresh();
      }).catch(e => {
        if (e.data.status === 2) {
          APP.resetUserInfo();
        }
        wx.stopPullDownRefresh();
      });
    },
    // 获取投稿
    getWorksData(url, data) {
      api({
        url,
        data
      }).then(res => {
        this.setData({
          workLoading: false,
          glamourData: res.data.glamour,
          chakaData: res.data.chaka
        });
        if (this.properties.type === 'self') {
          APP.globalData.refreshFlag.work = false;
        }
      }).catch(() => {
        this.setData({
          workLoading: false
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
          collectionLoading: false,
          cGlamourData: res.data.glamour,
          cChakaData: res.data.chaka
        });
        if (this.properties.type === 'self') {
          APP.globalData.refreshFlag.collection = false;
        }
      }).catch(() => {
        this.setData({
          workLoading: false
        });
      });
    },
    // 获取标签
    getTagList(url, data) {
      api({
        url,
        data
      }).then(res => {
        this.setData({
          tagLoading: false,
          tagData: res.data.list,
        });
        if (this.properties.type === 'self') {
          APP.globalData.refreshFlag.tag = false;
        }
      }).catch(() => {
        this.setData({
          tagLoading: false
        });
      });
    },
    // 关注交互
    handleTapFork() {
      wx.showLoading({
        title: '正在处理',
      });
      api({
        url: 'user/fork',
        method: 'POST',
        data: {
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          authorId: this.properties.authorId,
        }
      }).then(res => {
        this.setData({
          forkState: res.data.currentForkStatus
        }, wx.showToast.bind(this, {
          title: res.message || '操作成功',
        }));
      }).catch(() => {
        wx.hideLoading();
      });
    },
    // 黑名单交互
    handleTapBlack() {
      if (this.data.blackState === 0) {
        Dialog.confirm({
          title: '拉黑用户',
          message: '确定要拉黑此人吗？',
          context: this
        }).then(() => {
          this.sendBlackStateSwitch();
        });
      } else {
        this.sendBlackStateSwitch();
      }
    },
    // 执行拉黑\取消拉黑
    sendBlackStateSwitch() {
      wx.showLoading({
        title: '正在处理',
      });
      api({
        url: 'user/black',
        method: 'POST',
        data: {
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          authorId: this.properties.authorId,
        }
      }).then(res => {
        this.setData({
          blackState: res.data.currentBlackStatus
        }, wx.showToast.bind(this, {
          title: res.message || '操作成功',
        }));
      }).catch(() => {
        wx.hideLoading();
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
    },
    handleTapHeaderImg() {
      if (this.properties.type === 'self') {
        let _self = this;
        wx.showModal({
          title: '修改顶图',
          content: '要修改顶图吗？',
          success: res => {
            res.confirm && wx.chooseImage({
              count: 1,
              sizeType: ['original', 'compressed'],
              sourceType: ['album'],
              success: e => {
                if (e.errMsg.indexOf('ok') > -1 && e.tempFilePaths.length > 0) {
                  wx.navigateTo({
                    url: '/pages/contribute/cropper/cropper?url=' +
                      e.tempFilePaths[0] +
                      '&type=3' +
                      '&zone=user',
                    events: {
                      onConfirmChange(e) {
                        console.log('event', e);
                        _self.updateHeaderImg(e.data);
                      }
                    }
                  });
                }
              }
            });
          }
        });
      }
    },
    // 更新用户顶图
    updateHeaderImg(url) {
      wx.showLoading({
        title: '正在更新',
      });
      api({
        url: 'user/updateHeadImage',
        method: 'POST',
        data: {
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          headImageUrl: url
        }
      }).then(() => {
        this.setData({
          headImageUrl: url
        });
        APP.updateUserinfo({
          headImageUrl: url
        });
        wx.showToast({
          title: '更新成功'
        });
      }).catch(() => {
        wx.hideLoading();
      });
    },
    onTabChange(e) {
      this.setData({
        active: e.detail.name
      });
      this.setTabActive();
    },
    // 获取用户当前个人页Tab位置
    initTabActive() {
      wx.getStorage({
        key: field.MY_PAGE_TAB,
        success: res => {
          if (res.errMsg.indexOf('ok') > -1) {
            this.setData({
              active: res.data
            });
          }
        }
      });
    },
    // 设置用户当前个人页Tab位置
    setTabActive() {
      wx.setStorage({
        key: field.MY_PAGE_TAB,
        data: this.data.active
      });
    },
    // 用户分享
    handleTapShareUser() {
      wx.setStorage({
        key: field.QRCODE_TEMPLATE,
        data: {
          avatar: this.data.avatar,
          beCollectionNum: this.data.beCollectionNum,
          beGreatNum: this.data.beGreatNum,
          collectionNum: this.data.collectionNum,
          fansNum: this.data.fansNum,
          forkNum: this.data.forkNum,
          worksNum: this.data.worksNum,
          headImageUrl: this.data.headImageUrl,
          name: this.data.name,
          signature: this.data.signature,
        },
        success: res => {
          res.errMsg.indexOf('ok') > -1 && wx.navigateTo({
            url: '/pages/canvasForUser/canvasForUser?uid=' + (this.properties.authorId || APP.globalData.userInfo.uid)
          });
        }
      });
    },
    // 扫码
    handleTapScan() {
      wx.scanCode({
        scanType: ['qrCode'],
        onlyFromCamera: false,
        success: res => {
          try {
            let user = JSON.parse(res.result);
            wx.navigateTo({
              url: '/pages/author/author?id=' + user.uid,
            });
          } catch (e) {
            wx.showModal({
              title: '无效的二维码',
              showCancel: false
            });
          }
        }
      });
    }
  }
})