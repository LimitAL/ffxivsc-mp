import log from './log';

// 图床服务器异常
export function imageLoadError(e) {
  wx.reportMonitor('0', 1);
  log.error('[监控]图片加载错误', e)
}

// 关键业务接口异常
export function apiError(e) {
  wx.reportMonitor('1', 1);
  log.error('[监控]关键业务接口异常', e)
}