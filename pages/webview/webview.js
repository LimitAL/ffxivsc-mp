// pages/webview/webview.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";
const URL_MAP = {
  privacy: {
    title: '隐私协议',
    url: 'https://app.ffxivsc.cn/privacy.htm',
  }, // 隐私协议
  user_agreement: {
    title: '用户注册协议',
    url: 'https://app.ffxivsc.cn/user_agreement.htm'
  }, // 用户注册协议
  demo: {
    title: '测试页面',
    url: 'https://bcy.net/item/detail/7039049576266865668?_source_page=draw'
  }
};


Page({
  data: {
    title: '加载中',
    src: '',
  },

  onLoad: function (options) {
    if (options.link) {
      this.setData({
        src: decodeURIComponent(options.link),
        title: decodeURIComponent(options.title)
      });
    } else {
      this.setData({
        src: URL_MAP[options.type].url,
        title: URL_MAP[options.type].title,
      });
    }
  },

  onShareAppMessage,
  onShareTimeline,
});