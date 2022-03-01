import { imageUploadError, imageStreamError } from "./monitor";

const BASE_URL = 'https://test.app.ffxivsc.cn/';
// const BASE_URL = 'https://app.ffxivsc.cn/';
let showErrorModal = false;

// 全局标准API请求
export function api({ url, method, data }, showModal = true) {
  return new Promise((reslove, reject) => {
    wx.request({
      url: BASE_URL + url,
      method: method || 'GET',
      data: data || {},
      header: {
        'Content-Type': method === 'POST' ? 'application/x-www-form-urlencoded' : 'application/json'
      },
      success: res => {
        if (res.errMsg.indexOf('ok') > -1 && res.statusCode === 200 && res.data.status === 1) {
          reslove(res.data);
        } else {
          if (showModal && !showErrorModal) {
            showErrorModal = true;
            wx.showModal({
              content: res.data.message || res.data.error,
              showCancel: false,
              complete: () => { showErrorModal = false }
            });
          } else {
            console.log('err', res, url);
          }
          reject(res);
        }
      },
      fail: e => {
        console.log('err', e);
        reject(e);
      }
    });
  });
}

// 图片上传API
export function upload({ uid, file, type, zone, token }) {
  return new Promise((reslove, reject) => {
    console.log('上传事件', arguments);
    wx.uploadFile({
      // url: BASE_URL + 'update/updateImage',
      url: 'https://update.ffxivsc.cn/update/updateImage',
      filePath: file,
      name: 'file',
      formData: { uid, type, zone, token },
      success: res => {
        if (res.statusCode === 200) {
          const DATA = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
          if (DATA.status === 1) {
            reslove(DATA);
          } else {
            reject(DATA);
            imageUploadError(res);
          }
        } else {
          reject(res);
          imageUploadError(res, 10);
        }
      },
      fail: e => {
        imageUploadError(e);
        reject(e);
      }
    });
  });
}

// 获取图片二进制流数据（用于canvas生成）
export function getImageStream(data) {
  return new Promise((reslove, reject) => {
    wx.request({
      url: BASE_URL + 'app/getImage',
      data: data || {},
      responseType: 'arraybuffer',
      success: res => {
        if (res.errMsg.indexOf('ok') > -1 && res.statusCode === 200) {
          reslove(res.data);
        } else {
          wx.showModal({
            content: res.data.message || res.data.error,
            showCancel: false
          });
          reject(res);
          imageStreamError(res);
        }
      },
      fail: e => {
        reject(e);
        imageStreamError(e);
      }
    });
  });
}

// 获取用户信息二维码（用户canvas生成）
export function getUserQRCodeStream(uid) {
  return new Promise((reslove, reject) => {
    wx.request({
      url: BASE_URL + 'user/buildUserShareQRCode',
      data: { uid },
      responseType: 'arraybuffer',
      success: res => {
        if (res.errMsg.indexOf('ok') > -1 && res.statusCode === 200) {
          reslove(res.data);
        } else {
          wx.showModal({
            content: res.data.message || res.data.error,
            showCancel: false
          });
          console.log('err', res, url);
          reject(res);
        }
      },
      fail: e => {
        console.log('err', e);
        reject(e);
      }
    });
  });
}