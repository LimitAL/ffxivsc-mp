// pages/detail/components/DetailComponent.js
import field from "../../../../configs/field";
import { api } from "../../../../utils/http";
import { getElemHeight } from "../../../../utils/util";
import { apiError, imageLoadError } from '../../../../utils/monitor';
import log from "../../../../utils/log";
const APP = getApp();

const URL = {
  glamour: 'glamour/glamourInfo',
  chaka: 'chaka/chakaInfo'
};

const GREAT_URL = {
  glamour: 'great/greatGlamour',
  chaka: 'great/greatChaka'
};

const COLL_URL = {
  glamour: 'collection/collectionGlamour',
  chaka: 'collection/collectionChaka'
};

const TOP_URL = {
  glamour: 'works/topGlamour',
  chaka: 'works/topChaka'
}

const DELETE_URL = {
  glamour: 'works/deleteGlamour',
  chaka: 'works/deleteChaka'
};

const SHOW_URL = {
  glamour: 'works/showGlamour',
  chaka: 'works/showChaka'
}

Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  properties: {
    glamourId: {
      type: Number,
      value: 0,
      observer: function (val) {
        console.log(val);
        if (val) {
          this.getData(val);
        }
      }
    },
    type: {
      type: String,
      value: 'glamour'
    },
    favorite: {
      type: Array,
      value: []
    }
  },
  data: {
    isSelf: false,
    theme: 'light',
    appPlatform: APP.globalData.appPlatform,
    oprationShow: false, // 投稿操作弹层
    actions: [
      { name: '置顶投稿', color: '#eac745', function: 'top' },
      { name: '关联其他作品', function: 'link', color: '#1991ff' },
      { name: '编辑投稿', function: 'edit' },
      { name: '隐藏投稿', function: 'hidden' },
      { name: '删除投稿', color: '#f00', function: 'delete' }
    ],
    data: null, // 幻化数据
    moveY: 0,
    current: 0,
    bottom: 0, // 浮窗底部偏移量
    position: 0, // 当前滑动位置[0:信息位][1:道具位]
    windowHeight: 750, // 设备高度
    show: false, // 收藏夹选择面板
    showAction: true, // 操作面板显示控制
    popupHeight: 0, // 投稿信息元素高度
    positonHeight: 0, // 有效位置
    menuBtnBottom: 0,
    greatAnimate: false, // 点赞动画效果
    collectionPosition: 'bottom', // 收藏夹弹出位置
    linkShow: false, // 道具关联弹窗
    linkItem: null, // 道具关联信息
    itemsContentHeight: 0, // 道具区高度
    brightness: 100, // 图片亮度
  },
  startX: 0, // 手指初始坐标
  startY: 0,
  disabledAction: false, // 禁用连续操作
  touchStartTime: 0, // 触摸开始时间
  touchEndTime: 0, // 触摸结束时间
  lastTapTime: 0, // 最后一次单击事件点击发生时间
  lastTapTimeoutFunc: null, // Interval

  lifetimes: {
    attached() {
      this.setData({
        windowHeight: APP.globalData.deviceInfo.windowHeight
      });
      // 获取胶囊信息
      const MenuBtnInfo = wx.getMenuButtonBoundingClientRect();
      this.setData({
        menuBtnBottom: MenuBtnInfo.bottom,
        theme: APP.globalData.deviceInfo.theme
      });
    },
    detached() {
      clearTimeout(this.disabledAction);
    }
  },
  methods: {
    renderParams(id) { // 生成请求参数
      let data = {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token
      };
      if (this.properties.type === 'glamour') {
        data.glamourId = id || this.data.data.glamourId;
      } else {
        data.chakaId = id || this.data.data.chakaId;
      }
      return data;
    },
    renderReturn(data) { // 处理返回值（字段差异问题）
      if (data.greatNumber || typeof data.greatNum === 'number') {
        data.greatNumber = data.greatNum || data.greatNumber || 0;
        data.greatStatus = data.greatStatus || data.greatState || 0;
        Reflect.deleteProperty(data, 'greatNum');
      }
      if (data.shareNumber || typeof data.shareNum === 'number') {
        data.shareNumber = data.shareNum || data.shareNumber || 0;
        data.shareStatus = data.shareStatus || data.shareState || 0;
        Reflect.deleteProperty(data, 'shareNum');
      }
      if (data.collectionNumber || typeof data.collectionNum === 'number') {
        data.collectionNumber = data.collectionNum || data.collectionNumber || 0;
        data.collectionStatus = data.collectionStatus || data.collectionState || 0;
        Reflect.deleteProperty(data, 'collectionNum');
      }
      // console.log(data);
      return data;
    },
    getData(id) { // 获取投稿详情数据
      wx.showLoading({
        title: '正在获取'
      });
      api({
        url: URL[this.properties.type],
        data: this.renderParams(id)
      }).then(res => {
        if (!res.data) {
          return wx.showModal({
            content: res.message || '接口请求失败',
            showCancel: false,
            success: wx.navigateBack.bind(this)
          });
        }
        this.setData({
          data: this.renderReturn(res.data),
          'actions[0].name': res.data.isTop === 1 ? '取消置顶投稿' : '置顶投稿',
          'actions[3].name': res.data.isVisible === 1 ? '隐藏投稿' : '显示投稿'
        }, () => {
          getElemHeight('#popup-area', this).then(height => {
            this.setData({
              popupHeight: height,
              itemsContentHeight: APP.globalData.deviceInfo.windowHeight - height - this.data.menuBtnBottom,
              positonHeight: APP.globalData.deviceInfo.windowHeight - height - this.data.menuBtnBottom,
            });
          });
          wx.hideLoading();
        });
        this.triggerEvent('subjectSubmit', this.data.data);
        this.checkBackContent(res.data);
      }).catch(e => {
        wx.hideLoading();
        try {
          wx.showModal({
            content: e.errMsg || e.message || e.data.message || '接口请求失败',
            showCancel: false,
            success: wx.navigateBack.bind(this)
          });
          log.error('[作品详情]接口错误', this.renderParams(id), e);
        } catch (err) {
          log.error('[作品详情]接口异常捕获', e, err);
        }
        apiError(e);
      });
    },
    // 点赞
    handleTapGreat() {
      if (!APP.globalData.userInfo.uid) {
        return wx.showModal({
          content: '请先登录',
          showCancel: false
        });
      }
      if (this.disabledAction) return wx.showToast({
        title: '操作太频繁了！',
        icon: 'none'
      });
      this.actionNext();
      this.setData({
        greatAnimate: this.data.data.greatStatus === 0
      });
      if (this.data.data.greatStatus === 1) {
        wx.showLoading({
          title: '正在处理',
          mask: true
        });
      }
      // console.log('greatAnimate', this.data.greatStatus, this.data.greatAnimate);
      api({
        url: GREAT_URL[this.properties.type],
        method: 'POST',
        data: this.renderParams()
      }).then(res => {
        this.setData({
          data: Object.assign(this.data.data, this.renderReturn(res.data))
        });
        wx.hideLoading();
      }).catch(() => {
        wx.hideLoading();
      });
    },
    // 点击收藏
    handleTapCollection(e) {
      if (!APP.globalData.userInfo.uid) {
        return wx.showModal({
          content: '请先登录',
          showCancel: false
        });
      }
      if (this.data.data.collectionStatus === 1 || this.properties.favorite.length < 2) {
        this.handleTapCollectionAction({ currentTarget: { id: 0 } });
      } else {
        this.setData({
          collectionPosition: e ? 'bottom' : 'center',
          show: true
        });
      }
    },
    // 关闭收藏面板
    onClose() {
      this.setData({
        show: false
      });
    },
    // 收藏执行
    handleTapCollectionAction(e) {
      const ID = e.currentTarget.id;
      wx.showLoading({
        title: '正在处理',
        mask: true
      });
      if (this.data.data.collectionStatus === 0 && this.data.data.greatStatus === 0) {
        // 收藏触发同步点赞
        this.handleTapGreat();
      }
      api({
        url: COLL_URL[this.properties.type],
        method: 'POST',
        data: Object.assign(this.renderParams(), { favoriteId: ID })
      }).then(res => {
        this.setData({
          data: Object.assign(this.data.data, this.renderReturn(res.data)),
          show: false
        }, wx.showToast.bind(this, {
          title: res.message || '操作成功',
        }));
        APP.globalData.refreshFlag.collection = true;
        this.triggerEvent('collectionChange');
      }).catch(() => {
        wx.hideLoading();
      });
    },
    // swiper切换
    handleSwiperChange(e) {
      this.setData({
        current: e.detail.current
      });
    },
    // 返回
    onClickLeft() {
      wx.navigateBack({
        fail: wx.switchTab.bind(this, {
          url: '/pages/contribute/create/create',
        })
      });
    },
    // 分享
    handleTapShare() {
      let url;
      if (this.data.type === 'glamour') {
        url = '/pages/canvasForGlamour/canvasForGlamour'
      } else {
        url = '/pages/canvas/canvas';
      }
      wx.setStorage({
        key: field.SHARE_TEMPLATE,
        data: this.data.data,
        success: wx.navigateTo.bind(this, {
          url
        })
      });
    },
    // 投稿审核消息
    checkBackContent(data) {
      if ((data.uid === APP.globalData.userInfo.uid || data.userId === APP.globalData.userInfo.uid) && data.backContent) {
        wx.showModal({
          title: '投稿审核未通过',
          content: data.backContent,
          confirmText: '关闭',
          showCancel: false,
        });
      }
    },
    // 选择面板操作
    handleSelectAction(e) {
      switch (e.detail.function) {
      case 'top':
        api({
          url: TOP_URL[this.properties.type],
          method: 'POST',
          data: this.renderParams()
        }).then(res => {
          wx.showToast({
            title: res.message || '操作完成',
          });
          this.setData({
            data: Object.assign(this.data.data, {
              isTop: res.data.topStatus
            }),
            oprationShow: false,
            'actions[0].name': res.data.topStatus === 1 ? '取消置顶投稿' : '置顶投稿'
          });
        });
        break;
      case 'link':
        this.setData({
          oprationShow: false
        });
        wx.navigateTo({
          url: '/pages/workForLink/workForLink?type=' + this.properties.type,
        });
        break;
      case 'edit':
        this.setData({
          oprationShow: false
        });
        wx.redirectTo({
          url: '/pages/contribute/workEdit/workEdit?type=' + this.properties.type +
            '&id=' + (this.data.data.glamourId || this.data.data.chakaId),
        });
        break;
      case 'hidden':
        api({
          url: SHOW_URL[this.properties.type],
          method: 'POST',
          data: this.renderParams()
        }).then(res => {
          wx.showToast({
            title: res.message || '操作完成',
          });
          this.setData({
            data: Object.assign(this.data.data, {
              isVisible: res.data.showStatus
            }),
            oprationShow: false,
            'actions[3].name': res.data.showStatus === 1 ? '隐藏投稿' : '显示投稿'
          });
        });
        break;
      case 'delete':
        wx.showModal({
          title: '删除投稿',
          content: '确定要删除此投稿吗？（提示：删除后1小时内将不能发布内容相同的投稿）',
          success: res => {
            if (res.confirm) {
              api({
                url: DELETE_URL[this.properties.type],
                method: 'POST',
                data: this.renderParams()
              }).then(res => {
                wx.showToast({
                  title: res.message || '操作完成',
                });
                setTimeout(() => {
                  wx.navigateBack({
                    fail: wx.switchTab.bind(this, {
                      url: '/pages/contribute/create/create'
                    })
                  });
                }, 1500);
              });
            }
          }
        });
        break;
      default:
        console.error('错误的SWITCH项');
      }
    },
    // 打开操作面板
    handleActions() {
      this.setData({
        oprationShow: true
      });
    },
    // 关闭操作面板
    handleActionsClose() {
      this.setData({
        oprationShow: false
      });
    },
    // 点击打开道具关联面板
    handleClickItem(e) {
      const ITEM = this.data.data.itemNew[e.currentTarget.dataset.index];
      console.log(ITEM);
      this.setData({
        linkItem: ITEM,
        linkShow: true
      });
    },
    handleCloseLinkModal() {
      this.setData({
        linkShow: false
      });
    },
    // 点击预览
    handleTapSwiperItem() {
      // if (this.data.data.hasDownloadPermission === 0) {
      //   return wx.showToast({
      //     title: '作者设置了不允许下载哦',
      //     icon: 'none'
      //   });
      // }
      // const INDEX = e.currentTarget.dataset.index;
      let urls = [];
      if (this.data.type === 'glamour') {
        urls = this.data.data.glamourUrls;
      } else {
        urls = this.data.data.images.map(item => item.imageUrl);
      }
      // current = urls[INDEX];
      wx.previewImage({
        current: 0,
        urls
      });
    },
    // 触摸中止
    handleTouchCancel() {
      console.log('handleTouchCancel');
    },
    // 滑动相关
    onTouchStart(e) {
      if (this.properties.type === 'glamour') {
        this.startX = e.changedTouches[0].pageX;
        this.startY = e.changedTouches[0].pageY;
      }
    },
    onTouchmove(e) {
      if (this.properties.type === 'glamour') {
        // 计算移动距离
        const moveY = e.changedTouches[0].pageY - this.startY;
        if (this.data.position === 0 && moveY < 0 && moveY >= -300) {
          this.setData({
            moveY,
            bottom: -moveY + (this.data.position * this.data.positonHeight)
          });
        }
        if (this.data.position === 1 && moveY > 0 && moveY <= 300) {
          this.setData({
            moveY,
            bottom: -moveY + (this.data.position * this.data.positonHeight)
          });
        }
      }
    },
    onTouchEnd() {
      if (this.properties.type === 'glamour') {
        if (
          (this.data.position === 0 && this.data.bottom >= 100) ||
          (this.data.position === 1 && (this.data.positonHeight - this.data.bottom) < 100)
        ) {
          this.setData({
            bottom: this.data.windowHeight - (this.data.popupHeight + this.data.menuBtnBottom),
            showAction: false,
            position: 1
          });
        } else {
          this.setData({
            bottom: 0,
            showAction: true,
            position: 0
          });
        }
      }
    },
    // 触摸开始触发的事件
    touchStart(e) {
      this.touchStartTime = e.timeStamp
    },
    // 触摸结束触发的事件
    touchEnd(e) {
      this.touchEndTime = e.timeStamp
    },
    /// 长按
    longTap() {
      if (this.data.data.collectionStatus === 0) {
        this.handleTapCollection();
      }
    },
    // 单击、双击
    multipleTap(e) {
      var that = this
      // 控制点击事件在350ms内触发，加这层判断是为了防止长按时会触发点击事件
      if (that.touchEndTime - that.touchStartTime < 350) {
        // 当前点击的时间
        var currentTime = e.timeStamp
        var lastTapTime = that.lastTapTime
        // 更新最后一次点击时间
        that.lastTapTime = currentTime

        // 如果两次点击时间在300毫秒内，则认为是双击事件
        if (currentTime - lastTapTime < 300) {
          // 成功触发双击事件时，取消单击事件的执行
          clearTimeout(that.lastTapTimeoutFunc);
          if (this.data.data.greatStatus === 0) {
            this.handleTapGreat();
          }
        } else {
          // 单击事件延时300毫秒执行
          that.lastTapTimeoutFunc = setTimeout(function () {
            that.handleTapSwiperItem();
          }, 300);
        }
      }
    },
    actionNext() {
      this.disabledAction = setTimeout(() => {
        this.disabledAction = null;
      }, 3000);
    },
    // 新建收藏夹
    handleTapCreateCollection() {
      wx.navigateTo({
        url: '/pages/collectionActions/collectionActions?type=' + (this.properties.type === 'glamour' ? 1 : 2)
      });
    },
    onBrightnessChange(e) {
      this.setData({ brightness: e.detail.value });
    },
    imageLoadError
  }
})