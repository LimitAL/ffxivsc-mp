// subPackages/skyline/components/item-cell/item-cell.js
Component({
  options: {
    virtualHost: true
  },
  properties: {
    subject: Object,
    jobId: Number,
    sexId: Number,
    raceId: Number,
    dyes: Array
  },

  observers: {
    dyes: function (dyes) {
      if (dyes.length > 0) {
        this.setData({ dyesRange: dyes })
      }
    }
  },

  data: {
    dyesRange: [
      [],
      []
    ],
    value: [0, 0]
  },

  methods: {
    handleTapItem() {
      wx.navigateTo({
        url: '/subPackages/skyline/pages/item/item',
        routeType: 'wx://bottom-sheet',
        events: {
          acceptDataFromOpenedPage: (data) => {
            this.triggerEvent('itemChange', {
              subject: this.properties.subject,
              item: data
            })
          },
        },
        success: (res) => {
          res.eventChannel.emit('acceptDataFromOpenerPage', {
            jobId: this.properties.jobId,
            raceId: this.properties.raceId,
            sexId: this.properties.sexId,
            currentOpretion: this.properties.subject.categoryId
          })
        }
      })
    },

    handleTapDye() {
      wx.navigateTo({
        url: '/subPackages/skyline/pages/dye/dye',
        routeType: 'wx://bottom-sheet'
      })
    },

    handleDyePickerColumnChange(event) {
      if (event.detail.column === 0) {
        this.setData({
          'dyesRange[1]': this.data.dyesRange[0][event.detail.value].items
        })
      }
      this.setData({
        [`value[${event.detail.column}]`]: event.detail.value
      })
    },

    handleDyePickerChange(event) {
      this.triggerEvent('dyeChange', {
        subject: this.properties.subject,
        potision: parseInt(event.currentTarget.dataset.position),
        dye: this.data.dyesRange[1][event.detail.value[1]]
      })
    },

    handleTapClearDye(event) {
      const potision = parseInt(event.currentTarget.dataset.position)
      wx.showModal({
        title: '移除此部位的染剂',
        content: `确定要移除【${this.properties.subject.category}】的染剂“${this.properties.subject[`dye${potision + 1}`].name}”吗？`,
        success: (modalEvent) => {
          if (modalEvent.confirm) {
            this.triggerEvent('dyeChange', {
              subject: this.properties.subject,
              potision,
              dye: null
            })
          }
        }
      })
    }
  }
})