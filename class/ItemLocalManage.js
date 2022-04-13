export class ItemLocalManage extends Object {
  storage_key = '';
  data = [];
  maxLength = 20;

  constructor(storage_key) {
    super();
    this.storage_key = storage_key;
    this.getData().then(data => {
      this.data = data;
    }).catch(() => {
      this.setData();
    });
  }

  append(item) {
    const INDEX = this.data.findIndex(child => child.ID === item.ID);
    if (INDEX > -1) {
      this.data.splice(INDEX, 1);
    }
    if (this.data.length >= 20) {
      this.data = this.data.slice(0, 20);
    }
    this.data.unshift(item);
    this.setData();
  }

  remove(ID) {
    const INDEX = this.data.findIndex(child => child.ID === ID);
    console.log(this.data, INDEX);;
    if (INDEX > -1) {
      this.data.splice(INDEX, 1);
      this.setData();
    }
  }

  has(ID) {
    return this.data.findIndex(child => child.ID === ID) > -1;
  }

  getData() {
    return new Promise((resolve, reject) => {
      wx.getStorage({
        key: this.storage_key,
        success: res => {
          if (res.errMsg.indexOf('ok') > -1 && res.data) {
            resolve(res.data);
          } else {
            reject(res);
          }
        },
        fail: reject
      });
    });
  }

  setData() {
    return new Promise((resolve, reject) => {
      wx.setStorage({
        key: this.storage_key,
        data: this.data,
        success: resolve,
        fail: reject
      });
    });
  }
}