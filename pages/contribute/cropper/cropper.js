import { upload } from '../../../utils/http';
import log from '../../../utils/log';
const APP = getApp();

// 获取应用实例
Page({
  data: {
    type: 0, // [0:幻化投稿][1:摄影投稿]
    src: '',
    width: 225, // 宽度
    height: 400, // 高度
    max_width: 400,
    max_height: 400,
    disable_rotate: true, // 是否禁用旋转
    disable_ratio: true, // 锁定比例
    limit_move: true, // 是否限制移动
    max: 0, // 最大上传数量，用于在上传完毕后追加上传位
  },
  onShow: function () {
    const options = this.options;
    let data = {
      max_width: APP.globalData.deviceInfo.windowWidth - 40,
      max_height: APP.globalData.deviceInfo.windowHeight,
    }
    switch (options.type) {
    case '2':
      data.width = APP.globalData.deviceInfo.windowWidth - 40;
      data.height = 400;
      data.disable_ratio = false;
      wx.getImageInfo({
        src: options.url,
        success: res => {
          data.height = (res.height / res.width).toFixed(2) * data.width;
          if (data.height > APP.globalData.deviceInfo.windowHeight - 150) {
            data.height = data.height * 0.8;
            data.width = data.width * 0.8;
          }
          this.generateInit(options, data);
        },
        fail: wx.navigateBack.bind(this)
      });
      break;
    case '3':
      data.width = APP.globalData.deviceInfo.windowWidth - 40;
      data.height = data.width / 16 * 5;
      this.generateInit(options, data);
    default:
      this.generateInit(options, data);
    }
  },
  generateInit(options, data) {
    this.setData(data);
    this.cropper = this.selectComponent("#image-cropper");
    // this.cropper.upload(); //上传图片
    this.cropper.imgReset();
    this.setData({
      type: parseInt(options.type),
      src: options.url,
      max: parseInt(options.max)
    });
  },
  cropperload(e) {
    console.log('cropper加载完成');
  },
  loadimage(e) {
    wx.hideLoading();
    console.log('图片');
    this.cropper.imgReset();
  },
  handleClickSubmit(e) {
    if (this.cropper) {
      this.cropper._click(e.detail);
    } else {
      log.warn('[图片裁剪]handleClickSubmit', '组件未找到');
      wx.showModal({
        content: '无法完成该操作，请重试！',
        showCancel: false,
        success: () => {
          this.cropper = this.selectComponent("#image-cropper");
          this.cropper.imgReset();
        }
      });
    }
  },
  clickcut(e) {
    const _SELF = e;
    if (this.data.type === 0 && (e.detail.width < 405 || e.detail.height < 720)) {
      return wx.showModal({
        title: '图片尺寸不达标',
        content: '当前选择的区域裁剪尺寸未达到最低要求（405*720），当前为：' + e.detail.width + '|' + e.detail.height,
      });
    }
    wx.showLoading({
      title: '正在上传',
      mask: true
    });
    upload({
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token,
      file: e.detail.url,
      type: this.options.type,
      zone: this.options.zone
    }).then(res => {
      if (this.options.type !== '3') {
        const PAGES = getCurrentPages();
        const PrevPage = PAGES[PAGES.length - 2];
        const ID = parseInt(this.options.id);
        const IMAGES = PrevPage.data.images;
        const INDEX = IMAGES.findIndex(item => item.dragId === ID);
        IMAGES[INDEX].url = res.data.url;
        IMAGES[INDEX].id = res.data.id;
        // 追加上传ITEM判断 - 开始
        if (IMAGES.length < this.data.max) {
          IMAGES.push(PrevPage.generateImageItem());
        }
        // 追加上传ITEM判断 - 结束
        PrevPage.setData({
          images: IMAGES,
        });
        wx.hideLoading();
      } else {
        const eventChannel = this.getOpenerEventChannel();
        eventChannel.emit('onConfirmChange', {
          data: res.data.url
        });
      }
      wx.navigateBack();
    }).catch(err => {
      if (err.status === 2) {
        wx.showModal({
          title: '上传失败',
          content: '因为某些原因，图片处理失败了……可能是服务器故障引起的，要重试吗？',
          confirmText: '重试',
          success: e => {
            if (e.confirm) {
              this.clickcut(_SELF);
            }
          }
        });
      } else {
        wx.showModal({
          content: err.message || err.errMsg || err.data.message,
          showCancel: false,
          success: () => {
            wx.navigateBack();
          }
        });
      }
      wx.hideLoading();
    });
    //图片预览
    // wx.previewImage({
    //   current: e.detail.url, // 当前显示图片的http链接
    //   urls: [e.detail.url] // 需要预览的图片http链接列表
    // })
  },
  upload() {
    let that = this;
    wx.chooseImage({
      count: 1,
      sizeType: ['original'],
      sourceType: ['album'],
      success(res) {
        wx.showLoading({
          title: '加载中',
        })
        const tempFilePaths = res.tempFilePaths[0];
        // 重置图片角度、缩放、位置
        that.cropper.imgReset();
        that.setData({
          src: tempFilePaths
        });
      }
    })
  },
  setWidth(e) {
    this.setData({
      width: e.detail.value < 10 ? 10 : e.detail.value
    });
    this.setData({
      cut_left: this.cropper.data.cut_left
    });
  },
  setHeight(e) {
    this.setData({
      height: e.detail.value < 10 ? 10 : e.detail.value
    });
    this.setData({
      cut_top: this.cropper.data.cut_top
    });
  },
  switchChangeDisableRatio(e) {
    // 设置宽度之后使剪裁框居中
    this.setData({
      disable_ratio: e.detail.value
    });
  },
  setCutTop(e) {
    this.setData({
      cut_top: e.detail.value
    });
    this.setData({
      cut_top: this.cropper.data.cut_top
    });
  },
  setCutLeft(e) {
    this.setData({
      cut_left: e.detail.value
    });
    this.setData({
      cut_left: this.cropper.data.cut_left
    });
  },
  switchChangeDisableRotate(e) {
    // 开启旋转的同时不限制移动
    if (!e.detail.value) {
      this.setData({
        limit_move: false,
        disable_rotate: e.detail.value
      });
    } else {
      this.setData({
        disable_rotate: e.detail.value
      });
    }
  },
  switchChangeLimitMove(e) {
    // 限制移动的同时锁定旋转
    if (e.detail.value) {
      this.setData({
        disable_rotate: true
      });
    }
    this.cropper.setLimitMove(e.detail.value);
  },
  switchChangeDisableWidth(e) {
    this.setData({
      disable_width: e.detail.value
    });
  },
  switchChangeDisableHeight(e) {
    this.setData({
      disable_height: e.detail.value
    });
  },
  rotate() {
    //在用户旋转的基础上旋转90°
    this.cropper.setAngle(this.cropper.data.angle += 90);
  },
  top() {
    this.data.top = setInterval(() => {
      this.cropper.setTransform({
        y: -3
      });
    }, 1000 / 60)
  },
  bottom() {
    this.data.bottom = setInterval(() => {
      this.cropper.setTransform({
        y: 3
      });
    }, 1000 / 60)
  },
  left() {
    this.data.left = setInterval(() => {
      this.cropper.setTransform({
        x: -3
      });
    }, 1000 / 60)
  },
  right() {
    this.data.right = setInterval(() => {
      this.cropper.setTransform({
        x: 3
      });
    }, 1000 / 60)
  },
  narrow() {
    this.data.narrow = setInterval(() => {
      this.cropper.setTransform({
        scale: -0.02
      });
    }, 1000 / 60)
  },
  enlarge() {
    this.data.enlarge = setInterval(() => {
      this.cropper.setTransform({
        scale: 0.02
      });
    }, 1000 / 60)
  },
  end(e) {
    clearInterval(this.data[e.currentTarget.dataset.type]);
  },

  // 变更预设比例
  handleChangeRatio(e) {
    const INDEX = e.target.dataset.index;
    console.log(INDEX);
    let data = {};
    data.width = APP.globalData.deviceInfo.windowWidth - 40;
    switch (parseInt(INDEX)) {
    case 1:
      data.height = data.width;
      break;
    case 2:
      data.height = data.width / 3 * 4;
      break;
    case 3:
      data.height = 400;
      break;
    case 4:
      data.height = data.width / 3 * 2;
      break;
    case 5:
      data.height = data.width / 16 * 9;
      break;
    default:
    }
    this.setData(data);
  }
})