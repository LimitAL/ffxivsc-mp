import log from './log';

// 图床服务器异常
export function imageLoadError(e) {
  wx.reportMonitor('0', 1);
  log.error('[监控]图片加载错误', e)
}