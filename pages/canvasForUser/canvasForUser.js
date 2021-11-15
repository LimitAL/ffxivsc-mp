// pages/canvasForUser/canvasForUser.js
import field from "../../configs/field";
import { getUserQRCodeStream, getImageStream } from "../../utils/http";
import log from "../../utils/log";

const APP = getApp();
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
const device = wx.getSystemInfoSync();
const pWidth = device.screenWidth;

Page({
  data: {
    width: 720,
    height: 750,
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
  subject: null,

  onLoad: function (options) {
    wx.showLoading({
      title: '正在生成',
      mask: true
    });
    this.render();
  },

  // 构建canvas基本结构
  render() {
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
        console.log('render', APP.globalData.deviceInfo.theme, THEME_STYLE[APP.globalData.deviceInfo.theme]);
        ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme].bgc;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        this.renderData(ctx, canvas, res[0].width);
      })
  },

  // 数据加载开始
  renderData(ctx, canvas, cWidth) {
    // 获取本地数据
    wx.getStorage({
      key: field.QRCODE_TEMPLATE,
      success: res => {
        if (res.errMsg.indexOf('ok') > -1) {
          this.subject = res.data;
          // 绘制文本信息与基本结构
          this.buildText(ctx, canvas, res.data, cWidth);
          // 加载用户头像
          // this.getAvatarImage(ctx, canvas, res.data);
          // 加载用户顶图
          ctx.save();
          this.getHeaderImage(ctx, canvas, res.data, cWidth);
          // 加载用户二维码
          this.getQRCodeString(ctx, canvas, res.data);
        } else {
          wx.hideLoading();
          wx.showModal({
            title: '数据错误',
            content: '本地数据获取失败！',
            success: wx.navigateBack.bind(this)
          });
          log.error('[用户卡片分享]本地数据获取失败！', res);
        }
      },
      fail: wx.hideLoading.bind(this, {
        success: wx.showModal.bind(this, {
          title: '数据错误',
          content: '本地数据获取失败！',
          success: wx.navigateBack.bind(this)
        })
      })
    });
  },

  // 绘制文本信息与基本结构
  buildText(ctx, canvas, data, cWidth) {
    // 绘制用户名
    ctx.font = 'normal bold ' + pWidth * 0.06 + "px serif";
    ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme || 'light'].color1;
    const WIDTH = ctx.measureText(data.name).width;
    ctx.fillText(data.name, pWidth / 2 - WIDTH / 2, pWidth - pWidth / 2);
    // 绘制签名
    ctx.font = pWidth * 0.03 + "px serif";
    let sWidth = ctx.measureText(data.signature).width;
    let signature = data.signature;
    while (sWidth >= cWidth) {
      signature = signature.substring(0, signature.length - 3);
      signature += '...';
      sWidth = ctx.measureText(signature).width;
    }
    ctx.fillText(data.signature, pWidth / 2 - sWidth / 2, pWidth - pWidth / 2 + pWidth * 0.06);
    // 绘制数据
    ctx.font = 'normal bold ' + pWidth * 0.04 + "px serif";
    let tWidth = ctx.measureText(data.worksNum).width;
    ctx.fillText(data.worksNum, pWidth * 0.53 - tWidth / 2, pWidth / 3.5);
    tWidth = ctx.measureText(data.forkNum).width;
    ctx.fillText(data.forkNum, pWidth * 0.53 + pWidth * 0.15 - tWidth / 2, pWidth / 3.5);
    tWidth = ctx.measureText(data.fansNum).width;
    ctx.fillText(data.fansNum, pWidth * 0.53 + pWidth * 0.15 * 2 - tWidth / 2, pWidth / 3.5);
    ctx.font = pWidth * 0.03 + "px serif";
    ctx.fillText('作品', pWidth * 0.5, pWidth / 3);
    ctx.fillText('关注', pWidth * 0.5 + pWidth * 0.15, pWidth / 3);
    ctx.fillText('粉丝', pWidth * 0.5 + pWidth * 0.15 * 2, pWidth / 3);
    // 绘制辅助描述文本
    ctx.font = pWidth * 0.02 + "px serif";
    ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme || 'light'].color2;
    const SUB_TEXT = '使用光之收藏家扫码打开';
    const SUB_WIDTH = ctx.measureText(SUB_TEXT).width;
    ctx.fillText(SUB_TEXT, pWidth / 2 - SUB_WIDTH / 2, pWidth - 10);
  },

  // 加载用户二维码
  getQRCodeString(ctx, canvas) {
    getUserQRCodeStream(this.options.uid).then(res => {
      // 绘制
      const avatarImg = canvas.createImage();
      avatarImg.src = 'data:image/png;base64,' + wx.arrayBufferToBase64(res);
      avatarImg.onload = function () {
        // 创建图像矩形显示区
        let avatarSize = pWidth / 3;
        let startX = pWidth / 3;
        ctx.rect(startX, pWidth * 0.6, avatarSize, avatarSize);
        ctx.drawImage(avatarImg, startX, pWidth * 0.6, avatarSize, avatarSize);
      }
    }).catch(e => {
      wx.hideLoading();
      log.error('[用户卡片分享]二维码生成异常', e);
    });
  },

  // 加载用户头像
  getAvatarImage(ctx, canvas, data) {
    getImageStream({
      url: data.avatar || 'https://pic.imgdb.cn/item/5d46a63a451253d178528c79.jpg',
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }).then(e => {
      // 绘制
      const avatarImg = canvas.createImage();
      avatarImg.src = 'data:image/png;base64,' + wx.arrayBufferToBase64(e);
      avatarImg.onload = function () {
        // 创建图像矩形显示区
        let avatarSize = pWidth / 3;
        let startX = pWidth * 0.1;

        ctx.beginPath();
        ctx.arc(startX + avatarSize / 2, pWidth * 0.1 + avatarSize / 2, pWidth / 6 + pWidth * 0.01, 0, Math.PI * 2);
        ctx.fillStyle = "#dfdfdf";
        ctx.fill();
        ctx.closePath();
        ctx.beginPath();

        ctx.arc(startX + avatarSize / 2, pWidth * 0.1 + avatarSize / 2, pWidth / 6, 0, Math.PI * 2);
        ctx.clip();
        ctx.save();
        ctx.drawImage(avatarImg, startX, pWidth * 0.1, avatarSize, avatarSize);
        ctx.restore();
        wx.hideLoading();
      }
    }).catch(e => {
      wx.hideLoading();
      log.error('[用户卡片分享]加载用户头像失败！', e);
    });
  },

  // 加载用户顶图
  getHeaderImage(ctx, canvas, data, cWidth) {
    let self = this;
    getImageStream({
      url: data.headImageUrl || 'http://static.arinsinfinity.com/ffxiv/ffxivsc/H87b0eeeb4c3344d6a908bda4947f578cg.jpg',
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token
    }).then(e => {
      // 绘制
      const headImage = canvas.createImage();
      headImage.src = 'data:image/png;base64,' + wx.arrayBufferToBase64(e);
      headImage.onload = function () {
        // 创建图像不规则显示区
        const RADIU = pWidth * 0.05;
        const CANVAS_WIDTH = cWidth;
        // 起始点
        ctx.beginPath();
        ctx.fillStyle = 'red';
        ctx.moveTo(0, 0);
        ctx.lineTo(0, pWidth * 0.3)
        ctx.arcTo(0, pWidth * 0.2, pWidth * 0.2, pWidth * 0.2, RADIU);
        ctx.lineTo(CANVAS_WIDTH - pWidth * 0.2, pWidth * 0.2);
        ctx.arcTo(CANVAS_WIDTH, pWidth * 0.2, CANVAS_WIDTH, pWidth * 0.3, RADIU);
        ctx.lineTo(CANVAS_WIDTH, 0);
        ctx.closePath();
        ctx.fillStyle = '#ccc';
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.drawImage(headImage, 0, 0, CANVAS_WIDTH, CANVAS_WIDTH / 16 * 5);
        ctx.restore();
        // ctx.globalCompositeOperation = 'destination-over';
        ctx.beginPath();
        self.getAvatarImage(ctx, canvas, data);
      }
    }).catch(e => {
      wx.hideLoading();
      log.error('[用户卡片分享]加载用户顶图失败！', e);
    });
  },

  // 点选分享
  onSelect(e) {
    switch (e.detail.index) {
    case 2:
      this.selectComponent('#wb-share-button').click();
      break;
    case 3:
      wx.canvasToTempFilePath({
        canvas: this.canvas,
        success: res => {
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath
          });
        }
      });
      break;
    default:
    }
  },

  // 转发
  onShareAppMessage(e) {
    return {
      title: this.subject.name,
      path: '/pages/author/author?id=' + this.options.uid
    };
  },

  // 转发到朋友圈
  onShareTimeline(e) {
    return {
      title: this.subject.name,
      path: '/pages/author/author?id=' + this.options.uid
    };
  },
})