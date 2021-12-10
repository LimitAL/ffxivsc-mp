// pages/workForLink/components/item/item.js
Component({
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
    handleTapRemove() {
      this.triggerEvent('remove', this.properties.itemData);
    }
  }
})