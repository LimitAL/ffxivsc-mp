import field from "../../configs/field";
import log from '../../utils/log';
import { api } from "../../utils/http";
import { wxml, style, wxml2, style2 } from './options/glamour/index';
const APP = getApp();

// pages/share/share.js
Page({
  data: {
    imageUrl: '',
    width: 375,
    height: 750,
    template: 0,
    templateList: [
      { label: '模板1', value: '', html: wxml, css: style },
      { label: '模板2', value: '2', html: wxml2, css: style2 },
    ],
    subject: null,
    options: [
      { name: '聊天', icon: 'wechat', openType: 'share' },
      { name: '朋友圈', icon: 'wechat-moments', openType: 'share' },
      { name: '微博', icon: 'weibo' },
      { name: '保存到本地', icon: 'poster' },
    ],
    // 微博分享参数
    appkey: "489282547",
    share: {
      title: "",
      content: "",
      image_url: "",
      h5_url: ''
    }
  },
  widget: null,

  onLoad: function (options) {
    wx.showLoading({
      title: '正在生成',
    });
    wx.getStorage({
      key: field.SHARE_TEMPLATE,
      success: res => {
        if (res.errMsg.indexOf('ok') > -1) {
          // getImageStream({
          //   url: res.data.glamourUrls[0],
          //   uid: APP.globalData.userInfo.uid,
          //   token: APP.globalData.userInfo.token
          // }).then(e => {
          //   const originImageUrl = res.data.glamourUrls[0];
          //   res.data.glamourUrls[0] = 'data:image/png;base64,' + wx.arrayBufferToBase64(e);
          //   this.setData({
          //     subject: res.data,
          //     'share.title': res.data.title,
          //     'share.content': res.data.description,
          //     'share.image_url': originImageUrl
          //   });
          //   this.initWidget(res.data);
          // });
          wx.downloadFile({
            url: res.data.glamourUrls[0],
            success: e => {
              console.log(e);
              if (res.errMsg.indexOf('ok') > -1) {
                this.setData({
                  subject: res.data,
                  'share.title': res.data.title,
                  'share.content': res.data.description,
                  'share.image_url': e.tempFilePath
                });
                this.initWidget(res.data);
              } else {
                log.warn('[作品分享]网络图片下载失败', e.errMsg);
              }
            },
            fail: e => {
              log.warn('[作品分享]网络图片下载失败', e.errMsg);
            }
          });
        } else {
          wx.showToast({ title: '分享模板生成失败' });
          log.warn('[作品分享]分享模板生成失败', res.errMsg);
        }
      },
      fail: e => {
        wx.showToast({ title: '分享模板生成失败' });
        log.warn('[作品分享]分享模板生成失败', e.errMsg);
      }
    });
  },

  // 初始化实例
  initWidget(data) {
    this.widget = this.selectComponent('.widget');
    setTimeout(() => {
      this.generateCanvas(data);
    }, 500);
  },

  // 构建Canvas
  generateCanvas(data) {
    const TEMPLATE = this.data.templateList[this.data.template];
    const p1 = this.widget.renderToCanvas({
      wxml: TEMPLATE.html(data, data.glamourUrls[0]),
      style: TEMPLATE.css
    });
    p1.then(res => {
      wx.hideLoading();
      console.log('success', res);
    }).catch(e => {
      wx.hideLoading();
      console.log('render to canvas error', e);
      wx.showModal({
        title: '分享模板构建失败',
        content: e.errMsg || e.message || '出现错误',
        showCancel: false,
        success: wx.navigateBack.bind(this)
      });
      log.info('[作品分享]canvas构建失败！', e);
    });
    setTimeout(() => {
      this.extraImage().then(res => {
        this.setData({
          imageUrl: res.tempFilePath
        });
      });
    }, 500);
  },

  // 点选分享
  onSelect(e) {
    switch (e.detail.index) {
    case 2:
      this.shareCallback();
      this.selectComponent('#wb-share-button').click();
      break;
    case 3:
      this.extraImage().then(res => {
        wx.saveImageToPhotosAlbum({
          filePath: res.tempFilePath
        });
      });
      break;
    default:
    }
  },

  // 导出图片
  extraImage() {
    return new Promise((reslove, reject) => {
      const p2 = this.widget.canvasToTempFilePath();
      setTimeout(() => {
        p2.then(res => {
          reslove(res);
        }).catch(reject);
      }, 500);
    });
  },

  // 切换模板
  handleSwitchTemplate(e) {
    wx.showLoading({
      title: '正在切换',
    });
    const INDEX = parseInt(e.currentTarget.dataset.index);
    this.setData({
      template: INDEX
    });
    this.generateCanvas(this.data.subject);
  },

  // 转发
  onShareAppMessage(e) {
    this.shareCallback();
    return {
      title: this.data.subject.title,
      path: '/pages/detail/detail?id=' + this.data.subject.glamourId,
      imageUrl: this.data.imageUrl
    };
  },

  // 转发到朋友圈
  onShareTimeline(e) {
    this.shareCallback();
    return {
      title: this.data.subject.title,
      path: '/pages/detail/detail?id=' + this.data.subject.glamourId,
      imageUrl: this.data.imageUrl
    };
  },

  // 转发成功回调
  shareCallback() {
    if (APP.globalData.userInfo.uid) {
      log.info('[作品转发回调]作品转发回调', this.data.subject.glamourId);
      api({
        url: 'glamour/glamourShare',
        method: 'POST',
        data: {
          uid: APP.globalData.userInfo.uid,
          token: APP.globalData.userInfo.token,
          glamourId: this.data.subject.glamourId
        }
      });
    }
  }
})