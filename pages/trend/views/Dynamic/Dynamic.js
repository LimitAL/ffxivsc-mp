import { api } from "../../../../utils/http"

// pages/trend/views/Dynamic/Dynamic.js
Component({
  properties: {
    headHeight: { // 导航高度，凭此计算剩余可用空间
      type: Number,
      value: 0
    },
  },
  data: {

  },
  lifetimes: {

  },
  methods: {
    getData() {
      api({
        url:''
      })
    }
  }
})