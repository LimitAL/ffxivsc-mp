// pages/canvasForGlamour/canvasForGlamour.js
import field from "../../configs/field";
import log from '../../utils/log';
import { api } from "../../utils/http";

const device = wx.getSystemInfoSync();
const pWidth = device.screenWidth;
const APP = getApp();
const TEMPLATES = [
  { width: 720, height: 750 },
  { width: 720, height: 750 },
  // { width: 720, height: 1500 },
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
    height: 750,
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
  subjects: null,
  avatar: null,

  onLoad: async function (options) {
    wx.showLoading({
      title: '正在生成',
      mask: true
    });
    this.getStorage();
  },
  getStorage() {
    // 从缓存中加载初始数据
    wx.getStorage({
      key: field.SHARE_TEMPLATE,
      success: res => {
        if (res.errMsg.indexOf('ok') > -1) {

          // 获取投稿图片
          wx.downloadFile({
            url: res.data.glamourUrls[0].replace('http://', 'https://').replace('pic.ffxivsc.cn', 'image-proxy.ffxivsc.cn'),
            success: response => {
              console.log('downloadFile', response)
              this.setData({
                subject: res.data,
                'share.title': res.data.title,
                'share.content': res.data.description,
                'share.image_url': response.tempFilePath
              });
              this.subjects = res.data;
              this.initWidget();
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

          // // 获取用户头像
          res.data.avatar && wx.downloadFile({
            url: res.data.avatar.replace('http://', 'https://').replace('pic.ffxivsc.cn', 'image-proxy.ffxivsc.cn') + '?w=200',
            success: response => {
              this.avatar = response.tempFilePath;
              if (this.subject) {
                this.initWidget();
              }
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
  initWidget(subject = this.subjects, avatar = this.avatar) {
    this.setData({
      width: TEMPLATES[this.data.templateIndex].width,
      height: TEMPLATES[this.data.templateIndex].height
    }, () => {
      // 开始渲染canvas
      this.render(subject, avatar);
    });
  },

  // 开始渲染canvas
  render(subject, avatar) {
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
        try {
          this['renderTemplate' + (this.data.templateIndex + 1)](subject, ctx, canvas, avatar);
        } catch (e) {
          log.error('[创建分享模板]renderTemplate', e, this.data.templateIndex, subject);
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
    this.initWidget(this.data.subject, this.avatar);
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
  // 模板1
  renderTemplate1(subject, ctx, canvas, avatar) {
    // 绘制作品编号
    ctx.font = "10px custom";
    ctx.fillStyle = "#888";
    ctx.textAlign = "end";
    ctx.fillText(subject.glamourId, pWidth - 30, 20, pWidth - 30);
    // 绘制作品名
    ctx.font = "14px serif";
    ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme || 'light'].color1;
    let titleArr = [''];
    let titleStr = subject.title.split('');
    let r = 0; // 当前操作的行
    do {
      if (ctx.measureText(titleArr[r]).width > pWidth * 0.3) {
        r++;
        titleArr[r] = '';
      }
      titleArr[r] = titleArr[r] + titleStr.shift();
    } while (titleStr.length > 0)
    titleArr.forEach((text, index) => {
      ctx.fillText(text, pWidth - 30, pWidth * 0.18 + pWidth * 0.05 * (index + 1), pWidth - 30);
    });
    // 绘制用户名
    ctx.font = "8px serif";
    ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme || 'light'].color2;
    ctx.fillText('@' + subject.name, pWidth - 30, 120, pWidth - 30);
    // 绘制道具列表
    subject.item.forEach((item, i) => {
      ctx.fillText(item.name + (item.color ? ` / ${item.color}` : ''), pWidth - 30, 140 + (i * 14), pWidth - 30);
    });
    let width = pWidth * 0.5;
    let height = width / 405 * 720;
    // console.log(width, height);
    // 绘制版权信息
    ctx.font = "6.8px custom";
    ctx.fillStyle = "#888";
    ctx.textAlign = "center";
    ctx.fillText('FINAL FANTASY XIV © 2010 - 2021 SQUARE ENIX CO., LTD. All Rights Reserved.该模板由光之收藏家生成', pWidth / 2, height + 30);

    // 绘制图片 1200 * 1200
    const IMG_DATA = subject.glamourUrls[0];
    const img = canvas.createImage();
    img.src = IMG_DATA;
    img.onload = function () {
      // 创建图像矩形显示区
      ctx.rect(20, 20, width, height);
      ctx.clip();
      ctx.drawImage(img, 20, 20, width, height);
    }
  },

  // 模板2
  renderTemplate2(subject, ctx, canvas, avatar) {
    let width = pWidth * 0.5;
    let height = width / 405 * 720;
    ctx.save();
    // 绘制作品编号
    ctx.font = pWidth * 0.02 + "px custom";
    ctx.fillStyle = "#888";
    ctx.fillText(subject.glamourId, width + 30, pWidth * 0.82 + 30, pWidth - 30);

    // 绘制用户名
    ctx.font = pWidth * 0.04 + "px serif";
    ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme].color2;
    ctx.fillText('' + subject.name, width + 30, pWidth * 0.18, pWidth - 30);
    // 绘制作品名
    ctx.font = pWidth * 0.02 + "px serif";
    ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme].color1;
    ctx.fillText(subject.title, width + 30, pWidth * 0.23, pWidth - 30);
    // 绘制中段文本
    // ctx.font = pWidth * 0.015 + "px custom";
    // ctx.fillText('最终幻想 XIV 光之收藏家', width + 30, pWidth * 0.24, pWidth - 30);
    // 绘制道具列表
    ctx.textAlign = "end";
    ctx.font = pWidth * 0.02 + "px serif";
    subject.item.forEach((item, i) => {
      ctx.fillText(item.name + (item.color ? ` / ${item.color}` : ''), pWidth - 30, pWidth * 0.35 + (i * pWidth * 0.04), pWidth - 30);
    });
    // 绘制作品标签
    ctx.font = pWidth * 0.015 + "px custom";
    ctx.fillStyle = THEME_STYLE[APP.globalData.deviceInfo.theme].color2;
    ctx.fillText(subject.raceName + '-' + subject.sexName + '/' + subject.jobName, pWidth - 30, pWidth * 0.82 + 30, pWidth - 30);
    // 绘制信息区上下线条
    ctx.strokeStyle = THEME_STYLE[APP.globalData.deviceInfo.theme].color2;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width + 30, 20);
    ctx.lineTo(pWidth - 30, 20);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(width + 30, height + 20);
    ctx.lineTo(pWidth - 30, height + 20);
    ctx.stroke();
    // 绘制上部三角形
    const lineWidth = pWidth - width;
    const triangleWidth = pWidth * 0.015;
    ctx.beginPath();
    ctx.moveTo(width + lineWidth / 2, 22);
    ctx.lineTo(width + lineWidth / 2 + triangleWidth, 22);
    ctx.lineTo(width + lineWidth / 2 + triangleWidth / 2, 22 + triangleWidth);
    ctx.closePath();
    ctx.fill();
    // 绘制底部三角形
    ctx.beginPath();
    ctx.moveTo(width + lineWidth / 2, height + 18);
    ctx.lineTo(width + lineWidth / 2 + triangleWidth, height + 18);
    ctx.lineTo(width + lineWidth / 2 + triangleWidth / 2, height + 18 - triangleWidth);
    ctx.closePath();
    ctx.fill();
    // 绘制三个定位矩形
    ctx.rect(width + 30, pWidth * 0.02 + 30, pWidth * 0.05, pWidth * 0.03);
    ctx.rect(width + 30, pWidth * 0.18 + 30, pWidth * 0.05, pWidth * 0.03);
    ctx.rect(width + 30, pWidth * 0.76 + 30, pWidth * 0.05, pWidth * 0.03);
    ctx.fill();
    // 绘制版权信息
    ctx.font = "6.8px custom";
    ctx.fillStyle = "#888";
    ctx.textAlign = "center";
    ctx.fillText('FINAL FANTASY XIV © 2010 - 2021 SQUARE ENIX CO., LTD. All Rights Reserved.该模板由光之收藏家生成', pWidth / 2, height + 30);
    // 绘制图片 1200 * 1200
    const IMG_DATA = subject.glamourUrls[0];
    const img = canvas.createImage();
    img.src = IMG_DATA;
    img.onload = function () {
      // 创建图像矩形显示区
      ctx.rect(20, 20, width, height);
      ctx.clip();
      ctx.drawImage(img, 20, 20, width, height);
    }

    // 绘制用户头像
    const avatarImg = canvas.createImage();
    avatarImg.src = avatar;
    avatarImg.onload = function () {
      // 创建图像矩形显示区
      let avatarSize = pWidth * 0.1;
      let startX = pWidth - 30 - avatarSize;
      console.log("startX", startX);
      ctx.restore();
      ctx.rect(startX, pWidth * 0.11, avatarSize, avatarSize);
      // ctx.clip();
      ctx.drawImage(avatarImg, startX, pWidth * 0.11, avatarSize, avatarSize);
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
    if (APP.globalData.userInfo.uid && this.data.subject.glamourId) {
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
    } else {
      log.error('[幻化模板分享]shareCallback', '转发回调缺失关键参数', this.data.subject);
    }
  }
});