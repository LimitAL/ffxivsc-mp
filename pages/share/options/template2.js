export const wxml = (data) => {
  let str = '';
  data.item.forEach(item => {
    str = str + `<text class="item">${item.name}${item.color?(' / '+item.color):''}</text>`;
  }); /* <view class="line"></view> */
  return `
    <view class="container">
      <view class="wrapper">
        <image class="image" src="${data.glamourUrls[0]}"></image>
        <view class="info">
          <view class="line"></view>
          <view class="userinfo">
            <view class="userinfo-left">
              <view class="block"></view>
              <text class="username">${data.name}</text>
              <text class="title">${data.title}</text>
              <text class="title ffxivsc">FINAL FANTASY XIV www.ffxivsc.cn</text>
            </view>
            <view class="userinfo-right">
              <image class="avatar" src="${data.avatar}"></image>
            </view>
          </view>
          <view class="block-wrapper"><view class="block"></view></view>
          <view class="items">${str}</view>
          <view class="block-wrapper"><view class="block"></view></view>
          <view class="footer">
            <text class="no">${data.glamourId}</text>
            <text class="cate">${data.raceName}-${data.sexName}/${data.jobName}</text>
          </view>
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
  },
  avatar: {
    marginTop: 30,
    width: 30,
    height: 30
  },
  userinfo: {
    paddingLeft: 10,
    width: 180,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  userinfoLeft: {
    width: 140,
    height: 80,
    flexDirection: 'column',
    textAlign: 'left',
  },
  info: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    width: 180,
    height: 320,
    textAlign: 'right',
    backgroundColor: '#fff',
  },
  no: {
    width: 30,
    height: 20,
    fontSize: 8,
    textAlign: 'left',
  },
  cate: {
    width: 150,
    height: 20,
    textAlign: 'right',
    fontSize: 8,
  },
  title: {
    whiteSpace: 'normal',
    width: 120,
    height: 30,
    fontSize: 8,
    fontWeight: 'bold',
  },
  username: {
    width: 180,
    height: 20,
    fontSize: 14,
  },
  items: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    width: 180,
    height: 190,
    textAlign: 'right',
  },
  item: {
    width: 180,
    height: 16,
    fontSize: 8
  },
  blockWrapper: {
    paddingLeft: 10,
    width: 180,
    height: 16,
  },
  line: {
    width: 170,
    height: 2,
    backgroundColor: '#333'
  },
  block: {
    marginTop: 4,
    marginBottom: 4,
    width: 20,
    height: 10,
    backgroundColor: '#333'
  },
  footer: {
    width: 170,
    height: 20,
    flexDirection: 'row'
  },
  copyright: {
    // paddingLeft: 20,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: 375,
    height: 20,
    textAlign: 'center',
    // scale: 0.5,
    fontSize: 7
  },
  ffxivsc: {
    fontSize: 7
  }
}