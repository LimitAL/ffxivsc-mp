// 获取元素高度
function getElemHeight(selector, self) {
  const query = wx.createSelectorQuery().in(self);
  query.select(selector).boundingClientRect();
  return new Promise((reslove) => {
    query.exec(res => {
      reslove(res[0].height);
    });
  });
}

export {
  getElemHeight
}