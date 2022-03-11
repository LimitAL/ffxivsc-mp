import { upload } from '../../../utils/http';
import log from '../../../utils/log';
import { loadCanvasImage } from './util';
const APP = getApp();

Page({
  data: {
    dpr: 2,
    imageSrc: '', // 用户选择的图片的地址
    areaTop: 0,
    initialWidth: 0,
    initialHeight: 0,
    initialX: 0,
    initialY: 0,
    initialScale: 1,
    clipSize: 0,

    x: 0,
    y: 0,
    scale: 1,

    canvasSize: 0,

    loading: false,
  },
  onLoad() {
    this.load(this.options.url);
  },
  load(url) {
    const imageSrc = url;

    const {
      windowWidth,
      windowHeight,
      pixelRatio
    } = wx.getSystemInfoSync();

    // 裁剪框是 600rpx，计算出对应的 px 值
    const clipSize = (windowWidth / 750) * 600;
    // 计算出裁剪框应该距离顶部的值，以便定位
    const areaTop = (windowHeight - clipSize) / 2;

    wx.getImageInfo({
      src: imageSrc,
      success: (res) => {
        const {
          width,
          height
        } = res;
        // 缩放一下图片使得图片的宽或者高等于裁剪框尺寸
        const scale = Math.max(clipSize / width, clipSize / height);
        const initialWidth = width * scale;
        const initialHeight = height * scale;

        this.setData({
          dpr: pixelRatio,
          imageSrc,
          areaTop,
          initialWidth,
          initialHeight,
          initialX: (clipSize - initialWidth) / 2,
          initialY: (clipSize - initialHeight) / 2,
          initialScale: scale,
          clipSize,
        });
      },
    })
  },
  onChange: function (e) {
    const {
      x,
      y
    } = e.detail;
    this.setData({
      x,
      y
    });
  },
  onScale: function (e) {
    const {
      x,
      y,
      scale
    } = e.detail;
    this.setData({
      x,
      y,
      scale
    });
  },
  onClickCancel() {
    wx.navigateBack();
  },
  onClickConfirm() {
    if (this.data.loading) return;
    wx.showLoading({
      title: '正在处理'
    });
    const {
      dpr,
      imageSrc,
      x,
      y,
      initialScale,
      scale,
      clipSize
    } = this.data;

    const totalScale = scale * initialScale;
    const sx = -x / totalScale;
    const sy = -y / totalScale;
    const canvasSize = clipSize / totalScale;

    this.setData({
      canvasSize,
      loading: true
    });

    const query = wx.createSelectorQuery();
    query
      .select('.canvas')
      .fields({
        node: true,
        size: true
      })
      .exec((res) => {
        if (!res) {
          wx.showModal({
            content: '未能获取到有效的节点，请重试',
            confirmText: '重试',
            success: e => {
              if (e.confirm) {
                this.onClickConfirm();
              } else {
                wx.navigateBack();
              }
            }
          });
          log.error('[用户头像裁剪]onClickConfirm', '未能获取到有效的节点，请重试');
        } else {
          const canvas = res[0].node;
          const context = canvas.getContext('2d');

          canvas.width = res[0].width * dpr;
          canvas.height = res[0].height * dpr;
          context.scale(dpr, dpr);

          // 在 canvas 上把原图上裁剪框对应的部分给画上去，然后导出
          loadCanvasImage(canvas, imageSrc).then((img) => {
            context.drawImage(
              img,
              sx,
              sy,
              canvasSize,
              canvasSize,
              0,
              0,
              canvasSize,
              canvasSize
            );

            wx.canvasToTempFilePath({
              canvas,
              success: (res) => {
                // 上传采集后图片
                upload({
                  uid: APP.globalData.userInfo.uid,
                  token: APP.globalData.userInfo.token,
                  file: res.tempFilePath,
                  type: 3,
                  zone: 'user'
                }).then(res => {
                  wx.hideLoading();
                  const eventChannel = this.getOpenerEventChannel();
                  eventChannel.emit('onConfirmChange', {
                    data: res.data.url
                  });
                  wx.navigateBack();
                }).catch(e => {
                  console.log(e);
                  wx.hideLoading();
                  wx.showModal({
                    title: '上传失败',
                    content: '上传失败，可能是服务器短时故障导致的，要重试吗？',
                    success: res => {
                      if (res.confirm) {
                        this.setData({
                          loading: false
                        });
                        this.onClickConfirm();
                      }
                    }
                  })
                });
              },
              fail: wx.hideLoading.bind(this)
            });
          }).catch(e => {
            console.log('catch', e);
          });
        }
      });
  },
})