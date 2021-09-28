// 字母\数字宽度字典
export const fontWidthMap = {
  '': 3,
  '.': 3,
  '©': 6,
  '-': 4,
  '1': 3,
  '2': 4,
  '3': 3,
  '4': 3,
  '5': 3,
  '6': 3,
  '7': 3,
  '8': 3,
  '9': 3,
  '0': 4,
  a: 3,
  b: 3,
  c: 3,
  d: 5,
  e: 4,
  f: 3,
  g: 4,
  h: 4,
  i: 25,
  j: 3,
  k: 3,
  l: 2,
  m: 3,
  n: 3,
  o: 3,
  p: 3,
  q: 3,
  r: 25,
  s: 4,
  t: 3,
  u: 3,
  v: 4,
  w: 3,
  x: 3,
  y: 3,
  z: 3,
  A: 48,
  B: 3,
  C: 48,
  D: 3,
  E: 48,
  F: 45,
  G: 3,
  H: 3,
  I: 3,
  J: 3,
  K: 3,
  L: 48,
  M: 3,
  N: 48,
  O: 48,
  P: 3,
  Q: 48,
  R: 48,
  S: 49,
  T: 5,
  U: 5,
  V: 5,
  W: 3,
  X: 4,
  Y: 4,
  Z: 3
}

// 使用到的样式
export const fontClass = {
  font: {
    fontFamily: 'KaiTi',
    fontSize: 6,
    lineHeight: 7,
    height: 8,
    textAlign: 'center',
    color: '#999',
  },
  font2: {
    width: 2,
  },
  font25: {
    width: 2.5,
  },
  font28: {
    width: 2.8,
  },
  font3: {
    width: 3,
  },
  font35: {
    width: 3.5,
  },
  font38: {
    width: 3.8,
  },
  font39: {
    width: 3.9,
  },
  font4: {
    width: 4,
  },
  font45: {
    width: 4.5,
  },
  font48: {
    width: 4.8,
  },
  font49: {
    width: 5,
  },
  font5: {
    width: 5,
  },
  font6: {
    width: 6,
  },
  fontText: {
    width: 70,
  }
};

//
export function genFontElem(str) {
  return `<text class="font font${fontWidthMap[str]}">${str}</text>`;
}