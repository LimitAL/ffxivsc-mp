import { JOB_BY_SUBMIT, RACE, SEX } from '../../../../configs/options';
import { api } from "../../../../utils/http";
import log from '../../../../utils/log';
const APP = getApp();

Page({
  data: {
    title: '',
    name: '',
    avatar: '',
    filePath: '',
    jobId: 0,
    jobLabel: JOB_BY_SUBMIT[0].children[0].text, // 职业名称
    jobOptions: [JOB_BY_SUBMIT, JOB_BY_SUBMIT[0].children],
    raceId: 0,
    raceLabel: RACE[0], // 种族名称
    sexId: 0,
    sexLabel: SEX[0], // 性别名称
    RACE,
    SEX,
    items: [{
      category: '主手',
      categoryId: 1,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '副手',
      categoryId: 2,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '头部',
      categoryId: 3,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '身体',
      categoryId: 4,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '手部',
      categoryId: 5,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '下身',
      categoryId: 7,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '脚部',
      categoryId: 8,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '耳坠',
      categoryId: 9,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '项环',
      categoryId: 10,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '手镯',
      categoryId: 11,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '左戒指',
      categoryId: 12,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }, {
      category: '右戒指',
      categoryId: 13,
      icons: '',
      name: '',
      dye1: null,
      dye2: null
    }],
    dyes: [],
    version: '',
    versionToLow: 0,
    type: 1,
    switch: {
      right: true,
      position: true,
      placeholder: false
    }
  },

  onLoad() {
    this.getDyes()
    const version = wx.getAppBaseInfo().SDKVersion
    this.setData({
      version,
      name: APP.globalData.userInfo.name,
      avatar: APP.globalData.userInfo.avatar,
      versionToLow: this.compareVersion(version, '3.6.0')
    })
  },

  handleTapAppend() {
    wx.navigateTo({
      url: '/subPackages/skyline/pages/item/item',
      routeType: 'wx://bottom-sheet',
      success: (res) => {
        res.eventChannel.emit('acceptDataFromOpenerPage', {
          jobId: this.data.jobId,
          raceId: this.data.raceId,
          sexId: this.data.sexId
        })
      }
    })
  },

  handleTapSave() {
    wx.showLoading({
      title: '正在保存',
    })
    this.createSelectorQuery()
      .select("#target")
      .node()
      .exec(res => {
        const node = res[0].node
        node.takeSnapshot({
          success: (res) => {
            wx.saveImageToPhotosAlbum({
              filePath: res.tempFilePath,
              success: () => {
                wx.showToast({ title: '保存成功' })
              },
              fail: () => {
                wx.hideLoading()
              }
            })
          },
          fail(res) {
            console.log('fail', res)
            wx.hideLoading()
          }
        })
      })
  },

  handleTapImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album'],
      success: res => {
        log.info('[本地幻化模板]上传图片 success', res.tempFiles.length)
        this.setData({
          filePath: res.tempFiles[0].tempFilePath
        })
      },
      fail: e => {
        log.error('[本地幻化模板]上传图片 err', e)
      }
    })
  },

  handleJobPickerColumnChange(event) {
    if (event.detail.column === 0) {
      this.setData({
        'jobOptions[1]': JOB_BY_SUBMIT[event.detail.value].children
      })
    }
  },

  handleJobPickerChange(event) {
    this.setData({
      jobId: JOB_BY_SUBMIT[event.detail.value[0]].children[event.detail.value[1]].id,
      jobLabel: JOB_BY_SUBMIT[event.detail.value[0]].children[event.detail.value[1]].text
    })
  },

  handleItemChange(event) {
    const itemsIndex = this.data.items.findIndex(item => item.categoryId === event.detail.subject.categoryId)
    this.setData({
      [`items[${itemsIndex}].icons`]: event.detail.item.data.iconUrl,
      [`items[${itemsIndex}].name`]: event.detail.item.data.itemName
    })
  },

  handleRacePickerChange(event) {
    this.setData({
      raceId: event.detail.value,
      raceLabel: RACE[event.detail.value]
    })
  },

  handleSexPickerChange(event) {
    this.setData({
      sexId: event.detail.value,
      sexLabel: SEX[event.detail.value]
    })
  },

  getDyes() {
    wx.showLoading({
      title: '正在获取染剂',
    });
    api({
      url: 'config/getColorConfig',
    }).then(res => {
      const DYES = res.data.map(dye => {
        dye.colorName = dye.typeName;
        dye.items = dye.items.map(item => {
          item.colorName = item.colorName.replace('染剂', '')
          return item
        })
        return dye
      })
      this.setData({
        dyes: [
          DYES,
          DYES[0].items
        ]
      })
      wx.hideLoading();
    }).catch(() => {
      wx.hideLoading();
    });
  },

  handleDyeChange(event) {
    console.log('handleDyeChange', event)
    const itemsIndex = this.data.items.findIndex(item => item.categoryId === event.detail.subject.categoryId)
    this.setData({
      [`items[${itemsIndex}].dye${event.detail.potision + 1}`]: event.detail.dye ? {
        name: event.detail.dye.colorName,
        value: event.detail.dye.colorCode
      } : null,
    })
  },

  compareVersion(v1, v2) {
    const v1l = v1.split('.')
    const v2l = v2.split('.')
    const len = Math.max(v1l.length, v2l.length)

    while (v1l.length < len) {
      v1l.push('0')
    }
    while (v2l.length < len) {
      v2l.push('0')
    }

    for (let i = 0; i < len; i++) {
      const num1 = parseInt(v1l[i])
      const num2 = parseInt(v2l[i])

      if (num1 > num2) {
        return 1
      } else if (num1 < num2) {
        return -1
      }
    }
    return 0
  },

  handleChangeTemplate(event) {
    const type = parseInt(event.target.dataset.type);
    this.setData({
      type
    })
  },

  handleSwitchChange(event) {
    this.setData({
      [`switch.${event.currentTarget.dataset.key}`]: event.detail.value
    })
  }
})