// 微信小程序分享到微博自定义组件
Component({
  properties: {
    ak: {
      type: String,
      value: ""
    },
    shareData: {
      type:Object,
      value: {}
    }
  },
  data: {
    content: "",
    path: "",
    title: "",
    image_url: "",
    h5_url: ""
  },
  lifetimes: {
    ready: function() {
      const self = this
      const pages = getCurrentPages()
      const currentPage = pages[pages.length - 1]
      const query = Object.keys(currentPage.options).map(function (key) {
        return encodeURIComponent(key) + "=" + encodeURIComponent(currentPage.options[key]);
      }).join("&");
      const path = self.properties.shareData.path || (currentPage.route + (query == "" ? "" : "?") + query)
      const content = self.properties.shareData.content || "分享到微博"
      const title = self.properties.shareData.title || "来自微信小程序的分享"
      const image_url = self.properties.shareData.image_url || "https://img.t.sinajs.cn/t6/style/images/face/face_card_longwb.png"
      const h5_url = self.properties.shareData.h5_url || ""
      self.setData({
        path: path,
        content: content,
        title: title,
        image_url: image_url,
        h5_url: h5_url
      })
    }
  },
  methods: {
    click: function() {
      const self = this
      wx.navigateToMiniProgram({
        appId: "wx9074de28009e1111",
        path: "pages/Tweet/Tweet",
        extraData: {
          appkey: self.properties.ak,
          content: self.data.content,
          path: self.data.path,
          title: self.data.title,
          imageUrl: self.data.image_url,
          h5Url: self.data.h5_url
        },
        envVersion: 'release',
        success(res) {
          
        },
        fail(res) {
          
        }
      })
    }    
  }
})
