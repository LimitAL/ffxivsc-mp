// pages/contribute/components/glamour-submit/glamour-submit.js
import { CHAKA_STYLE } from '../../../../configs/options';
import { api } from '../../../../utils/http';
import { workSubmit } from '../../../../utils/monitor';
const APP = getApp();

const UPLOAD_ZONE = ['glamour', 'chaka', 'user'];

Component({
  properties: {
    draftId: { // 草稿ID，此项有值时代表页面为草稿编辑模式
      type: Number,
      value: 0
    },
    workType: { // 作品类型，此项有值时代表页面为作品编辑模式
      type: String,
    },
    editId: { // 编辑ID，此项有值时代表页面为投稿编辑模式
      type: Number,
      value: 0
    },
    eventTitle: { // 活动标题
      type: String,
      value: ''
    },
    eventId: { // 活动ID
      type: Number,
      value: 0
    },
    tagLabel: { // 摄影标签
      type: String,
      value: ''
    },
    tagId: { // 摄影标签ID
      type: Number,
      value: 0
    },
    styleLabel: { // 摄影分类
      type: String,
      value: ''
    },
    styleId: { // 摄影分类ID
      type: Number,
      value: 0
    },
    active: {
      type: Number,
      value: 0
    },
    images: {
      type: Array,
      value: []
    },
    title: {
      type: String,
      value: ''
    },
    description: {
      type: String,
      value: ''
    },
    ids: {
      type: Array
    }
  },
  data: {
    show: false, // 摄影分类选择面板
    actions: CHAKA_STYLE,
    statement: false
  },
  lifetimes: {
    attached() {
      this.setData({
        actions: APP.globalData.config.chakaFormConfig.getSearchOptionsForSheetAction(),
      });
      wx.getStorage({
        key: 'STATEMENT',
        success: res => {
          this.setData({ statement: res.data === 1 });
        }
      });
    }
  },
  methods: {
    // 点击下一步（幻化）
    handleClickNext() {
      let tip = '';
      if (!APP.globalData.userInfo.uid) {
        tip = '还没登录呢';
      }
      if (this.properties.title.length < 1) {
        tip = '标题字数过少';
      }
      if (this.properties.images.filter(item => item.url).length === 0) {
        tip = '至少需要上传一张投稿图片！';
      }
      if (!this.data.statement) {
        tip = '请先同意、并勾选作品投稿声明';
      }
      if (tip) {
        return wx.showToast({
          title: tip,
          icon: 'none'
        });
      }
      if (this.properties.workType) {
        wx.navigateTo({
          url: '/pages/contribute/additions/additions?workId=' + this.properties.editId,
        });
      } else {
        wx.navigateTo({
          url: '/pages/contribute/additions/additions?draftId=' + this.properties.draftId,
        });
      }
    },
    // 点击图片
    handleClickImage(e) {
      if (!APP.globalData.userInfo.uid) {
        return wx.showToast({
          title: '还没登录呢',
          icon: 'none'
        });
      }
      const DATA = e.detail.data;
      wx.chooseImage({
        count: 1,
        sizeType: ['original'],
        sourceType: ['album'],
        success: e => {
          if (e.errMsg.indexOf('ok') > -1 && e.tempFilePaths.length > 0) {
            console.log('[图片上传]', e.tempFiles[0].size);
            wx.navigateTo({
              url: '/pages/contribute/cropper/cropper?url=' +
                e.tempFilePaths[0] +
                '&id=' + DATA.dragId +
                '&type=' + (this.data.active + 1) +
                '&zone=' + UPLOAD_ZONE[this.data.active] +
                '&max=' + (this.data.active === 0 ? 3 : 9),
            });
          }
        }
      });
    },
    // 图片排序改变
    handleSortEnd(e) {
      const ITEMS = e.detail.listData.map((item, index) => {
        if (index === 0) {
          item.cover = true;
        } else {
          item.cover = false;
        }
        return item;
      });
      this.triggerEvent('imageChange', ITEMS);
    },
    // 输入字段
    handleInputField(e) {
      this.triggerEvent('fieldChange', {
        key: e.currentTarget.dataset.key,
        value: e.detail
      });
    },
    // 关闭摄影分类选择面板
    onClose() {
      this.setData({
        show: false
      });
    },
    // 摄影分类选定
    onSelect(e) {
      this.triggerEvent('chakaStyleSelect', e.detail);
      this.onClose();
    },
    // 点击修改摄影分类（打开摄影分类选择面板）
    handleTapStyle() {
      this.setData({
        show: true
      });
    },
    // 提交摄影投稿
    handleTapChakaSubmit() {
      let tip = '';
      if (!APP.globalData.userInfo.uid) {
        tip = '还没登录呢';
      }
      if (!this.properties.styleId) {
        tip = '摄影分类是必选的！';
      }
      if (this.properties.title.length < 2) {
        tip = '标题字数过少';
      }
      if (this.properties.images.filter(item => item.url).length === 0) {
        tip = '至少需要上传一张投稿图片！'
      }
      if (tip) {
        return wx.showToast({
          title: tip,
          icon: 'none'
        });
      }
      wx.showLoading({
        title: '正在提交',
        mask: true
      });
      let url, params = {
        uid: APP.globalData.userInfo.uid,
        token: APP.globalData.userInfo.token,
        title: this.properties.title,
        description: this.properties.description,
        eventId: this.properties.eventId,
        styleId: this.properties.styleId,
        tagId: this.properties.tagId,
        imageIds: this.properties.images.filter(item => item.url).map(item => item.id).join(','),
        glamourIds: this.properties.ids.join(',')
      }
      if (this.properties.editId) {
        url = 'publish/editChaka';
        params.chakaId = this.properties.editId;
      } else {
        url = 'publish/createChaka';
      }
      api({
        url,
        method: 'POST',
        data: params
      }).then(res => {
        wx.showToast({
          title: res.message,
          icon: 'success'
        });
        APP.globalData.refreshFlag.work = true;
        if (this.properties.editId) {
          wx.redirectTo({
            url: '/pages/detail/detail?id=' + this.properties.editId + '&type=chaka',
          });
          workSubmit(this.properties.editId);
        } else {
          this.triggerEvent('resetFields');
          wx.navigateTo({
            url: '/pages/detail/detail?id=' + res.data.id + '&type=chaka',
          });
          workSubmit(res.data.id);
        }
      }).catch(() => {
        wx.hideLoading();
      });
    },
    // 点击修改标签
    handleTapTag() {
      wx.navigateTo({
        url: '/pages/selectTag/selectTag?showBtn=1'
      });
    },
    // 移除图片
    handleRemoveImage(e) {
      let items = this.properties.images;
      if (items.length > 1) {
        items = this.properties.images.filter(item => item.dragId !== e.detail && item.url).map(item => {
          item.cover = false;
          return item;
        });
        items.push({
          id: 0,
          dragId: items[items.length - 1] ? (items[items.length - 1].dragId + 1) : 0,
          url: '',
          cover: false
        });
        items[0].cover = true;
      } else {
        items[0].url = '';
        items[0].id = 0;
      }
      this.triggerEvent('imageChange', items);
    },
    handleSwitchStatement() {
      if (this.data.statement) {
        this.updateStatement(!this.data.statement);
      } else {
        wx.showModal({
          content: '如投稿图片中使用了第三方插件，您的投稿可能无法通过审核，若情节严重将进行封号处理',
          showCancel: false,
          success: () => {
            this.updateStatement(!this.data.statement);
          }
        });
      }
    },
    updateStatement(statement) {
      this.setData({ statement });
      wx.setStorage({ key: 'STATEMENT', data: statement ? 1 : 0 });
    }
  }
})