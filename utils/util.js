const APP = getApp();

// 获取元素高度
function getElemHeight(selector, self) {
  const query = wx.createSelectorQuery().in(self);
  query.select(selector).boundingClientRect();
  return new Promise((reslove) => {
    query.exec(res => {
      // console.log(res);
      reslove(res[0].height);
    });
  });
}

// 计算尺寸类型
function getColSpan(width) {
  if (width >= 1920) {
    return 'xl';
  }
  if (width >= 1200) {
    return 'lg';
  }
  if (width >= 992) {
    return 'md';
  }
  if (width >= 768) {
    return 'sm';
  }
  return 'xs';
}

// 根据当前网络状态计算图片加载地址（是否进行压缩）
function getImageUrl(src, w = 375) {
  return src +
    (APP.globalData.network.networkType === 'wifi' && APP.globalData.localSetting.setting.useOriginalInWiFi ? '' : ('?w=' + w));
}

export {
  getElemHeight,
  getColSpan,
  getImageUrl,
}