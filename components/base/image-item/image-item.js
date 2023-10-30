// pages/contribute/create/image-item/image-item.js

import { imageUploadAfterError } from "../../../utils/monitor";


Component({
  /**
   * 组件的属性列表
   */
  properties: {
    columns: {
      type: Number,
      value: 1
    },
    itemData: {
      type: Object,
      value: {}
    },
    height: {
      type: Number,
      value: 108
    },
    activeMode: {
      type: Number,
      value: 0
    }
  },
  data: {

  },
  methods: {
    imageUploadAfterError,
    handleTapImage(e) { // 点击上传/编辑资源
      const dragId = e.currentTarget.dataset.dragid;
      this.triggerEvent('click', dragId);
    },
    handleTapRemove(e) {
      wx.showModal({
        title: '移除图片',
        content: '确定要移除这张图片吗？',
        success: res => {
          if (res.confirm) {
            this.triggerEvent('remove', e.currentTarget.dataset.id);
          }
        }
      })
    },
    handlePrevImage(e) {
      wx.previewImage({
        urls: [this.data.itemData.url]
      })
    }
  }
})