import { genFontElem, fontClass } from '../../utils/copyright';

export const wxml = (data, image) => {
  let str = '';
  data.item.forEach(item => {
    str = str + `<text class="item">${item.name}${item.color?(' / '+item.color):''}</text>`;
  }); /* <view class="line"></view> */
  return `
    <view class="container">
      <view class="wrapper">
        <image class="image" src="${image}"></image>
        <view class="info">
          <view class="line"></view>
          <view class="userinfo">
            <view class="userinfo-left">
              <view class="block"></view>
              <text class="username">@${data.name}</text>
              <text class="title">${data.title}</text>
              <text class="title ffxivsc">
                ${genFontElem('F')}
                ${genFontElem('I')}
                ${genFontElem('N')}
                ${genFontElem('A')}
                ${genFontElem('L')}
                ${genFontElem('')}
                ${genFontElem('F')}
                ${genFontElem('A')}
                ${genFontElem('N')}
                ${genFontElem('T')}
                ${genFontElem('A')}
                ${genFontElem('S')}
                ${genFontElem('Y')}
                ${genFontElem('')}
                ${genFontElem('X')}
                ${genFontElem('I')}
                ${genFontElem('V')}
                ${genFontElem('')}
                ${genFontElem('w')}
                ${genFontElem('w')}
                ${genFontElem('w')}
                ${genFontElem('.')}
                ${genFontElem('f')}
                ${genFontElem('f')}
                ${genFontElem('x')}
                ${genFontElem('i')}
                ${genFontElem('v')}
                ${genFontElem('s')}
                ${genFontElem('c')}
                ${genFontElem('.')}
                ${genFontElem('c')}
                ${genFontElem('o')}
                ${genFontElem('m')}
              </text>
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
          <view class="footer-line line"></view>
        </view>
      </view>
      <text class="copyright">
        ${genFontElem('F')}
        ${genFontElem('I')}
        ${genFontElem('N')}
        ${genFontElem('A')}
        ${genFontElem('L')}
        ${genFontElem('')}
        ${genFontElem('F')}
        ${genFontElem('A')}
        ${genFontElem('N')}
        ${genFontElem('T')}
        ${genFontElem('A')}
        ${genFontElem('S')}
        ${genFontElem('Y')}
        ${genFontElem('')}
        ${genFontElem('X')}
        ${genFontElem('I')}
        ${genFontElem('V')}
        ${genFontElem('')}
        ${genFontElem('©')}
        ${genFontElem('2')}
        ${genFontElem('0')}
        ${genFontElem('1')}
        ${genFontElem('0')}
        ${genFontElem('-')}
        ${genFontElem('2')}
        ${genFontElem('0')}
        ${genFontElem('2')}
        ${genFontElem('1')}
        ${genFontElem('')}
        ${genFontElem('S')}
        ${genFontElem('Q')}
        ${genFontElem('U')}
        ${genFontElem('A')}
        ${genFontElem('R')}
        ${genFontElem('E')}
        ${genFontElem('')}
        ${genFontElem('E')}
        ${genFontElem('N')}
        ${genFontElem('I')}
        ${genFontElem('X')}
        ${genFontElem('')}
        ${genFontElem('C')}
        ${genFontElem('O')}
        ${genFontElem('.')}
        ${genFontElem('')}
        ${genFontElem('A')}
        ${genFontElem('l')}
        ${genFontElem('l')}
        ${genFontElem('')}
        ${genFontElem('R')}
        ${genFontElem('i')}
        ${genFontElem('g')}
        ${genFontElem('h')}
        ${genFontElem('t')}
        ${genFontElem('s')}
        ${genFontElem('')}
        ${genFontElem('R')}
        ${genFontElem('e')}
        ${genFontElem('s')}
        ${genFontElem('e')}
        ${genFontElem('r')}
        ${genFontElem('v')}
        ${genFontElem('e')}
        ${genFontElem('r')}
        ${genFontElem('d')}
        ${genFontElem('.')}
        <text class="font font-text">该模版由光之收藏家生成</text>
      </text>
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
    height: 30,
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
  footerLine: {
    marginTop: 15,
  },
  block: {
    marginTop: 4,
    marginBottom: 4,
    width: 20,
    height: 10,
    backgroundColor: '#333'
  },
  footer: {
    position: 'absolute',
    left: 10,
    width: 160,
    height: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  no: {
    width: 30,
    height: 20,
    fontSize: 8,
    textAlign: 'left',
    justifyContent: 'flex-start'
  },
  cate: {
    width: 140,
    height: 20,
    textAlign: 'right',
    fontSize: 8,
  },
  copyright: {
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: 375,
    height: 20,
    textAlign: 'center',
    fontSize: 7.4,
    lineHeight: 8,
    color: '#999',
  },
  ffxivsc: {
    flexDirection: 'row',
  },
  ...fontClass
}