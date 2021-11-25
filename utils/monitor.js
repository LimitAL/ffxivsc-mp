import log from './log';

// 图床服务器异常
export function imageLoadError(e) {
  wx.reportMonitor('0', 1);
  // log.warn('[监控]图片加载错误', e)
}

// 关键业务接口异常
export function apiError(e) {
  wx.reportMonitor('1', 1);
  log.error('[监控]关键业务接口异常', e)
}

// 作品投稿图片上传异常
export function imageUploadError(e, p = 1) {
  wx.reportMonitor('2', p);
  log.warn('[监控]作品投稿图片上传异常', e)
}

// 作品投稿图片上传加载异常
export function imageUploadAfterError(e) {
  wx.reportMonitor('3', 1);
  log.error('[监控]作品投稿图片上传加载异常', e)
}

// 获取图片二进制流数据
export function imageStreamError(e) {
  wx.reportMonitor('4', 1);
  log.error('[监控]获取图片二进制流数据', e)
}

// 作品投稿
export function workSubmit(e) {
  wx.reportMonitor('5', 1);
  log.info('[监控]作品投稿', e);
}