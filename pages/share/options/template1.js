export const wxml = (data) => {
  let str = '';
  data.item.forEach(item => {
    str = str + `<text class="item">${item.name}${item.color?(' / '+item.color):''}</text>`;
  });
  return `
    <view class="container">
      <view class="wrapper">
        <image class="image" src="${data.glamourUrls[0]}"></image>
        <view class="info">
          <text class="no">${data.glamourId}</text>
          <text class="title">${data.title}</text>
          <text class="username">${data.name}</text>
          ${str}
        </view>
      </view>
      <text class="copyright">FINAL FANTASY XIV © 2010 - 2021 SQUARE ENIX CO. LTD. All Rights Reserverd. 该模版由光之收藏家生成</text>
    </view>
  `
};

export const style = {
  container: {
    position: 'relative',
    flexDirection: 'column',
    width: 375,
    height: 375,
    borderRadius: 7,
    backgroundColor: '#fff',
  },
  wrapper: {
    paddingTop: 20,
    paddingLeft: 20,
    paddingRight: 20,
    width: 375,
    height: 355,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  image: {
    width: 180,
    height: 320,
    backgroundColor: '#f00',
  },
  info: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    width: 180,
    height: 320,
    textAlign: 'right'
  },
  no: {
    marginBottom: 40,
    width: 180,
    height: 20,
  },
  title: {
    width: 160,
    height: 60,
    fontSize: 14,
    fontWeight: 'bold'
  },
  username: {
    width: 180,
    height: 20,
    fontSize: 8,
  },
  item: {
    width: 180,
    height: 16,
    fontSize: 8
  },
  copyright: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: 375,
    height: 20,
    textAlign: 'center',
    // scale: 0,
    fontSize: 7.4,
    lineHeight: 8
  },
}