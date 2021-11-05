// 图床服务器异常
export function imageLoadError(e) {
  console.log('图片加载错误', e);
  wx.reportMonitor('0', 1);
}