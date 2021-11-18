// pages/lead/lead.js
import { onShareAppMessage, onShareTimeline } from "../../utils/commonPageFunc";

Page({
  onClickLeft() {
    wx.navigateBack();
  },
  
  onShareAppMessage,
  onShareTimeline,
})