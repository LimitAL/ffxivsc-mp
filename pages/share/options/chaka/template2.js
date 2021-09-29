import { genFontElem, fontClass } from '../../utils/copyright';

export const wxmlByChaka2 = (data, image) => {
  return `
    <view class="contianer">
      <image class="image" mode="aspectFit" src="${image}"></image>
      <text class="info title">${data.title}</text>
      <text class="info auther">@${data.name}</text>
      <text class="info description">${data.description}</text>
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
      <text>
    </view>
  `
}

export const wxssByChaka2 = {
  contianer: {
    position: 'relative',
    flexDirection: 'column',
    alignItems: 'center',
    width: 375,
    height: 730,
    borderRadius: 7,
    backgroundColor: '#fff',
  },
  image: {
    width: 350,
    height: 622,
    backgroundColor: '#f00',
  },
  info: {
    width: 350
  },
  title: {
    height: 24,
    fontSize: 16,
  },
  auther: {
    height: 15,
    fontSize: 10,
  },
  description: {
    height: 50,
    fontSize: 10,
    backgroundColor: 'green'
  },
  copyright: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: 350,
    height: 20,
    textAlign: 'right',
    fontSize: 7.4,
    lineHeight: 8,
    color: '#999',
  },
  ...fontClass
}