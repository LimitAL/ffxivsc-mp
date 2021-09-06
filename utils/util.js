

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

export {
  getElemHeight,
  getColSpan
}