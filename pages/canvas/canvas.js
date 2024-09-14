// pages/canvas/canvas.js
import field from "../../configs/field";
import log from '../../utils/log';
import { api } from "../../utils/http";

const device = wx.getSystemInfoSync();
const pWidth = device.screenWidth;
const APP = getApp();
const TEMPLATES = [
  { width: 720, height: 950, imageHeight: pWidth - 60 },
  { width: 720, height: 1500, imageHeight: (pWidth - 60) / 9 * 16 },
  { width: 720, height: 700, imageHeight: (pWidth - 60) / 16 * 9 },
];

const THEME_STYLE = {
  light: {
    bgc: '#fff',
    color1: '#232323',
    color2: '#242424',
  },
  dark: {
    bgc: '#333',
    color1: '#fff',
    color2: '#dfdfdf',
  }
};

Page({
  data: {
    template: TEMPLATES,
    templateIndex: 0,
    width: 720,
    height: 950,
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
  canvas: null,

  onLoad: async function (options) {
    wx.showLoading({
      title: '正在生成',
    });
    this.getStorage();
  },
  getStorage() {
    // 从缓存中加载初始数据
    wx.getStorage({
      key: field.SHARE_TEMPLATE,
      success: res => {
        if (res.errMsg.indexOf('ok') > -1) {
          wx.downloadFile({
            url: res.data.images[0].imageUrl.replace('http://', 'https://').replace('pic.ffxivsc.cn', 'image-proxy.ffxivsc.cn'),
            success: response => {
              console.log('downloadFile', response)
              this.setData({
                subject: res.data,
                'share.title': res.data.title,
                'share.content': res.data.description,
                'share.image_url': response.tempFilePath
              });
              this.initWidget(res.data);
            },
            fail: (e) => {
              console.log('downloadFile fail', e);
              wx.showModal({
                content: 'getImage服务错误，请联系管理员',
                showCancel: false
              });
              wx.hideLoading();
            }
          })
        } else {
          wx.showToast({ title: '分享模板生成失败', icon: 'none' });
          log.warn('[作品分享]分享模板生成失败3', res.errMsg);
        }
      },
      fail: e => {
        wx.showToast({ title: '分享模板生成失败', icon: 'none' });
        log.warn('[作品分享]分享模板生成失败4', e.errMsg);
      }
    });
  },

  // 变更canvas宽高
  initWidget(subject) {
    this.setData({
      width: TEMPLATES[this.data.templateIndex].width,
      height: TEMPLATES[this.data.templateIndex].height
    }, () => {
      // 开始渲染canvas
      this.render(subject, pWidth - 60, TEMPLATES[this.data.templateIndex].imageHeight);
    });
  },

  // 开始渲染canvas
  render(subject, imageWidth, imageHeight) {
    const query = wx.createSelectorQuery()
    query.select('#myCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        const canvas = this.canvas = res[0].node;
        const ctx = canvas.getContext('2d');
        const dpr = device.pixelRatio;
        // 画布自适应尺寸
        canvas.width = res[0].width * dpr;
        canvas.height = res[0].height * dpr;
        ctx.scale(dpr, dpr);
        // 清空画布
        // console.log(canvas);
        // ctx.clearRect(0, 0, pWidth, 100);
        // 绘制背景色
        ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme].bgc;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // 绘制作品名
        ctx.font = "20px serif";
        ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme].color1;
        ctx.fillText(subject.title, 10 * dpr, imageHeight + 50, imageWidth);
        // 绘制用户名
        const textWidth = ctx.measureText(subject.title);
        ctx.font = "10px serif";
        ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme].color2;
        ctx.fillText('@' + subject.name, 12 * dpr + textWidth.width, imageHeight + 52, 157.5 * dpr);
        // 绘制描述
        let descArray = [];
        let str = subject.description;
        let i = 0;
        while (str.length > 0) {
          descArray.push(str.substring(i, 30));
          str = str.substring(i + 30);
          i++;
        }
        descArray.forEach((item, index) => {
          ctx.fillText(item, 10 * dpr, imageHeight + 70 + (index * 12), 167.5 * dpr);
        });
        // 绘制版权信息
        ctx.font = "6.8px custom";
        ctx.fillStyle = "#888";
        ctx.textAlign = "end";
        ctx.fillText('Photo Code:' + subject.chakaId + ' Posted Time: YYYY/MM/DD', imageWidth + 30, imageHeight + 140, imageWidth);
        ctx.font = "6.8px custom";
        ctx.fillText('FINAL FANTASY XIV © 2010 - 2021 SQUARE ENIX CO., LTD. All Rights Reserved.该模板由光之收藏家生成', imageWidth + 30, imageHeight + 150, imageWidth);

        // 绘制图片 1200 * 1200
        const IMG_DATA = subject.images[0];
        console.log(IMG_DATA);
        const img = canvas.createImage();
        img.src = IMG_DATA.imageUrl;
        img.onload = function (res) {
          let width, height;
          let startX = 20; // 图像绘制起始点X坐标
          let startY = 20; // 图像绘制起始点Y坐标
          if (IMG_DATA.imageWidth > IMG_DATA.imageHeight) {
            height = imageHeight;
            width = height / IMG_DATA.imageHeight * IMG_DATA.imageWidth;
            startX = imageWidth / 2 - width / 2 + 25;
          } else {
            width = imageWidth;
            height = width / IMG_DATA.imageWidth * IMG_DATA.imageHeight;
            startY = imageHeight / 2 - height / 2 - 20;
          }
          console.log(IMG_DATA.imageWidth, IMG_DATA.imageHeight, width, height);
          // 创建图像矩形显示区
          ctx.rect(20, 20, imageWidth, imageHeight);
          ctx.clip();
          ctx.drawImage(img, 0, 0, IMG_DATA.imageWidth, IMG_DATA.imageHeight, startX, startY, width, height);
        }
        wx.hideLoading();
      })
  },

  // 切换模板
  handleSwitchTemplate(e) {
    if (!this.data.subject) {
      return wx.showModal({
        content: '模板生成异常',
        showCancel: false,
        success: e => {
          e.confirm && wx.navigateBack();
        }
      })
    }
    wx.showLoading({
      title: '正在切换',
    });
    const INDEX = parseInt(e.currentTarget.dataset.index);
    this.setData({
      templateIndex: INDEX
    });
    this.initWidget(this.data.subject);
  },

  // 点选分享
  onSelect(e) {
    switch (e.detail.index) {
    case 2:
      this.shareCallback();
      this.selectComponent('#wb-share-button').click();
      break;
    case 3:
      wx.showLoading({
        title: '正在处理',
      });
      wx.canvasToTempFilePath({
        canvas: this.canvas,
        success: res => {
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: res => {
              if (res.errMsg.indexOf('ok') > -1) {
                wx.showToast({
                  title: '保存成功',
                  icon: 'success'
                });
              } else {
                wx.hideLoading()
              }
            },
            fail() {
              wx.hideLoading()
            }
          });
        }
      });
      break;
    default:
    }
  },

  // 转发
  onShareAppMessage(e) {
    this.shareCallback();
    return {
      title: this.data.subject.title,
      path: '/pages/detail/detail?id=' + this.data.subject.glamourId
    };
  },

  // 转发到朋友圈
  onShareTimeline(e) {
    this.shareCallback();
    return {
      title: this.data.subject.title,
      path: '/pages/detail/detail?id=' + this.data.subject.glamourId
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
});