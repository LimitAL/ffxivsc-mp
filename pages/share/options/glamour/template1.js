import { genFontElem, fontClass } from '../../utils/copyright';

export const wxml = (data, image) => {
  let str = '';
  data.item.forEach(item => {
    str = str + `<text class="item">${item.name}${item.color?(' / '+item.color):''}</text>`;
  });
  return `
    <view class="container">
      <view class="wrapper">
        <image class="image" src="${image}"></image>
        <view class="info">
          <text class="no">${data.glamourId}</text>
          <text class="title">${data.title}</text>
          <text class="username">@${data.name}</text>
          ${str}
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
// FINAL FANTASY XIV © 2010 - 2021 SQUARE ENIX CO. LTD. All Rights Reserverd. 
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
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: 375,
    height: 20,
    textAlign: 'center',
    // scale: 0,
    fontSize: 7.4,
    lineHeight: 8,
    color: '#999',
  },
  ...fontClass
}