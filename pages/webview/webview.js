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
};


Page({
  data: {
    title: '',
    src: '',
  },

  onLoad: function (options) {
    this.setData({
      src: URL_MAP[options.type].url,
      title: URL_MAP[options.type].title,
    });
  },

  onShareAppMessage,
  onShareTimeline,
});